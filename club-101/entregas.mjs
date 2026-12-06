/** Reserva piezas para un lector activo; la clave impide duplicar cada entrega. */
export async function prepararEntrega({ db, suscripcionId, piezas, ahora = new Date() }) {
  if (!Array.isArray(piezas) || piezas.length === 0) return null;
  if (piezas.some(pieza => typeof pieza.id !== 'string' || !pieza.id)) throw new Error('Contenido no válido.');
  const lote = crypto.randomUUID();
  const instante = ahora.toISOString();
  const ids = [...new Set(piezas.map(pieza => pieza.id))];
  const resultado = await db.batch(ids.map(id => db.prepare(`INSERT OR IGNORE INTO entregas
    (suscripcion_id, contenido_id, lote_id, estado, creada_en, actualizada_en)
    SELECT id, ?, ?, 'preparada', ?, ? FROM suscripciones WHERE id = ? AND estado = 'confirmada'`)
    .bind(id, lote, instante, instante, suscripcionId)));
  const reservados = ids.filter((_, indice) => (resultado[indice].meta?.changes ?? 0) === 1);
  return reservados.length ? { lote, ids: reservados } : null;
}
import { crearEnlaceBaja } from './baja.mjs';
import { crearResumen, crearResumenHtml } from './resumen.mjs';


/** Envía un lote preparado. Ante una respuesta ambigua se detiene para revisión. */
export async function enviarLote({ db, lote, contenido, origenServicio, enviar, ahora = new Date() }) {
  const filas = await db.prepare(`SELECT e.suscripcion_id, e.contenido_id, s.correo
    FROM entregas e JOIN suscripciones s ON s.id = e.suscripcion_id
    WHERE e.lote_id = ? AND e.estado = 'preparada' AND s.estado = 'confirmada'`).bind(lote).all();
  if (!filas.results.length) return 'sin-envio';
  const primera = filas.results[0];
  const ids = new Set(filas.results.map(fila => fila.contenido_id));
  const piezas = contenido.filter(pieza => ids.has(pieza.id));
  if (piezas.length !== ids.size || filas.results.some(fila => fila.suscripcion_id !== primera.suscripcion_id)) {
    await db.batch([db.prepare("UPDATE entregas SET estado = 'incierta', actualizada_en = ? WHERE lote_id = ? AND estado = 'preparada'").bind(ahora.toISOString(), lote)]);
    return 'incierta';
  }
  const gestion = await crearEnlaceBaja({ db, suscripcionId: primera.suscripcion_id, ahora });
  if (!gestion) return 'sin-envio';
  const enlace = new URL('/baja', origenServicio);
  if (enlace.protocol !== 'https:') throw new Error('Origen de servicio no válido.');
  enlace.searchParams.set('token', gestion.token);
  const texto = crearResumen(piezas, enlace.href);
  const html = crearResumenHtml(piezas, enlace.href);
  const instante = ahora.toISOString();
  const marcado = await db.batch([db.prepare(`UPDATE entregas SET estado = 'enviando', actualizada_en = ?
    WHERE lote_id = ? AND estado = 'preparada' AND EXISTS
    (SELECT 1 FROM suscripciones WHERE id = entregas.suscripcion_id AND estado = 'confirmada')`).bind(instante, lote)]);
  if ((marcado[0].meta?.changes ?? 0) !== filas.results.length) return 'sin-envio';
  try {
    await enviar({ destinatario: primera.correo, asunto: 'Novedades de Club 101', texto, html, idempotencia: lote });
    await db.batch([db.prepare("UPDATE entregas SET estado = 'enviada', actualizada_en = ? WHERE lote_id = ? AND estado = 'enviando'").bind(new Date().toISOString(), lote)]);
    return 'enviada';
  } catch (error) {
    if (error?.code === 'CUOTA') {
      await db.batch([db.prepare("UPDATE entregas SET estado = 'preparada', actualizada_en = ? WHERE lote_id = ? AND estado = 'enviando'").bind(new Date().toISOString(), lote)]);
      return 'aplazada';
    }
    // Una caída o timeout no permite saber si el proveedor aceptó el mensaje.
    await db.batch([db.prepare("UPDATE entregas SET estado = 'incierta', actualizada_en = ? WHERE lote_id = ? AND estado = 'enviando'").bind(new Date().toISOString(), lote)]);
    return 'incierta';
  }
}
