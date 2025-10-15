import * as ort from 'onnxruntime-node';
import sharp from 'sharp';

/**
 * Minimal face embedding placeholder.
 * In production, use a proper face detector + aligned face crops.
 */

let session: ort.InferenceSession | null = null;

export async function loadModel(modelPath: string) {
  session = await ort.InferenceSession.create(modelPath);
}

export async function getEmbeddingFromJpeg(jpeg: Buffer): Promise<Float32Array> {
  if (!session) throw new Error('ONNX model not loaded');
  const img = await sharp(jpeg).resize(112,112).removeAlpha().raw().toBuffer();
  const float = new Float32Array(img.length);
  for (let i=0;i<img.length;i++) float[i] = img[i] / 255.0;
  const chw = new Float32Array(112*112*3);
  let idx = 0;
  for (let c=0;c<3;c++) {
    for (let y=0;y<112;y++) {
      for (let x=0;x<112;x++) {
        chw[idx++] = float[(y*112 + x)*3 + c];
      }
    }
  }
  const tensor = new ort.Tensor('float32', chw, [1,3,112,112]);
  const output = await session.run({ "input": tensor });
  const firstKey = Object.keys(output)[0];
  const emb = output[firstKey].data as Float32Array;
  return emb;
}

export function cosineSim(a: Float32Array, b: Float32Array): number {
  let dot=0, na=0, nb=0;
  for (let i=0;i<a.length;i++) { dot += a[i]*b[i]; na += a[i]*a[i]; nb += b[i]*b[i]; }
  return dot / (Math.sqrt(na)*Math.sqrt(nb) + 1e-9);
}
