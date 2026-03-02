import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'clinic-vpc.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

export function initDb() {
  const schemaPath = path.join(process.cwd(), 'db', 'schema.sql');
  const seedPath = path.join(process.cwd(), 'db', 'seed.sql');

  // Check if tables exist
  const tableCheck = db.prepare("SELECT count(*) as count FROM sqlite_master WHERE type='table' AND name='services'").get() as { count: number };
  
  if (tableCheck.count === 0) {
    console.log('Initializing database schema...');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    db.exec(schema);

    console.log('Seeding initial data...');
    const seed = fs.readFileSync(seedPath, 'utf8');
    db.exec(seed);
  }
}

export default db;
