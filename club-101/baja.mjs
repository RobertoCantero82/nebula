import { crearToken, resumirToken } from './tokens.mjs';

/** Crea un enlace para una suscripción activa, destinado al correo de ese lector. */
export async function crearEnlaceBaja({ db, suscripcionId, ahora = new Date() }) {
  const token = crearToken();
  const resumen = await resumirToken(token);
  const caduca = new Date(ahora.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString();
  const resultado = await db.batch([
    db.prepare(`INSERT INTO enlaces_temporales (token_hash, suscripcion_id, finalidad, caduca_en)
      SELECT ?, id, 'gestionar', ? FROM suscripciones WHERE id = ? AND estado = 'confirmada'`).bind(resumen, caduca, suscripcionId),
  ]);
  if ((resultado[0].meta?.changes ?? 0) !== 1) return null;
  return { token, caduca };
}

/** Da de baja una suscripción mediante un enlace de gestión vigente y de un solo uso. */
export async function darDeBaja({ db, token, ahora = new Date() }) {
  let resumen;
  try { resumen = await resumirToken(token); } catch { return false; }
  const instante = ahora.toISOString();
  const [baja] = await db.batch([
    db.prepare(`UPDATE suscripciones SET estado = 'baja', baja_en = ?
      WHERE estado = 'confirmada' AND id = (
        SELECT suscripcion_id FROM enlaces_temporales
        WHERE token_hash = ? AND finalidad = 'gestionar' AND usado_en IS NULL AND caduca_en > ?
      )`).bind(instante, resumen, instante),
    db.prepare(`DELETE FROM entregas WHERE estado = 'preparada' AND suscripcion_id = (
      SELECT s.id FROM suscripciones s JOIN enlaces_temporales e ON e.suscripcion_id = s.id
      WHERE e.token_hash = ? AND e.finalidad = 'gestionar' AND e.usado_en IS NULL
      AND e.caduca_en > ? AND s.estado = 'baja' AND s.baja_en = ?
    )`).bind(resumen, instante, instante),
    db.prepare(`UPDATE enlaces_temporales SET usado_en = ?
      WHERE token_hash = ? AND finalidad = 'gestionar' AND usado_en IS NULL AND caduca_en > ?
      AND EXISTS (SELECT 1 FROM suscripciones WHERE id = enlaces_temporales.suscripcion_id
        AND estado = 'baja' AND baja_en = ?)`).bind(instante, resumen, instante, instante),
  ]);
  return (baja.meta?.changes ?? 0) === 1;
}
