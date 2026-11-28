import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'ngl_data.db');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    display_name TEXT NOT NULL,
    instagram_username TEXT,
    avatar_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY,
    recipient_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    game_slug TEXT NOT NULL DEFAULT 'ngl_ask_anything',
    sender_instagram TEXT,
    is_read INTEGER NOT NULL DEFAULT 0,
    is_favorite INTEGER NOT NULL DEFAULT 0,
    category TEXT,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS message_hints (
    id TEXT PRIMARY KEY,
    message_id TEXT NOT NULL UNIQUE REFERENCES messages(id) ON DELETE CASCADE,
    device_type TEXT NOT NULL DEFAULT 'Unknown',
    city TEXT,
    region TEXT,
    country TEXT,
    client_user_agent TEXT,
    client_ip_hash TEXT,
    time_hint DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Try adding sender_instagram column if table already existed without it
try {
  db.exec("ALTER TABLE messages ADD COLUMN sender_instagram TEXT;");
} catch (_) { }

// Users are created dynamically when they first receive a message via /api/submit

export default db;
