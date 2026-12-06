CREATE TABLE cuota_envios (
  id TEXT PRIMARY KEY NOT NULL,
  reservada_en TEXT NOT NULL,
  clase TEXT NOT NULL CHECK (clase IN ('gestion', 'novedades'))
);
CREATE INDEX cuota_por_fecha ON cuota_envios(reservada_en);
