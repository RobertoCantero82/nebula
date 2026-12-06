CREATE TABLE ejecuciones (
  clave TEXT PRIMARY KEY NOT NULL,
  frecuencia TEXT NOT NULL CHECK (frecuencia IN ('publicacion', 'diaria', 'semanal')),
  corte TEXT NOT NULL,
  cursor TEXT NOT NULL DEFAULT '',
  estado TEXT NOT NULL CHECK (estado IN ('pendiente', 'completa')),
  actualizada_en TEXT NOT NULL
);

CREATE INDEX ejecuciones_pendientes ON ejecuciones(estado, corte);
