-- Registro de entregas para evitar enviar dos veces una misma pieza.
CREATE TABLE entregas (
  suscripcion_id TEXT NOT NULL REFERENCES suscripciones(id) ON DELETE CASCADE,
  contenido_id TEXT NOT NULL,
  lote_id TEXT NOT NULL,
  estado TEXT NOT NULL CHECK (estado IN ('preparada', 'enviando', 'enviada', 'incierta')),
  creada_en TEXT NOT NULL,
  actualizada_en TEXT NOT NULL,
  PRIMARY KEY (suscripcion_id, contenido_id)
);

CREATE INDEX entregas_por_lote ON entregas(lote_id);
