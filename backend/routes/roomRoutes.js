const router = require('express').Router();
const db = require('../db');

router.get('/', async (req, res) => {
  try {
    const [rooms] = await db.query('SELECT * FROM rooms');
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/:id', async (req, res) => {
    const[rows] = await db.query('SELECT * FROM rooms WHERE id = ?', [req.params.id]);
    res.json(rows[0] || { success: false, message: 'Room not found' });
    });

    router .post('/', async (req, res) => {
    const { name, capacity, location } = req.body;
    const [result] = await db.query('INSERT INTO rooms (name, capacity, location) VALUES (?, ?, ?)', [name, capacity, location]);
    res.json({ success: true, id: result.insertId });
    });

    router.put('/:id', async (req, res) => {
    const { name, capacity, location } = req.body;
    const [result] = await db.query('UPDATE rooms SET name = ?, capacity = ?, location = ? WHERE id = ?', [name, capacity, location, req.params.id]);
    res.json({ success: result.affectedRows > 0 });
    });
    router.delete('/:id', async (req, res) => {
    const [result] = await db.query('DELETE FROM rooms WHERE id = ?', [req.params.id]);
    res.json({ success: result.affectedRows > 0 });
    });
    module.exports = router;
