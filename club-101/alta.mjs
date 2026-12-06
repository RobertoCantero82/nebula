import { validarPreferencias } from './preferencias.mjs';
import { crearToken, resumirToken } from './tokens.mjs';

/** Prepara el alta sin activar la suscripción. Requiere una base D1 vinculada. */
export async function solicitarAlta({ db, correo, preferencias, frecuencia, ahora = new Date() }) {
  if (typeof correo !== 'string') throw new Error('Introduce un correo válido.');
  const direccion = correo.trim().toLowerCase();
  if (direccion.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(direccion)) {
    throw new Error('Introduce un correo válido.');
  }
  const seleccion = validarPreferencias(preferencias);
  if (!['publicacion', 'diaria', 'semanal'].includes(frecuencia)) throw new Error('Elige una frecuencia válida.');
  const existente = await db.prepare('SELECT id, estado FROM suscripciones WHERE correo = ?').bind(direccion).first();
  // Nunca se modifican preferencias de una suscripción ya confirmada mediante un alta pública.
  if (existente?.estado === 'confirmada') return { token: null };

  const id = existente?.id ?? crypto.randomUUID();
  const token = crearToken();
  const resumen = await resumirToken(token);
  const instante = ahora.toISOString();
  const caduca = new Date(ahora.getTime() + 24 * 60 * 60 * 1000).toISOString();
  const acciones = [
    db.prepare(`INSERT INTO suscripciones (id, correo, estado, creada_en, version_consentimiento, frecuencia)
      VALUES (?, ?, 'pendiente', ?, '1', ?)
      ON CONFLICT(correo) DO UPDATE SET estado = 'pendiente', creada_en = excluded.creada_en,
        confirmada_en = NULL, baja_en = NULL, version_consentimiento = excluded.version_consentimiento, frecuencia = excluded.frecuencia
      WHERE suscripciones.estado != 'confirmada'`).bind(id, direccion, instante, frecuencia),
    db.prepare("DELETE FROM preferencias WHERE suscripcion_id = (SELECT id FROM suscripciones WHERE correo = ? AND estado = 'pendiente')").bind(direccion),
    ...seleccion.map(opcion => db.prepare("INSERT INTO preferencias (suscripcion_id, opcion) SELECT id, ? FROM suscripciones WHERE correo = ? AND estado = 'pendiente'").bind(opcion, direccion)),
    db.prepare("DELETE FROM enlaces_temporales WHERE suscripcion_id = (SELECT id FROM suscripciones WHERE correo = ? AND estado = 'pendiente') AND finalidad = 'confirmar'").bind(direccion),
    db.prepare("INSERT INTO enlaces_temporales (token_hash, suscripcion_id, finalidad, caduca_en) SELECT ?, id, 'confirmar', ? FROM suscripciones WHERE correo = ? AND estado = 'pendiente'").bind(resumen, caduca, direccion),
  ];
  const resultado = await db.batch(acciones);
  if ((resultado[0].meta?.changes ?? 0) !== 1) return { token: null };
  return { token, correo: direccion, caduca };
}
