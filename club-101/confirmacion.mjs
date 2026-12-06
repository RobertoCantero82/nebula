import { resumirToken } from './tokens.mjs';

/** Confirma una solicitud pendiente solo si el enlace sigue vigente y sin usar. */
export async function confirmarAlta({ db, token, ahora = new Date() }) {
  let resumen;
  try {
    resumen = await resumirToken(token);
  } catch {
    return false;
  }
  const instante = ahora.toISOString();
  const [confirmacion] = await db.batch([
    db.prepare(`UPDATE suscripciones SET estado = 'confirmada', confirmada_en = ?
      WHERE estado = 'pendiente' AND id = (
        SELECT suscripcion_id FROM enlaces_temporales
        WHERE token_hash = ? AND finalidad = 'confirmar' AND usado_en IS NULL AND caduca_en > ?
      )`).bind(instante, resumen, instante),
    db.prepare(`UPDATE enlaces_temporales SET usado_en = ?
      WHERE token_hash = ? AND finalidad = 'confirmar' AND usado_en IS NULL AND caduca_en > ?
      AND EXISTS (SELECT 1 FROM suscripciones WHERE id = enlaces_temporales.suscripcion_id
        AND estado = 'confirmada' AND confirmada_en = ?)`).bind(instante, resumen, instante, instante),
  ]);
  return (confirmacion.meta?.changes ?? 0) === 1;
}
