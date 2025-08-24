import { Router } from 'express';
import { pool } from '../db.js';
export const router = Router();

// GET /genres
router.get('/', async (_req, res) => {
  const [rows] = await pool.query(
    'SELECT id, name FROM genres WHERE is_active = 1 ORDER BY name ASC'
  );
  res.json(rows);
});

// POST /genres  { name }
router.post('/', async (req, res) => {
  const { name } = req.body || {};
  if (!name) return res.status(400).json({ message: 'name requerido' });
  await pool.query('INSERT INTO genres(name,is_active,created_at) VALUES (?,1,NOW())', [name]);
  res.status(201).json({ message: 'created' });
});
