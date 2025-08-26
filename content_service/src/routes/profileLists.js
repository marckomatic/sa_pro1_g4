import { Router } from 'express';
import { pool } from '../db.js';
export const router = Router();

/* Utilidad: primer poster */
const POSTER_SQL = `
  COALESCE(
    (SELECT url FROM media_assets ma
      WHERE ma.content_id = c.id AND ma.type='poster'
      ORDER BY ma.sort_order ASC LIMIT 1),
    (SELECT url FROM media_assets ma
      WHERE ma.content_id = c.id
      ORDER BY ma.sort_order ASC LIMIT 1)
  ) AS poster_url`;

/* ====== 1) Vistos recientemente ====== */

/** Registrar vista reciente (idempotente: upsert sobre PK compuesta)
 * POST /profiles/:profileId/recently-viewed { content_id }
 */
router.post('/profiles/:profileId(\\d+)/recently-viewed', async (req, res) => {
  const profileId = parseInt(req.params.profileId, 10);
  const { content_id } = req.body || {};
  if (!Number.isInteger(profileId) || !Number.isInteger(content_id)) {
    return res.status(400).json({ message: 'profileId y content_id deben ser enteros' });
  }
  await pool.query(
    `INSERT INTO profile_recent_views(profile_id, content_id, last_viewed_at)
     VALUES (?, ?, NOW())
     ON DUPLICATE KEY UPDATE last_viewed_at=VALUES(last_viewed_at)`,
    [profileId, content_id]
  );
  res.status(201).json({ ok: true });
});

/** Listar vistos recientemente
 * GET /profiles/:profileId/recently-viewed?limit=20
 * (opcional) ?plan=FREE para filtrar por disponibilidad/plan actual
 */
router.get('/profiles/:profileId(\\d+)/recently-viewed', async (req, res) => {
  const profileId = parseInt(req.params.profileId, 10);
  const limit = Math.min(parseInt(req.query.limit || '20', 10), 100);
  const plan = req.query.plan || null;

  // Si se pide plan, filtramos por ventana vigente y plan
  const planJoin = plan ? `
    JOIN availability_windows aw ON aw.content_id=c.id
    JOIN plan_visibility pv ON pv.content_id=c.id AND pv.plan_code=?
    AND NOW() BETWEEN aw.start_at AND aw.end_at
  ` : '';

  const params = plan ? [profileId, plan, limit] : [profileId, limit];

  const [rows] = await pool.query(
    `SELECT c.id, c.title, ${POSTER_SQL}, prv.last_viewed_at
     FROM profile_recent_views prv
     JOIN contents c ON c.id = prv.content_id
     ${planJoin}
     WHERE prv.profile_id = ?
     ORDER BY prv.last_viewed_at DESC
     LIMIT ?`,
    params
  );
  res.json(rows);
});

/* ====== 2) Ver otra vez (completados) ====== */

/** Registrar “completado” (aparece en Ver otra vez)
 * POST /profiles/:profileId/watch-again { content_id }
 */
router.post('/profiles/:profileId(\\d+)/watch-again', async (req, res) => {
  const profileId = parseInt(req.params.profileId, 10);
  const { content_id } = req.body || {};
  if (!Number.isInteger(content_id)) return res.status(400).json({ message: 'content_id inválido' });
  await pool.query(
    `INSERT INTO profile_watch_again(profile_id, content_id, completed_at)
     VALUES (?, ?, NOW())
     ON DUPLICATE KEY UPDATE completed_at=VALUES(completed_at)`,
    [profileId, content_id]
  );
  res.status(201).json({ ok: true });
});

/** Listar “Ver otra vez”
 * GET /profiles/:profileId/watch-again?limit=20&plan=FREE
 */
router.get('/profiles/:profileId(\\d+)/watch-again', async (req, res) => {
  const profileId = parseInt(req.params.profileId, 10);
  const limit = Math.min(parseInt(req.query.limit || '20', 10), 100);
  const plan = req.query.plan || null;

  const planJoin = plan ? `
    JOIN availability_windows aw ON aw.content_id=c.id
    JOIN plan_visibility pv ON pv.content_id=c.id AND pv.plan_code=?
    AND NOW() BETWEEN aw.start_at AND aw.end_at
  ` : '';
  const params = plan ? [profileId, plan, limit] : [profileId, limit];

  const [rows] = await pool.query(
    `SELECT c.id, c.title, ${POSTER_SQL}, pwa.completed_at
     FROM profile_watch_again pwa
     JOIN contents c ON c.id = pwa.content_id
     ${planJoin}
     WHERE pwa.profile_id = ?
     ORDER BY pwa.completed_at DESC
     LIMIT ?`,
    params
  );
  res.json(rows);
});

/* ====== 3) Favoritos (toggle + listado) ====== */

/** Agregar a favoritos
 * POST /profiles/:profileId/favorites { content_id }
 */
router.post('/profiles/:profileId(\\d+)/favorites', async (req, res) => {
  const profileId = parseInt(req.params.profileId, 10);
  const { content_id } = req.body || {};
  if (!Number.isInteger(content_id)) return res.status(400).json({ message: 'content_id inválido' });
  await pool.query(
    `INSERT INTO profile_favorites(profile_id, content_id, added_at)
     VALUES (?, ?, NOW())
     ON DUPLICATE KEY UPDATE added_at=added_at`,
    [profileId, content_id]
  );
  res.status(201).json({ ok: true });
});

/** Quitar de favoritos
 * DELETE /profiles/:profileId/favorites/:contentId
 */
router.delete('/profiles/:profileId(\\d+)/favorites/:contentId(\\d+)', async (req, res) => {
  const profileId = parseInt(req.params.profileId, 10);
  const contentId = parseInt(req.params.contentId, 10);
  await pool.query(
    `DELETE FROM profile_favorites WHERE profile_id=? AND content_id=?`,
    [profileId, contentId]
  );
  res.status(204).send();
});

/** Listar favoritos
 * GET /profiles/:profileId/favorites?limit=20&plan=FREE
 */
router.get('/profiles/:profileId(\\d+)/favorites', async (req, res) => {
  const profileId = parseInt(req.params.profileId, 10);
  const limit = Math.min(parseInt(req.query.limit || '20', 10), 100);
  const plan = req.query.plan || null;

  const planJoin = plan ? `
    JOIN availability_windows aw ON aw.content_id=c.id
    JOIN plan_visibility pv ON pv.content_id=c.id AND pv.plan_code=?
    AND NOW() BETWEEN aw.start_at AND aw.end_at
  ` : '';
  const params = plan ? [profileId, plan, limit] : [profileId, limit];

  const [rows] = await pool.query(
    `SELECT c.id, c.title, ${POSTER_SQL}, pf.added_at
     FROM profile_favorites pf
     JOIN contents c ON c.id = pf.content_id
     ${planJoin}
     WHERE pf.profile_id = ?
     ORDER BY pf.added_at DESC
     LIMIT ?`,
    params
  );
  res.json(rows);
});

/* ====== 4) Ver luego (toggle + listado) ====== */

/** Agregar a Ver luego
 * POST /profiles/:profileId/watch-later { content_id }
 */
router.post('/profiles/:profileId(\\d+)/watch-later', async (req, res) => {
  const profileId = parseInt(req.params.profileId, 10);
  const { content_id } = req.body || {};
  if (!Number.isInteger(content_id)) return res.status(400).json({ message: 'content_id inválido' });
  await pool.query(
    `INSERT INTO profile_watch_later(profile_id, content_id, added_at)
     VALUES (?, ?, NOW())
     ON DUPLICATE KEY UPDATE added_at=added_at`,
    [profileId, content_id]
  );
  res.status(201).json({ ok: true });
});

/** Quitar de Ver luego
 * DELETE /profiles/:profileId/watch-later/:contentId
 */
router.delete('/profiles/:profileId(\\d+)/watch-later/:contentId(\\d+)', async (req, res) => {
  const profileId = parseInt(req.params.profileId, 10);
  const contentId = parseInt(req.params.contentId, 10);
  await pool.query(
    `DELETE FROM profile_watch_later WHERE profile_id=? AND content_id=?`,
    [profileId, contentId]
  );
  res.status(204).send();
});

/** Listar Ver luego
 * GET /profiles/:profileId/watch-later?limit=20&plan=FREE
 */
router.get('/profiles/:profileId(\\d+)/watch-later', async (req, res) => {
  const profileId = parseInt(req.params.profileId, 10);
  const limit = Math.min(parseInt(req.query.limit || '20', 10), 100);
  const plan = req.query.plan || null;

  const planJoin = plan ? `
    JOIN availability_windows aw ON aw.content_id=c.id
    JOIN plan_visibility pv ON pv.content_id=c.id AND pv.plan_code=?
    AND NOW() BETWEEN aw.start_at AND aw.end_at
  ` : '';
  const params = plan ? [profileId, plan, limit] : [profileId, limit];

  const [rows] = await pool.query(
    `SELECT c.id, c.title, ${POSTER_SQL}, pwl.added_at
     FROM profile_watch_later pwl
     JOIN contents c ON c.id = pwl.content_id
     ${planJoin}
     WHERE pwl.profile_id = ?
     ORDER BY pwl.added_at DESC
     LIMIT ?`,
    params
  );
  res.json(rows);
});

export default router;
