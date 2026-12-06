const opciones = new Set([
  'actualidad:tecnologia', 'actualidad:ciencia', 'actualidad:extra', 'actualidad:hazlo-facil',
  'historias:tecnologia', 'historias:ciencia', 'historias:extra', 'cosme', 'trama',
]);

export function validarPreferencias(seleccion) {
  if (!Array.isArray(seleccion) || seleccion.length === 0 || seleccion.length > opciones.size) {
    throw new Error('Elige al menos una sección válida.');
  }
  if (seleccion.some(opcion => typeof opcion !== 'string' || !opciones.has(opcion))) {
    throw new Error('La selección contiene una sección desconocida.');
  }
  if (new Set(seleccion).size !== seleccion.length) {
    throw new Error('La selección contiene secciones repetidas.');
  }
  return [...seleccion];
}
