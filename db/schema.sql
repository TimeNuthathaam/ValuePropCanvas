CREATE TABLE IF NOT EXISTS services (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active',
  target_segment_short TEXT,
  last_reviewed_at TEXT
);

CREATE TABLE IF NOT EXISTS value_canvas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  service_id INTEGER NOT NULL,
  customer_segment_name TEXT,
  customer_jobs TEXT,
  pains TEXT,
  gains TEXT,
  products_services TEXT,
  pain_relievers TEXT,
  gain_creators TEXT,
  notes_internal TEXT,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);
