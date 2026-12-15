-- Diseño: piezas sueltas que no son publicación (flyers, cartas, tarjetas, invitaciones).
-- El diseño editable vive en "design" (mismo formato que los slides de una publicación).
-- Las fotos que usa, la portada y los archivos finales viven en R2 bajo <workspace>/<cliente>/disenos/<id>/.
CREATE TABLE IF NOT EXISTS designs (
  id           TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL REFERENCES workspaces(id),
  client_id    TEXT NOT NULL REFERENCES clients(id),
  title        TEXT NOT NULL DEFAULT '',
  kind         TEXT NOT NULL DEFAULT 'flyer',      -- flyer | carta | tarjeta | invitacion | cartel | otro
  format       TEXT NOT NULL DEFAULT 'carta',      -- 4:5 | 1:1 | 9:16 | carta | media | a4 | a5 | tarjeta
  status       TEXT NOT NULL DEFAULT 'borrador',   -- borrador | revision | lista | entregada
  brief        TEXT NOT NULL DEFAULT '',
  owner_member TEXT REFERENCES members(id),
  design       TEXT,                               -- JSON del editor
  cover_key    TEXT,                               -- miniatura de la primera página
  files        TEXT,                               -- JSON con los archivos finales de la última descarga
  created_by   TEXT,
  created_at   TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at   TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_designs_client ON designs(client_id, updated_at);
