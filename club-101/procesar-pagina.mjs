import { procesarSuscripcion } from './procesar-suscripcion.mjs';
import { enviarLote } from './entregas.mjs';

/** Procesa una página limitada y devuelve un cursor para continuar sin saltar lectores. */
export async function procesarPagina({ db, contenido, origenServicio, enviar, ahora, cursor = '', limite = 5, frecuencia }) {
  if (!Number.isInteger(limite) || limite < 1 || limite > 20) throw new Error('Límite no válido.');
  if (!['publicacion', 'diaria', 'semanal'].includes(frecuencia)) throw new Error('Frecuencia no válida.');
  const pagina = await db.prepare(`SELECT id, correo, estado, frecuencia, confirmada_en, preferencias_actualizadas_en FROM suscripciones
    WHERE estado = 'confirmada' AND frecuencia = ? AND id > ? ORDER BY id LIMIT ?`).bind(frecuencia, cursor, limite + 1).all();
  const suscripciones = pagina.results.slice(0, limite);
  const resultados = [];
  for (const suscripcion of suscripciones) {
    const pendientes = await db.prepare("SELECT DISTINCT lote_id FROM entregas WHERE suscripcion_id = ? AND estado = 'preparada' ORDER BY lote_id").bind(suscripcion.id).all();
    const recuperados = [];
    for (const pendiente of pendientes.results) {
      recuperados.push(await enviarLote({ db, lote: pendiente.lote_id, contenido, origenServicio, enviar, ahora }));
    }
    const preferencias = await db.prepare('SELECT opcion FROM preferencias WHERE suscripcion_id = ?').bind(suscripcion.id).all();
    const entregas = await db.prepare('SELECT contenido_id FROM entregas WHERE suscripcion_id = ?').bind(suscripcion.id).all();
    const estados = await procesarSuscripcion({ db, suscripcion, contenido, preferencias: preferencias.results.map(p => p.opcion), yaReservadas: entregas.results.map(e => e.contenido_id), origenServicio, enviar, ahora });
    resultados.push({ id: suscripcion.id, estados: [...recuperados, ...estados] });
  }
  return { resultados, siguiente: pagina.results.length > limite ? suscripciones.at(-1).id : null };
}
