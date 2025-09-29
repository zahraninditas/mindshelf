const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./books.db');

// Buat tabel kalau belum ada
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      author TEXT,
      startDate TEXT,
      endDate TEXT,
      summary TEXT,
      insight TEXT
    )
  `);
});

module.exports = db;
