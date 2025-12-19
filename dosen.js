const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET semua dosen (FILTER + SORTING + PAGINATION)
router.get('/', (req, res) => {
  const {
    prodi,
    gender,
    sort = 'nama_dosen',
    order = 'ASC',
    page = 1,
    limit = 5
  } = req.query;

  const offset = (page - 1) * limit;

  let sql = 'SELECT * FROM dosen WHERE 1=1';
  let params = [];

  if (prodi) {
    sql += ' AND prodi = ?';
    params.push(prodi);
  }

  if (gender) {
    sql += ' AND gender = ?';
    params.push(gender);
  }

  sql += ` ORDER BY ${sort} ${order} LIMIT ? OFFSET ?`;
  params.push(parseInt(limit), parseInt(offset));

  db.query(sql, params, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// GET dosen by NIDN
router.get('/:nidn', (req, res) => {
  db.query(
    'SELECT * FROM dosen WHERE nidn = ?',
    [req.params.nidn],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result[0]);
    }
  );
});

// POST tambah dosen
router.post('/', (req, res) => {
  db.query('INSERT INTO dosen SET ?', req.body, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Dosen berhasil ditambahkan' });
  });
});

// PUT update dosen
router.put('/:nidn', (req, res) => {
  db.query(
    'UPDATE dosen SET ? WHERE nidn = ?',
    [req.body, req.params.nidn],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Dosen berhasil diupdate' });
    }
  );
});

// DELETE dosen
router.delete('/:nidn', (req, res) => {
  db.query(
    'DELETE FROM dosen WHERE nidn = ?',
    [req.params.nidn],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Dosen berhasil dihapus' });
    }
  );
});

module.exports = router;
