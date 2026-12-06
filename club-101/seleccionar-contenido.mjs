/** Filtra piezas publicadas en un intervalo para las secciones elegidas. */
export function seleccionarContenido({ contenido, preferencias, desde, hasta }) {
  if (!Array.isArray(contenido) || !Array.isArray(preferencias)) throw new Error('Contenido o preferencias no válidos.');
  const inicio = new Date(desde).getTime();
  const fin = new Date(hasta).getTime();
  if (!Number.isFinite(inicio) || !Number.isFinite(fin) || inicio >= fin) throw new Error('Intervalo no válido.');
  const seleccion = new Set(preferencias);
  const ids = new Set();
  return contenido.filter(pieza => {
    const momento = Date.parse(pieza.publicado);
    const opcion = ['actualidad', 'historias'].includes(pieza.seccion)
      ? `${pieza.seccion}:${pieza.categoria}` : pieza.seccion;
    if (!pieza.id || ids.has(pieza.id) || !Number.isFinite(momento) || momento <= inicio || momento > fin || !seleccion.has(opcion)) return false;
    ids.add(pieza.id);
    return true;
  });
}
