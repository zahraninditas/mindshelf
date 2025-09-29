const express = require('express');
const db = require('../db');
const router = express.Router();

// Ambil semua buku
router.get('/', (req, res) => {
  db.all('SELECT * FROM books', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Tambah buku
router.post('/', (req, res) => {
  const { title, author, startDate, endDate, summary, insight } = req.body;
  db.run(
    `INSERT INTO books (title, author, startDate, endDate, summary, insight) VALUES (?, ?, ?, ?, ?, ?)`,
    [title, author, startDate, endDate, summary, insight],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, title, author, startDate, endDate, summary, insight });
    }
  );
});

router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { title, author, startDate, endDate, summary, insight } = req.body;

  db.run(
    `UPDATE books SET title = ?, author = ?, startDate = ?, endDate = ?, summary = ?, insight = ? WHERE id = ?`,
    [title, author, startDate, endDate, summary, insight, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      // Balikin data terbaru
      res.json({ id, title, author, startDate, endDate, summary, insight });
    }
  );
});

// Hapus buku
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  db.run(`DELETE FROM books WHERE id = ?`, id, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deletedID: id });
  });
});

module.exports = router;
