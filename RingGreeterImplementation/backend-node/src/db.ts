import Database from 'better-sqlite3';
import { cfg } from './config.js';
import fs from 'fs';
import path from 'path';

const dir = path.dirname(cfg.dbPath);
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const db = new Database(cfg.dbPath);
db.pragma('journal_mode = WAL');

db.exec(`
CREATE TABLE IF NOT EXISTS visitors(
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS faces(
  id TEXT PRIMARY KEY,
  visitor_id TEXT NOT NULL,
  embedding BLOB NOT NULL,
  source TEXT,
  created_at TEXT NOT NULL,
  FOREIGN KEY(visitor_id) REFERENCES visitors(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS events(
  id TEXT PRIMARY KEY,
  type TEXT,
  camera_id TEXT,
  timestamp TEXT,
  match_visitor_id TEXT,
  confidence REAL,
  snapshot_ref TEXT
);
CREATE TABLE IF NOT EXISTS audit(
  id TEXT PRIMARY KEY,
  actor TEXT,
  action TEXT,
  subject TEXT,
  timestamp TEXT,
  notes TEXT
);
`);

export { db };
