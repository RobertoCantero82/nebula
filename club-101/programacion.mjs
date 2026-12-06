const relojMadrid = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit',
  weekday: 'short', hour: '2-digit', hourCycle: 'h23',
});

/** Identifica la ventana de envío. La clave permite registrar una sola ejecución por ventana. */
export function ventanaEnvio(frecuencia, instante) {
  const fecha = new Date(instante);
  if (!Number.isFinite(fecha.getTime())) throw new Error('Fecha no válida.');
  const partes = Object.fromEntries(relojMadrid.formatToParts(fecha).map(p => [p.type, p.value]));
  const dia = `${partes.year}-${partes.month}-${partes.day}`;
  if (frecuencia === 'publicacion') return { tipo: frecuencia, clave: null };
  if (frecuencia === 'diaria' && partes.hour === '19') return { tipo: frecuencia, clave: `diaria:${dia}` };
  if (frecuencia === 'semanal' && partes.weekday === 'Sun' && partes.hour === '09') return { tipo: frecuencia, clave: `semanal:${dia}` };
  if (!['diaria', 'semanal'].includes(frecuencia)) throw new Error('Frecuencia no válida.');
  return null;
}

/** Última hora programada, incluso si una ejecución anterior se perdió. */
export function ultimaVentana(frecuencia, instante) {
  if (!['diaria', 'semanal'].includes(frecuencia)) throw new Error('Frecuencia no válida.');
  const fecha = new Date(instante);
  if (!Number.isFinite(fecha.getTime())) throw new Error('Fecha no válida.');
  const p = Object.fromEntries(relojMadrid.formatToParts(fecha).map(x => [x.type, x.value]));
  const local = new Date(Date.UTC(+p.year, +p.month - 1, +p.day));
  const hora = frecuencia === 'diaria' ? 19 : 9;
  if (frecuencia === 'diaria' && +p.hour < hora) local.setUTCDate(local.getUTCDate() - 1);
  if (frecuencia === 'semanal') {
    let dias = local.getUTCDay();
    if (dias === 0 && +p.hour < hora) dias = 7;
    local.setUTCDate(local.getUTCDate() - dias);
  }
  const fechaLocal = local.toISOString().slice(0, 10);
  const objetivo = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate(), hora);
  let utc = objetivo;
  for (let i = 0; i < 3; i++) {
    const partes = Object.fromEntries(relojMadrid.formatToParts(utc).map(x => [x.type, x.value]));
    const equivalente = Date.UTC(+partes.year, +partes.month - 1, +partes.day, +partes.hour);
    const diferencia = equivalente - objetivo;
    if (!diferencia) break;
    utc -= diferencia;
  }
  return { tipo: frecuencia, clave: `${frecuencia}:${fechaLocal}`, corte: new Date(utc).toISOString() };
}
