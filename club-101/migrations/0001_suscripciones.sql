-- Estructura inicial de Club 101 para Cloudflare D1 (SQLite).
-- No contiene datos personales ni crea una base de datos remota.
PRAGMA foreign_keys = ON;

CREATE TABLE suscripciones (
  id TEXT PRIMARY KEY NOT NULL,
  correo TEXT NOT NULL COLLATE NOCASE UNIQUE,
  estado TEXT NOT NULL CHECK (estado IN ('pendiente', 'confirmada', 'baja')),
  creada_en TEXT NOT NULL,
  confirmada_en TEXT,
  baja_en TEXT,
  version_consentimiento TEXT NOT NULL,
  CHECK (estado != 'confirmada' OR confirmada_en IS NOT NULL),
  CHECK (estado != 'baja' OR baja_en IS NOT NULL)
);

CREATE TABLE preferencias (
  suscripcion_id TEXT NOT NULL REFERENCES suscripciones(id) ON DELETE CASCADE,
  opcion TEXT NOT NULL CHECK (opcion IN (
    'actualidad:tecnologia', 'actualidad:ciencia', 'actualidad:extra', 'actualidad:hazlo-facil',
    'historias:tecnologia', 'historias:ciencia', 'historias:extra',
    'cosme', 'trama'
  )),
  PRIMARY KEY (suscripcion_id, opcion)
);

-- Solo se guarda el resumen criptográfico del enlace, nunca el token original.
CREATE TABLE enlaces_temporales (
  token_hash TEXT PRIMARY KEY NOT NULL,
  suscripcion_id TEXT NOT NULL REFERENCES suscripciones(id) ON DELETE CASCADE,
  finalidad TEXT NOT NULL CHECK (finalidad IN ('confirmar', 'gestionar')),
  caduca_en TEXT NOT NULL,
  usado_en TEXT
);

CREATE INDEX enlaces_por_suscripcion ON enlaces_temporales(suscripcion_id);
