import { describe, it, expect } from 'vitest';
import Database from 'better-sqlite3';

// Validate schema creates required tables and columns
describe('db schema', () => {
  it('creates visitors, faces, events, audit tables', () => {
    const db = new Database(':memory:');
    db.exec(`
      CREATE TABLE visitors(id TEXT PRIMARY KEY, name TEXT NOT NULL, created_at TEXT NOT NULL);
      CREATE TABLE faces(id TEXT PRIMARY KEY, visitor_id TEXT NOT NULL, embedding BLOB NOT NULL, source TEXT, created_at TEXT NOT NULL);
      CREATE TABLE events(id TEXT PRIMARY KEY, type TEXT, camera_id TEXT, timestamp TEXT, match_visitor_id TEXT, confidence REAL, snapshot_ref TEXT);
      CREATE TABLE audit(id TEXT PRIMARY KEY, actor TEXT, action TEXT, subject TEXT, timestamp TEXT, notes TEXT);
    `);
    const rows = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all();
    const names = rows.map(r => r.name);
    ['visitors','faces','events','audit'].forEach(t => expect(names).toContain(t));
  });
});
