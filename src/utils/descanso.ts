// Fechas de descanso editorial adicionales a los fines de semana (hora de Madrid).
const festivos = new Set(['2026-12-08']);

export function esDiaDeDescanso(fecha: Date): boolean {
  const opciones = { timeZone: 'Europe/Madrid' };
  const dia = new Intl.DateTimeFormat('sv-SE', { ...opciones, year: 'numeric', month: '2-digit', day: '2-digit' }).format(fecha);
  const semana = new Intl.DateTimeFormat('en-US', { ...opciones, weekday: 'short' }).format(fecha);
  return festivos.has(dia) || semana === 'Sat' || semana === 'Sun';
}
