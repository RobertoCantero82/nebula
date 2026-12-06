import { ultimaVentana } from './programacion.mjs';
import { procesarPagina } from './procesar-pagina.mjs';
import { enviarLote } from './entregas.mjs';

/** Encola ventanas y procesa una página de la ejecución más antigua. */
export async function ejecutarProgramacion({ db, contenido, origenServicio, enviar, ahora = new Date() }) {
  const instante = ahora.toISOString();
  const pendiente = await db.prepare(`SELECT e.lote_id FROM entregas e JOIN suscripciones s ON s.id = e.suscripcion_id
    WHERE e.estado = 'preparada' AND s.estado = 'confirmada' ORDER BY e.creada_en LIMIT 1`).bind().first();
  if (pendiente) await enviarLote({ db, lote: pendiente.lote_id, contenido, origenServicio, enviar, ahora });
  const ventanas = ['diaria', 'semanal'].map(frecuencia => ultimaVentana(frecuencia, ahora));
  await db.batch([
    db.prepare(`INSERT INTO ejecuciones (clave, frecuencia, corte, cursor, estado, actualizada_en)
      VALUES ('publicacion', 'publicacion', ?, '', 'pendiente', ?)
      ON CONFLICT(clave) DO UPDATE SET corte = excluded.corte, cursor = '', estado = 'pendiente', actualizada_en = excluded.actualizada_en
      WHERE ejecuciones.estado = 'completa'`).bind(instante, instante),
    ...ventanas.map(ventana => db.prepare(`INSERT OR IGNORE INTO ejecuciones
    (clave, frecuencia, corte, estado, actualizada_en) VALUES (?, ?, ?, 'pendiente', ?)`)
    .bind(ventana.clave, ventana.tipo, ventana.corte, instante)),
  ]);
  const trabajo = await db.prepare("SELECT clave, frecuencia, corte, cursor FROM ejecuciones WHERE estado = 'pendiente' ORDER BY corte, clave LIMIT 1").bind().first();
  if (!trabajo) return null;
  const pagina = await procesarPagina({ db, contenido, origenServicio, enviar, ahora: new Date(trabajo.corte), cursor: trabajo.cursor, frecuencia: trabajo.frecuencia });
  const nuevoCursor = pagina.siguiente ?? pagina.resultados.at(-1)?.id ?? trabajo.cursor;
  await db.batch([db.prepare(`UPDATE ejecuciones SET cursor = ?, estado = ?, actualizada_en = ?
    WHERE clave = ? AND estado = 'pendiente' AND cursor = ?`)
    .bind(nuevoCursor, pagina.siguiente ? 'pendiente' : 'completa', new Date().toISOString(), trabajo.clave, trabajo.cursor)]);
  return { clave: trabajo.clave, siguiente: pagina.siguiente, resultados: pagina.resultados };
}
