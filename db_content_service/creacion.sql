
CREATE DATABASE IF NOT EXISTS content_db
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_0900_ai_ci;
USE content_db;

CREATE TABLE genres (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(80) NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_genre_name (name)
) ENGINE=InnoDB;

CREATE TABLE contents (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  synopsis TEXT,
  released_at DATE NULL,
  classification VARCHAR(50),
  language VARCHAR(50),
  duration_minutes INT,
  is_recommended BOOLEAN NOT NULL DEFAULT FALSE,
  popularity_score INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_content_released (released_at),
  KEY idx_content_recommended (is_recommended),
  KEY idx_content_popularity (popularity_score)
) ENGINE=InnoDB;

CREATE TABLE availability_windows (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  content_id BIGINT NOT NULL,
  start_at DATETIME NOT NULL,
  end_at   DATETIME NOT NULL,
  FOREIGN KEY (content_id) REFERENCES contents(id) ON DELETE CASCADE,
  CHECK (end_at > start_at),
  KEY idx_avail_window (content_id, start_at, end_at)
) ENGINE=InnoDB;

CREATE TABLE media_assets (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  content_id BIGINT NOT NULL,
  type ENUM('poster','still','backdrop') NOT NULL,
  url VARCHAR(500) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  FOREIGN KEY (content_id) REFERENCES contents(id) ON DELETE CASCADE,
  KEY idx_media_content (content_id, sort_order)
) ENGINE=InnoDB;

CREATE TABLE content_genres (
  content_id BIGINT NOT NULL,
  genre_id BIGINT NOT NULL,
  PRIMARY KEY (content_id, genre_id),
  FOREIGN KEY (content_id) REFERENCES contents(id) ON DELETE CASCADE,
  FOREIGN KEY (genre_id)   REFERENCES genres(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE plan_visibility (
  content_id BIGINT NOT NULL,
  plan_code VARCHAR(40) NOT NULL, -- FREE, PREMIUM, ...
  PRIMARY KEY (content_id, plan_code),
  FOREIGN KEY (content_id) REFERENCES contents(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- carga masiva
CREATE TABLE import_batches (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  source_filename VARCHAR(255),
  source_format ENUM('CSV','XLSX','JSON') NOT NULL,
  uploader_ref VARCHAR(64),
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  inserted_count INT NOT NULL DEFAULT 0,
  updated_count  INT NOT NULL DEFAULT 0,
  rejected_count INT NOT NULL DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE `import_results` (
  `id` BIGINT PRIMARY KEY AUTO_INCREMENT,
  `batch_id` BIGINT NOT NULL,
  `row_number` INT NOT NULL,
  `status` ENUM('INSERTED','UPDATED','REJECTED') NOT NULL,
  `message` TEXT,
  `content_id` BIGINT NULL,
  FOREIGN KEY (`batch_id`)  REFERENCES `import_batches`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`content_id`) REFERENCES `contents`(`id`) ON DELETE SET NULL,
  KEY `idx_ir_batch` (`batch_id`)
) ENGINE=InnoDB;

-- semillas de ejemplo
INSERT IGNORE INTO genres(name) VALUES ('Acción'),('Comedia'),('Drama');

-- 1) Vistos recientemente (una fila por perfil + contenido, se actualiza el timestamp)
CREATE TABLE IF NOT EXISTS profile_recent_views (
  profile_id   BIGINT NOT NULL,
  content_id   BIGINT NOT NULL,
  last_viewed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (profile_id, content_id),
  FOREIGN KEY (content_id) REFERENCES contents(id) ON DELETE CASCADE,
  KEY idx_recent_last_viewed (profile_id, last_viewed_at DESC)
) ENGINE=InnoDB;

-- 2) Ver otra vez (cuando el usuario terminó de ver; mostramos ordenado por cuándo terminó)
CREATE TABLE IF NOT EXISTS profile_watch_again (
  profile_id   BIGINT NOT NULL,
  content_id   BIGINT NOT NULL,
  completed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (profile_id, content_id),
  FOREIGN KEY (content_id) REFERENCES contents(id) ON DELETE CASCADE,
  KEY idx_watchagain_completed (profile_id, completed_at DESC)
) ENGINE=InnoDB;

-- 3) Favoritos (toggle)
CREATE TABLE IF NOT EXISTS profile_favorites (
  profile_id   BIGINT NOT NULL,
  content_id   BIGINT NOT NULL,
  added_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (profile_id, content_id),
  FOREIGN KEY (content_id) REFERENCES contents(id) ON DELETE CASCADE,
  KEY idx_fav_added (profile_id, added_at DESC)
) ENGINE=InnoDB;

-- 4) Ver luego (toggle)
CREATE TABLE IF NOT EXISTS profile_watch_later (
  profile_id   BIGINT NOT NULL,
  content_id   BIGINT NOT NULL,
  added_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (profile_id, content_id),
  FOREIGN KEY (content_id) REFERENCES contents(id) ON DELETE CASCADE,
  KEY idx_later_added (profile_id, added_at DESC)
) ENGINE=InnoDB;

-- =========================================================
-- CONTENT_DB — SEED DATA
-- (asume que ya creaste el esquema y tablas que pegaste)
-- =========================================================

-- ---------- Géneros adicionales ----------
INSERT IGNORE INTO genres(name) VALUES
  ('Ciencia ficción'),('Thriller'),('Romance'),
  ('Animación'),('Documental');

-- ---------- Contenidos ----------
-- Nota: popularidad variada y algunos recomendados
INSERT INTO contents
  (title, synopsis, released_at, classification, language, duration_minutes, is_recommended, popularity_score)
VALUES
  ('Horizonte Rojo', 'Exploración en Marte y dilemas éticos.', '2024-06-10', 'PG-13', 'Español', 118, 1, 95),
  ('Risa a Medianoche', 'Comedia de enredos en una radio nocturna.', '2023-11-02', 'PG', 'Español', 102, 0, 72),
  ('Sombras de la Ciudad', 'Thriller policíaco en una megaurbe.', '2022-09-20', 'R', 'Español', 126, 0, 88),
  ('Amor en Ruta', 'Dos desconocidos recorren Centroamérica.', '2021-02-14', 'PG', 'Español', 110, 0, 64),
  ('Bits Animados', 'Cortos de animación experimentales.', '2020-07-07', 'G', 'Inglés', 80, 0, 53),
  ('Verdad Oculta', 'Documental sobre periodismo de investigación.', '2023-03-05', 'PG', 'Español', 94, 0, 77),
  ('Retorno al 99', 'Nostalgia y bandas sonoras de finales de los 90.', '2019-12-01', 'PG-13', 'Español', 105, 0, 41),
  ('Código Fantasma', 'Hackers vs. corporación de IA.', '2025-01-15', 'PG-13', 'Inglés', 121, 1, 90),
  ('Risas en Familia', 'Antología de sketches familiares.', '2022-04-01', 'G', 'Español', 95, 0, 60),
  ('Bajo Cero', 'Supervivencia en la Antártida.', '2024-01-22', 'PG-13', 'Inglés', 112, 0, 84);

-- ---------- Relación contenidos ↔ géneros ----------
-- Usamos INSERT ... SELECT para evitar IDs mágicos
-- Horizonte Rojo -> Ciencia ficción / Drama
INSERT INTO content_genres (content_id, genre_id)
SELECT c.id, g.id FROM contents c, genres g
WHERE c.title='Horizonte Rojo' AND g.name IN ('Ciencia ficción','Drama');

-- Risa a Medianoche -> Comedia
INSERT INTO content_genres (content_id, genre_id)
SELECT c.id, g.id FROM contents c, genres g
WHERE c.title='Risa a Medianoche' AND g.name IN ('Comedia');

-- Sombras de la Ciudad -> Thriller / Drama
INSERT INTO content_genres (content_id, genre_id)
SELECT c.id, g.id FROM contents c, genres g
WHERE c.title='Sombras de la Ciudad' AND g.name IN ('Thriller','Drama');

-- Amor en Ruta -> Romance / Drama
INSERT INTO content_genres (content_id, genre_id)
SELECT c.id, g.id FROM contents c, genres g
WHERE c.title='Amor en Ruta' AND g.name IN ('Romance','Drama');

-- Bits Animados -> Animación
INSERT INTO content_genres (content_id, genre_id)
SELECT c.id, g.id FROM contents c, genres g
WHERE c.title='Bits Animados' AND g.name IN ('Animación');

-- Verdad Oculta -> Documental
INSERT INTO content_genres (content_id, genre_id)
SELECT c.id, g.id FROM contents c, genres g
WHERE c.title='Verdad Oculta' AND g.name IN ('Documental');

-- Retorno al 99 -> Drama / Comedia
INSERT INTO content_genres (content_id, genre_id)
SELECT c.id, g.id FROM contents c, genres g
WHERE c.title='Retorno al 99' AND g.name IN ('Drama','Comedia');

-- Código Fantasma -> Ciencia ficción / Acción / Thriller
INSERT INTO content_genres (content_id, genre_id)
SELECT c.id, g.id FROM contents c, genres g
WHERE c.title='Código Fantasma' AND g.name IN ('Ciencia ficción','Acción','Thriller');

-- Risas en Familia -> Comedia
INSERT INTO content_genres (content_id, genre_id)
SELECT c.id, g.id FROM contents c, genres g
WHERE c.title='Risas en Familia' AND g.name IN ('Comedia');

-- Bajo Cero -> Thriller / Documental (docudrama)
INSERT INTO content_genres (content_id, genre_id)
SELECT c.id, g.id FROM contents c, genres g
WHERE c.title='Bajo Cero' AND g.name IN ('Thriller','Documental');

-- ---------- Media assets (posters/backdrops) ----------
INSERT INTO media_assets (content_id, type, url, sort_order)
SELECT id, 'poster', CONCAT('https://picsum.photos/seed/', REPLACE(title,' ','_'), '/400'), 0 FROM contents;
INSERT INTO media_assets (content_id, type, url, sort_order)
SELECT id, 'backdrop', CONCAT('https://picsum.photos/seed/', REPLACE(title,' ','_'), '/800/300'), 1 FROM contents;

-- ---------- Ventanas de disponibilidad ----------
-- Vigentes ahora (3 meses)
INSERT INTO availability_windows (content_id, start_at, end_at)
SELECT id, NOW(), DATE_ADD(NOW(), INTERVAL 90 DAY)
FROM contents WHERE title IN ('Horizonte Rojo','Sombras de la Ciudad','Verdad Oculta','Bajo Cero');

-- Vencidas (para probar que NO aparecen)
INSERT INTO availability_windows (content_id, start_at, end_at)
SELECT id, DATE_SUB(NOW(), INTERVAL 180 DAY), DATE_SUB(NOW(), INTERVAL 30 DAY)
FROM contents WHERE title IN ('Retorno al 99');

-- Futuras (aún no visibles)
INSERT INTO availability_windows (content_id, start_at, end_at)
SELECT id, DATE_ADD(NOW(), INTERVAL 7 DAY), DATE_ADD(NOW(), INTERVAL 120 DAY)
FROM contents WHERE title IN ('Código Fantasma');

-- Mixtas (dos ventanas: una vencida + una vigente)
-- Risa a Medianoche: vencida
INSERT INTO availability_windows (content_id, start_at, end_at)
SELECT id, DATE_SUB(NOW(), INTERVAL 90 DAY), DATE_SUB(NOW(), INTERVAL 10 DAY)
FROM contents WHERE title='Risa a Medianoche';
-- y vigente
INSERT INTO availability_windows (content_id, start_at, end_at)
SELECT id, DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_ADD(NOW(), INTERVAL 45 DAY)
FROM contents WHERE title='Risa a Medianoche';

-- Vigente corta (15 días)
INSERT INTO availability_windows (content_id, start_at, end_at)
SELECT id, DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_ADD(NOW(), INTERVAL 13 DAY)
FROM contents WHERE title='Amor en Ruta';

-- Vigente larga (1 año)
INSERT INTO availability_windows (content_id, start_at, end_at)
SELECT id, DATE_SUB(NOW(), INTERVAL 10 DAY), DATE_ADD(NOW(), INTERVAL 355 DAY)
FROM contents WHERE title IN ('Bits Animados','Risas en Familia');

-- ---------- Visibilidad por plan ----------
-- FREE solamente
INSERT INTO plan_visibility (content_id, plan_code)
SELECT id, 'FREE' FROM contents
WHERE title IN ('Risa a Medianoche','Bits Animados','Risas en Familia');

-- PREMIUM solamente
INSERT INTO plan_visibility (content_id, plan_code)
SELECT id, 'PREMIUM' FROM contents
WHERE title IN ('Sombras de la Ciudad','Bajo Cero');

-- Ambos planes
INSERT INTO plan_visibility (content_id, plan_code)
SELECT id, 'FREE' FROM contents
WHERE title IN ('Horizonte Rojo','Amor en Ruta','Verdad Oculta','Retorno al 99','Código Fantasma');
INSERT INTO plan_visibility (content_id, plan_code)
SELECT id, 'PREMIUM' FROM contents
WHERE title IN ('Horizonte Rojo','Amor en Ruta','Verdad Oculta','Retorno al 99','Código Fantasma');

-- ---------- Carga masiva (batch de ejemplo) ----------
INSERT INTO import_batches (source_filename, source_format, uploader_ref)
VALUES ('import_2025_08_24.csv','CSV','mgr-42');

-- 1) INSERTED
INSERT INTO import_results (`batch_id`, `row_number`, `status`, `message`, `content_id`)
VALUES (
  (SELECT id FROM import_batches WHERE source_filename='import_2025_08_24.csv' LIMIT 1),
  1, 'INSERTED', 'OK',
  (SELECT id FROM contents WHERE title='Horizonte Rojo' LIMIT 1)
);

-- 2) UPDATED
INSERT INTO import_results (`batch_id`, `row_number`, `status`, `message`, `content_id`)
VALUES (
  (SELECT id FROM import_batches WHERE source_filename='import_2025_08_24.csv' LIMIT 1),
  2, 'UPDATED', 'Sinopsis actualizada',
  (SELECT id FROM contents WHERE title='Sombras de la Ciudad' LIMIT 1)
);

-- 3) REJECTED (sin content_id)
INSERT INTO import_results (`batch_id`, `row_number`, `status`, `message`, `content_id`)
VALUES (
  (SELECT id FROM import_batches WHERE source_filename='import_2025_08_24.csv' LIMIT 1),
  3, 'REJECTED', 'Título vacío', NULL
);

-- =========================================================
-- Perfiles de ejemplo (solo IDs numéricos; no hay FK aquí)
-- Usaremos: 101 y 102
-- =========================================================

-- ============================
-- 1) Vistos recientemente
-- ============================
-- Perfil 101: vio Horizonte Rojo, Risa a Medianoche, Sombras de la Ciudad
INSERT INTO profile_recent_views (profile_id, content_id, last_viewed_at)
SELECT 101, c.id, DATE_SUB(NOW(), INTERVAL 10 MINUTE)
FROM contents c WHERE c.title = 'Horizonte Rojo'
UNION ALL
SELECT 101, c.id, DATE_SUB(NOW(), INTERVAL 1 HOUR)
FROM contents c WHERE c.title = 'Risa a Medianoche'
UNION ALL
SELECT 101, c.id, DATE_SUB(NOW(), INTERVAL 1 DAY)
FROM contents c WHERE c.title = 'Sombras de la Ciudad'
ON DUPLICATE KEY UPDATE last_viewed_at = VALUES(last_viewed_at);

-- Perfil 102: vio Amor en Ruta, Verdad Oculta, Bajo Cero
INSERT INTO profile_recent_views (profile_id, content_id, last_viewed_at)
SELECT 102, c.id, DATE_SUB(NOW(), INTERVAL 5 MINUTE)
FROM contents c WHERE c.title = 'Amor en Ruta'
UNION ALL
SELECT 102, c.id, DATE_SUB(NOW(), INTERVAL 45 MINUTE)
FROM contents c WHERE c.title = 'Verdad Oculta'
UNION ALL
SELECT 102, c.id, DATE_SUB(NOW(), INTERVAL 2 HOUR)
FROM contents c WHERE c.title = 'Bajo Cero'
ON DUPLICATE KEY UPDATE last_viewed_at = VALUES(last_viewed_at);

-- ============================
-- 2) Ver otra vez (completados)
-- ============================
-- Perfil 101: terminó Horizonte Rojo ayer, y Bits Animados hace 5 días
INSERT INTO profile_watch_again (profile_id, content_id, completed_at)
SELECT 101, c.id, DATE_SUB(NOW(), INTERVAL 1 DAY)
FROM contents c WHERE c.title = 'Horizonte Rojo'
UNION ALL
SELECT 101, c.id, DATE_SUB(NOW(), INTERVAL 5 DAY)
FROM contents c WHERE c.title = 'Bits Animados'
ON DUPLICATE KEY UPDATE completed_at = VALUES(completed_at);

-- Perfil 102: terminó Risas en Familia hoy, y Verdad Oculta hace 2 días
INSERT INTO profile_watch_again (profile_id, content_id, completed_at)
SELECT 102, c.id, NOW()
FROM contents c WHERE c.title = 'Risas en Familia'
UNION ALL
SELECT 102, c.id, DATE_SUB(NOW(), INTERVAL 2 DAY)
FROM contents c WHERE c.title = 'Verdad Oculta'
ON DUPLICATE KEY UPDATE completed_at = VALUES(completed_at);

-- ============================
-- 3) Favoritos (toggle ON)
-- ============================
-- Perfil 101: favoritos = Horizonte Rojo, Sombras de la Ciudad, Código Fantasma
INSERT INTO profile_favorites (profile_id, content_id, added_at)
SELECT 101, c.id, DATE_SUB(NOW(), INTERVAL 30 MINUTE)
FROM contents c WHERE c.title = 'Horizonte Rojo'
UNION ALL
SELECT 101, c.id, DATE_SUB(NOW(), INTERVAL 3 HOUR)
FROM contents c WHERE c.title = 'Sombras de la Ciudad'
UNION ALL
SELECT 101, c.id, DATE_SUB(NOW(), INTERVAL 3 DAY)
FROM contents c WHERE c.title = 'Código Fantasma'
ON DUPLICATE KEY UPDATE added_at = added_at;

-- Perfil 102: favoritos = Amor en Ruta, Bajo Cero
INSERT INTO profile_favorites (profile_id, content_id, added_at)
SELECT 102, c.id, DATE_SUB(NOW(), INTERVAL 15 MINUTE)
FROM contents c WHERE c.title = 'Amor en Ruta'
UNION ALL
SELECT 102, c.id, DATE_SUB(NOW(), INTERVAL 1 DAY)
FROM contents c WHERE c.title = 'Bajo Cero'
ON DUPLICATE KEY UPDATE added_at = added_at;

-- ============================
-- 4) Ver luego (watch later)
-- ============================
-- Perfil 101: ver luego = Verdad Oculta, Retorno al 99
INSERT INTO profile_watch_later (profile_id, content_id, added_at)
SELECT 101, c.id, DATE_SUB(NOW(), INTERVAL 20 MINUTE)
FROM contents c WHERE c.title = 'Verdad Oculta'
UNION ALL
SELECT 101, c.id, DATE_SUB(NOW(), INTERVAL 2 DAY)
FROM contents c WHERE c.title = 'Retorno al 99'
ON DUPLICATE KEY UPDATE added_at = added_at;

-- Perfil 102: ver luego = Risa a Medianoche, Código Fantasma
INSERT INTO profile_watch_later (profile_id, content_id, added_at)
SELECT 102, c.id, DATE_SUB(NOW(), INTERVAL 10 MINUTE)
FROM contents c WHERE c.title = 'Risa a Medianoche'
UNION ALL
SELECT 102, c.id, DATE_SUB(NOW(), INTERVAL 12 HOUR)
FROM contents c WHERE c.title = 'Código Fantasma'
ON DUPLICATE KEY UPDATE added_at = added_at;