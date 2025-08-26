import { Router } from 'express';
import { pool } from '../db.js';
export const router = Router();


// 🔹 Helper: ISO -> 'YYYY-MM-DD HH:MM:SS'
function toMySqlDateTime(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.valueOf())) throw new Error(`Fecha inválida: ${iso}`);
  return d.toISOString().slice(0, 19).replace('T', ' ');
}



/**
 * POST /contents
 * body: { title, synopsis?, released_at?, classification?, language?, duration_minutes?, is_recommended?,
 *         genres: [genreId], plans: [planCode], availability: [{start_at,end_at}], media: [{type,url,sort_order}] }
 */
router.post('/', async (req, res) => {
  const {
    title, synopsis, released_at, classification, language,
    duration_minutes, is_recommended = 0,
    genres = [], plans = [], availability = [], media = []
  } = req.body || {};

  if (!title) return res.status(400).json({ message: 'title requerido' });

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [r] = await conn.query(
      `INSERT INTO contents
       (title, synopsis, released_at, classification, language, duration_minutes, is_recommended, created_at)
       VALUES (?,?,?,?,?,?,?,NOW())`,
      [title, synopsis || null, released_at || null, classification || null, language || null, duration_minutes || null, is_recommended ? 1 : 0]
    );
    const contentId = r.insertId;

    if (genres.length) {
      const vals = genres.map(id => [contentId, id]);
      await conn.query('INSERT INTO content_genres(content_id, genre_id) VALUES ?', [vals]);
    }

    if (plans.length) {
      const vals = plans.map(code => [contentId, code]);
      await conn.query('INSERT INTO plan_visibility(content_id, plan_code) VALUES ?', [vals]);
    }


    
    /*
    if (availability.length) {
      const vals = availability.map(a => [contentId, a.start_at, a.end_at]);
      await conn.query('INSERT INTO availability_windows(content_id, start_at, end_at) VALUES ?', [vals]);
    }
      */


    if (availability.length) {
      const vals = availability.map(a => [
        contentId,
        toMySqlDateTime(a.start_at),
        toMySqlDateTime(a.end_at)
      ]);
      await conn.query(
        'INSERT INTO availability_windows(content_id, start_at, end_at) VALUES ?',
        [vals]
      );
    }




    if (media.length) {
      const vals = media.map(m => [contentId, m.type, m.url, m.sort_order ?? 0]);
      await conn.query(
        'INSERT INTO media_assets(content_id, type, url, sort_order) VALUES ?',
        [vals]
      );
    }

    await conn.commit();
    res.status(201).json({ id: contentId });
  } catch (e) {
    await conn.rollback();
    console.error(e);
    res.status(500).json({ message: 'error creando contenido' });
  } finally {
    conn.release();
  }
});

// GET /contents/:id
router.get('/:id(\\d+)', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!Number.isInteger(id)) return res.status(400).json({ message: 'id inválido' });

  const [[content]] = await pool.query('SELECT * FROM contents WHERE id = ?', [id]);
  if (!content) return res.status(404).json({ message: 'no encontrado' });

  const [genres] = await pool.query(
    `SELECT g.id, g.name
     FROM content_genres cg JOIN genres g ON g.id=cg.genre_id
     WHERE cg.content_id=?`, [id]);

  const [media] = await pool.query(
    'SELECT id, type, url, sort_order FROM media_assets WHERE content_id=? ORDER BY sort_order ASC', [id]);

  const [availability] = await pool.query(
    'SELECT id, start_at, end_at FROM availability_windows WHERE content_id=?', [id]);

  const [plans] = await pool.query(
    'SELECT plan_code FROM plan_visibility WHERE content_id=?', [id]);

  res.json({ ...content, genres, media, availability, plans: plans.map(p => p.plan_code) });
});

// GET /contents/:id/allowed?plan=FREE
router.get('/:id(\\d+)/allowed', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!Number.isInteger(id)) return res.status(400).json({ message: 'id inválido' });

  const plan = (req.query.plan || 'FREE').toString();
  const [[row]] = await pool.query(
    `SELECT 1 as ok
     FROM contents c
     JOIN availability_windows aw ON aw.content_id=c.id
     JOIN plan_visibility pv ON pv.content_id=c.id
     WHERE c.id=? AND pv.plan_code=? AND NOW() BETWEEN aw.start_at AND aw.end_at
     LIMIT 1`,
    [id, plan]
  );
  res.json({ allowed: !!row });
});