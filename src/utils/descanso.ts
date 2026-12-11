// Fechas de descanso editorial (hora de Madrid).
const festivos = new Set(['2026-12-08']);

export function esDiaDeDescanso(fecha: Date): boolean {
  const opciones = { timeZone: 'Europe/Madrid' };
  const dia = new Intl.DateTimeFormat('sv-SE', { ...opciones, year: 'numeric', month: '2-digit', day: '2-digit' }).format(fecha);
  return festivos.has(dia);
}
