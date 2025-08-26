import { Router } from 'express';
import { pool } from '../db.js';
export const router = Router();

function whereAvailabilityAndPlan() {
  return `
    JOIN availability_windows aw ON aw.content_id = c.id
    JOIN plan_visibility pv ON pv.content_id = c.id
    WHERE NOW() BETWEEN aw.start_at AND aw.end_at
      AND pv.plan_code = ?
  `;
}

// TOP 15
router.get('/top15', async (req, res) => {
  const plan = req.query.plan || 'FREE';
  const [rows] = await pool.query(
    `SELECT DISTINCT
        c.id,
        c.title,
        c.popularity_score,
        (SELECT url FROM media_assets ma
          WHERE ma.content_id = c.id AND ma.type = 'poster'
          ORDER BY ma.sort_order ASC LIMIT 1) AS poster_url
     FROM contents c
     ${whereAvailabilityAndPlan()}
     ORDER BY c.popularity_score DESC, c.id DESC
     LIMIT 15`,
    [plan]
  );
  // si quieres ocultar popularity_score:
  res.json(rows.map(({ id, title, poster_url }) => ({ id, title, poster_url })));
});

// POPULARES
router.get('/popular', async (req, res) => {
  const plan = req.query.plan || 'FREE';
  const [rows] = await pool.query(
    `SELECT DISTINCT
        c.id,
        c.title,
        c.popularity_score,
        (SELECT url FROM media_assets ma
          WHERE ma.content_id = c.id AND ma.type = 'poster'
          ORDER BY ma.sort_order ASC LIMIT 1) AS poster_url
     FROM contents c
     ${whereAvailabilityAndPlan()}
     ORDER BY c.popularity_score DESC
     LIMIT 30`,
    [plan]
  );
  res.json(rows.map(({ id, title, poster_url }) => ({ id, title, poster_url })));
});

// RECIENTES
router.get('/recent', async (req, res) => {
  const plan = req.query.plan || 'FREE';
  const [rows] = await pool.query(
    `SELECT DISTINCT
        c.id,
        c.title,
        c.created_at,
        (SELECT url FROM media_assets ma
          WHERE ma.content_id = c.id AND ma.type = 'poster'
          ORDER BY ma.sort_order ASC LIMIT 1) AS poster_url
     FROM contents c
     ${whereAvailabilityAndPlan()}
     ORDER BY c.created_at DESC
     LIMIT 30`,
    [plan]
  );
  res.json(rows.map(({ id, title, poster_url, created_at }) => ({ id, title, poster_url, created_at })));
});

// POR GÉNERO
router.get('/genre/:genreId(\\d+)', async (req, res) => {
  const plan = req.query.plan || 'FREE';
  const genreId = parseInt(req.params.genreId, 10);
  if (!Number.isInteger(genreId)) return res.status(400).json({ message: 'genreId inválido' });

  const [rows] = await pool.query(
    `SELECT DISTINCT
        c.id,
        c.title,
        c.created_at,
        (SELECT url FROM media_assets ma
          WHERE ma.content_id = c.id AND ma.type = 'poster'
          ORDER BY ma.sort_order ASC LIMIT 1) AS poster_url
     FROM contents c
     JOIN content_genres cg ON cg.content_id = c.id AND cg.genre_id = ?
     ${whereAvailabilityAndPlan()}
     ORDER BY c.created_at DESC`,
    [genreId, plan]
  );
  res.json(rows.map(({ id, title, poster_url }) => ({ id, title, poster_url })));
});

// RECOMENDADO (solo 1, pero también incluimos poster_url)
router.get('/recommended', async (req, res) => {
  const plan = req.query.plan || 'FREE';
  const [rows] = await pool.query(
    `SELECT
        c.*,
        (SELECT url FROM media_assets ma
          WHERE ma.content_id = c.id AND ma.type = 'poster'
          ORDER BY ma.sort_order ASC LIMIT 1) AS poster_url
     FROM contents c
     ${whereAvailabilityAndPlan()} AND c.is_recommended = 1
     ORDER BY c.updated_at DESC
     LIMIT 1`,
    [plan]
  );
  const item = rows[0];
  if (!item) return res.json(null);
  // devuelve solo lo que necesitas para el héroe
  res.json({ id: item.id, title: item.title, synopsis: item.synopsis, poster_url: item.poster_url });
});

// GET /catalog/search?q=texto&plan=FREE
router.get('/search', async (req, res) => {
  const plan = req.query.plan || 'FREE';
  const q = (req.query.q || '').trim();
  if (!q) return res.status(400).json({ message: 'q requerido' });

  const [rows] = await pool.query(
    `SELECT DISTINCT
        c.id,
        c.title,
        c.created_at,
        COALESCE(
          (SELECT url FROM media_assets ma
            WHERE ma.content_id = c.id AND ma.type = 'poster'
            ORDER BY ma.sort_order ASC LIMIT 1),
          (SELECT url FROM media_assets ma
            WHERE ma.content_id = c.id
            ORDER BY ma.sort_order ASC LIMIT 1)
        ) AS poster_url
     FROM contents c
     JOIN availability_windows aw ON aw.content_id = c.id
     JOIN plan_visibility pv ON pv.content_id = c.id
     WHERE (c.title LIKE CONCAT('%', ?, '%') OR c.synopsis LIKE CONCAT('%', ?, '%'))
       AND NOW() BETWEEN aw.start_at AND aw.end_at
       AND pv.plan_code = ?
     ORDER BY c.created_at DESC
     LIMIT 50`,
    [q, q, plan]
  );

  res.json(rows.map(({ id, title, poster_url, created_at }) => ({ id, title, poster_url, created_at })));
});
