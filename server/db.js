require('dotenv').config();
const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'orgdir.db');
const db = new Database(DB_PATH);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS countries (
    code TEXT PRIMARY KEY,       -- ISO 3166-1 alpha-2 (US, CA, MX)
    name TEXT NOT NULL,
    flag TEXT NOT NULL,
    region TEXT NOT NULL,        -- 'North America', 'Europe', etc.
    active INTEGER DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS regions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    country_code TEXT NOT NULL REFERENCES countries(code),
    code TEXT NOT NULL,          -- state/province abbreviation
    name TEXT NOT NULL,
    UNIQUE(country_code, code)
  );

  CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    label TEXT NOT NULL,
    icon TEXT NOT NULL,
    color TEXT NOT NULL,
    bg TEXT NOT NULL,
    description TEXT
  );

  CREATE TABLE IF NOT EXISTS organizations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    website TEXT NOT NULL,
    logo TEXT DEFAULT '🏢',
    country_code TEXT NOT NULL DEFAULT 'US' REFERENCES countries(code),
    region_code TEXT,
    city TEXT,
    location TEXT NOT NULL,
    rating REAL DEFAULT 0,
    review_count INTEGER DEFAULT 0,
    verified INTEGER DEFAULT 0,
    featured INTEGER DEFAULT 0,
    phone TEXT,
    email TEXT,
    founded TEXT,
    tags TEXT DEFAULT '[]',
    -- AI fields
    ai_verified INTEGER DEFAULT 0,
    ai_confidence REAL DEFAULT 0,
    ai_summary TEXT,
    ai_trust_score REAL DEFAULT 0,
    data_source TEXT DEFAULT 'manual',   -- 'manual', 'ai_discovered', 'ai_enriched'
    last_enriched TEXT,
    last_verified TEXT,
    enrichment_status TEXT DEFAULT 'pending',  -- 'pending','processing','done','failed'
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS discovery_queue (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    org_name TEXT NOT NULL,
    website TEXT,
    country_code TEXT NOT NULL DEFAULT 'US',
    category TEXT,
    source TEXT,
    status TEXT DEFAULT 'pending',   -- 'pending','processing','done','failed','skipped'
    result_org_id INTEGER,
    error TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    processed_at TEXT
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    org_id INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    author_name TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
    body TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS ai_jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL,    -- 'enrich','verify','discover','categorize'
    status TEXT DEFAULT 'pending',
    payload TEXT,
    result TEXT,
    error TEXT,
    started_at TEXT,
    completed_at TEXT,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE INDEX IF NOT EXISTS idx_orgs_category ON organizations(category);
  CREATE INDEX IF NOT EXISTS idx_orgs_country ON organizations(country_code);
  CREATE INDEX IF NOT EXISTS idx_orgs_region ON organizations(region_code);
  CREATE INDEX IF NOT EXISTS idx_orgs_featured ON organizations(featured);
  CREATE INDEX IF NOT EXISTS idx_orgs_enrichment ON organizations(enrichment_status);
  CREATE INDEX IF NOT EXISTS idx_queue_status ON discovery_queue(status);
  CREATE INDEX IF NOT EXISTS idx_reviews_org ON reviews(org_id);
  CREATE INDEX IF NOT EXISTS idx_jobs_status ON ai_jobs(status);
`);

module.exports = db;
