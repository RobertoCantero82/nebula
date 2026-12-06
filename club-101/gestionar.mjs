import { resumirToken } from './tokens.mjs';
import { validarPreferencias } from './preferencias.mjs';

/** Actualiza las preferencias de una suscripción activa con un enlace de un solo uso. */
export async function cambiarPreferencias({ db, token, preferencias, frecuencia, ahora = new Date() }) {
  const seleccion = validarPreferencias(preferencias);
  if (!['publicacion', 'diaria', 'semanal'].includes(frecuencia)) throw new Error('Elige una frecuencia válida.');
  let resumen;
  try { resumen = await resumirToken(token); } catch { return false; }
  const instante = ahora.toISOString();
  const enlace = await db.prepare(`SELECT suscripcion_id FROM enlaces_temporales
    WHERE token_hash = ? AND finalidad = 'gestionar' AND usado_en IS NULL AND caduca_en > ?`).bind(resumen, instante).first();
  if (!enlace) return false;
  const id = enlace.suscripcion_id;
  const valido = `EXISTS (SELECT 1 FROM enlaces_temporales WHERE token_hash = ? AND finalidad = 'gestionar'
    AND usado_en IS NULL AND caduca_en > ? AND suscripcion_id = ?)`;
  const operaciones = [
    db.prepare(`UPDATE suscripciones SET frecuencia = ?, preferencias_actualizadas_en = ? WHERE id = ? AND estado = 'confirmada' AND ${valido}`).bind(frecuencia, instante, id, resumen, instante, id),
    db.prepare(`DELETE FROM entregas WHERE suscripcion_id = ? AND estado = 'preparada' AND ${valido}
      AND EXISTS (SELECT 1 FROM suscripciones WHERE id = ? AND estado = 'confirmada')`).bind(id, resumen, instante, id, id),
    db.prepare(`DELETE FROM preferencias WHERE suscripcion_id = ? AND ${valido}
      AND EXISTS (SELECT 1 FROM suscripciones WHERE id = ? AND estado = 'confirmada')`).bind(id, resumen, instante, id, id),
    ...seleccion.map(opcion => db.prepare(`INSERT INTO preferencias (suscripcion_id, opcion) SELECT ?, ? WHERE ${valido}
      AND EXISTS (SELECT 1 FROM suscripciones WHERE id = ? AND estado = 'confirmada')`).bind(id, opcion, resumen, instante, id, id)),
    db.prepare(`UPDATE enlaces_temporales SET usado_en = ? WHERE token_hash = ? AND usado_en IS NULL AND caduca_en > ?
      AND EXISTS (SELECT 1 FROM suscripciones WHERE id = ? AND estado = 'confirmada')`).bind(instante, resumen, instante, id),
  ];
  const resultado = await db.batch(operaciones);
  return (resultado[0].meta?.changes ?? 0) === 1;
}
