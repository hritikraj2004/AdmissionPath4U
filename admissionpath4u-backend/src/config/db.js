const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = process.env.SQLITE_PATH || path.join(__dirname, "..", "..", "database", "admissionsetu.db");
const db = new sqlite3.Database(dbPath);

const init = () => {
  db.serialize(() => {
    db.run(
      `CREATE TABLE IF NOT EXISTS inquiries (
        inquiry_id INTEGER PRIMARY KEY AUTOINCREMENT,
        full_name TEXT NOT NULL,
        phone TEXT,
        email TEXT,
        preferred_course TEXT,
        message TEXT,
        source_page TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`
    );

    db.run(
      `CREATE TABLE IF NOT EXISTS application_status (
        status_id INTEGER PRIMARY KEY AUTOINCREMENT,
        inquiry_id INTEGER NOT NULL,
        status TEXT NOT NULL DEFAULT 'new',
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (inquiry_id) REFERENCES inquiries (inquiry_id)
      )`
    );
  });
};

init();

module.exports = db;
