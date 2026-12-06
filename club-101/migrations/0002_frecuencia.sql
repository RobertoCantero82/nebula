ALTER TABLE suscripciones ADD COLUMN frecuencia TEXT NOT NULL DEFAULT 'diaria'
  CHECK (frecuencia IN ('publicacion', 'diaria', 'semanal'));
