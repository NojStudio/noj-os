-- Copias ligeras para el preview del cliente: el original se conserva para el equipo.
ALTER TABLE post_media ADD COLUMN preview_key TEXT;
ALTER TABLE post_media ADD COLUMN poster_key TEXT;
ALTER TABLE post_media ADD COLUMN size INTEGER;
-- ok: preview listo (o el original ya es ligero) · pending: falta generarlo
ALTER TABLE post_media ADD COLUMN preview_state TEXT;
