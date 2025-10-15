import 'dotenv/config';
import express from 'express';
import morgan from 'morgan';
import { db } from './db.js';
import { cfg } from './config.js';
import { getRingApi, getSnapshotForLatestEvent } from './ring.js';
import { loadModel, getEmbeddingFromJpeg, cosineSim } from './embeddings.js';
import crypto from 'crypto';

const app = express();
app.use(express.json());
app.use(morgan('dev'));

const SIM_THRESHOLD = 0.6; // tune with data
const MODEL_PATH = './models/face.onnx'; // supply a compatible model

(async () => {
  try {
    await loadModel(MODEL_PATH);
    console.log('ONNX model loaded');
  } catch (e: any) {
    console.warn('Model not loaded, continuing for scaffolding only:', e.message);
  }
})();

app.get('/health', (_req,res)=>res.json({ok:true}));

app.post('/simulate-event', async (_req,res) => {
  const api = await getRingApi();
  const jpg = await getSnapshotForLatestEvent();
  if (!jpg) return res.status(500).json({ error: 'no snapshot' });
  const emb = await getEmbeddingFromJpeg(jpg);
  const match = findBestMatch(emb);
  return res.json({ matched: !!match, name: match?.name ?? null, score: match?.score ?? null });
});

app.post('/enroll', async (req,res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'name required' });
  const jpg = await getSnapshotForLatestEvent();
  if (!jpg) return res.status(500).json({ error: 'no snapshot' });
  const emb = await getEmbeddingFromJpeg(jpg);
  const vid = crypto.randomUUID();
  db.prepare('INSERT INTO visitors(id,name,created_at) VALUES(?,?,datetime("now"))').run(vid,name);
  db.prepare('INSERT INTO faces(id,visitor_id,embedding,source,created_at) VALUES(?,?,?,?,datetime("now"))')
    .run(crypto.randomUUID(), vid, Buffer.from(emb.buffer), 'snapshot');
  res.json({ ok:true, visitor_id: vid });
});

function findBestMatch(emb: Float32Array): { name: string, score: number } | null {
  const rows = db.prepare('SELECT visitors.name as name, faces.embedding as embedding FROM faces JOIN visitors ON visitors.id=faces.visitor_id').iterate();
  let best: { name: string, score: number } | null = null;
  for (const r of rows as any) {
    const v = new Float32Array(Buffer.from(r.embedding));
    const s = cosineSim(emb, v);
    if (!best || s > best.score) best = { name: r.name, score: s };
  }
  if (best && best.score >= SIM_THRESHOLD) return best;
  return null;
}

app.listen(cfg.port, ()=> console.log('Server listening on', cfg.port));
