import { planificar } from './planificar.mjs';
import { prepararEntrega, enviarLote } from './entregas.mjs';

/** Procesa solo un lector; el programador controla el número de lectores por ejecución. */
export async function procesarSuscripcion({ db, suscripcion, contenido, preferencias, yaReservadas, origenServicio, enviar, ahora }) {
  const lotes = planificar({ suscripcion, contenido, preferencias, yaReservadas, ahora });
  const resultados = [];
  for (const piezas of lotes) {
    const reserva = await prepararEntrega({ db, suscripcionId: suscripcion.id, piezas, ahora });
    if (!reserva) continue;
    const contenidoReservado = piezas.filter(pieza => reserva.ids.includes(pieza.id));
    resultados.push(await enviarLote({ db, lote: reserva.lote, contenido: contenidoReservado, origenServicio, enviar, ahora }));
  }
  return resultados;
}
