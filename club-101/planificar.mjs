import { seleccionarContenido } from './seleccionar-contenido.mjs';
import { ventanaEnvio } from './programacion.mjs';

/** Propone lotes sin enviarlos. La reserva persistente se realiza en un paso posterior. */
export function planificar({ suscripcion, contenido, preferencias, yaReservadas, ahora }) {
  if (suscripcion.estado !== 'confirmada') return [];
  const ventana = ventanaEnvio(suscripcion.frecuencia, ahora);
  if (!ventana) return [];
  const confirmada = new Date(suscripcion.confirmada_en).getTime();
  const actualizada = suscripcion.preferencias_actualizadas_en ? new Date(suscripcion.preferencias_actualizadas_en).getTime() : confirmada;
  const desde = Math.max(confirmada, actualizada);
  const hasta = new Date(ahora).getTime();
  if (!Number.isFinite(desde) || desde >= hasta) return [];
  const reservadas = new Set(yaReservadas);
  const novedades = seleccionarContenido({ contenido, preferencias, desde, hasta })
    .filter(pieza => !reservadas.has(pieza.id))
    .sort((a, b) => Date.parse(a.publicado) - Date.parse(b.publicado));
  if (!novedades.length) return [];
  if (suscripcion.frecuencia === 'publicacion') return novedades.map(pieza => [pieza]);
  return [novedades];
}
