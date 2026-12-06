import { enviarCorreo } from './brevo.mjs';

/** Límite conservador móvil de 24 horas, con margen para confirmaciones y gestión. */
export async function enviarConCuota({ db, clase, ahora = new Date(), enviar = enviarCorreo, ...correo }) {
  if (!['gestion', 'novedades'].includes(clase)) throw new Error('Clase de correo no válida.');
  const instante = ahora.toISOString();
  const inicio = new Date(ahora.getTime() - 24 * 60 * 60 * 1000).toISOString();
  const maximo = clase === 'novedades' ? 200 : 250;
  const resultado = await db.batch([
    db.prepare('DELETE FROM cuota_envios WHERE reservada_en <= ?').bind(inicio),
    db.prepare(`INSERT INTO cuota_envios (id, reservada_en, clase)
      SELECT ?, ?, ? WHERE (SELECT COUNT(*) FROM cuota_envios WHERE reservada_en > ?) < ?`)
      .bind(crypto.randomUUID(), instante, clase, inicio, maximo),
  ]);
  if ((resultado[1].meta?.changes ?? 0) !== 1) {
    const error = new Error('Límite temporal de envíos alcanzado.');
    error.code = 'CUOTA';
    throw error;
  }
  return enviar(correo);
}
