/** Aplica bajas y rechazos definitivos recibidos del proveedor de correo. */
export async function registrarEventoBrevo({ db, evento, ahora = new Date() }) {
  if (!evento || !['unsubscribe', 'unsubscribed', 'spam', 'hard_bounce', 'blocked', 'invalid'].includes(evento.event)) return false;
  if (typeof evento.email !== 'string' || !Number.isFinite(evento.ts_event)) return false;
  const correo = evento.email.trim().toLowerCase();
  if (correo.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return false;
  const fecha = new Date(evento.ts_event * 1000);
  if (!Number.isFinite(fecha.getTime()) || fecha > ahora) return false;
  const resultado = await db.batch([
    db.prepare(`UPDATE suscripciones SET estado = 'baja', baja_en = ?
      WHERE correo = ? AND estado = 'confirmada' AND confirmada_en <= ?`).bind(ahora.toISOString(), correo, fecha.toISOString()),
    db.prepare(`DELETE FROM entregas WHERE estado = 'preparada' AND suscripcion_id =
      (SELECT id FROM suscripciones WHERE correo = ? AND estado = 'baja' AND baja_en = ?)`).bind(correo, ahora.toISOString()),
  ]);
  return (resultado[0].meta?.changes ?? 0) === 1;
}
