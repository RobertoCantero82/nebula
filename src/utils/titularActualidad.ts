// elijo una palabra del titular y conservo el texto original completo
export const fragmentarTitular = (titulo: string, palabraDestacada?: string) => {
  const palabras = [...titulo.matchAll(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu)];
  if (palabraDestacada !== undefined) {
    const seleccion = palabraDestacada.trim();
    if (!seleccion) return { antes: titulo, palabra: '', despues: '' };
    const literal = seleccion.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const elegida = new RegExp('(?<![\\p{L}\\p{N}_])' + literal + '(?![\\p{L}\\p{N}_])', 'iu').exec(titulo);
    if (!elegida) return { antes: titulo, palabra: '', despues: '' };
    const inicio = elegida.index!;
    return { antes: titulo.slice(0, inicio), palabra: elegida[0], despues: titulo.slice(inicio + elegida[0].length) };
  }
  const preferidas = ['Kodak', 'Neptuno', 'Marvel', 'Marianas', 'Voyager', 'Tesla', 'Matrix', 'átomo'];
  const elegida = preferidas.map(palabra => palabras.find(p => p[0].toLocaleLowerCase('es') === palabra.toLocaleLowerCase('es'))).find(Boolean)
    ?? palabras.filter(p => /\p{L}/u.test(p[0])).sort((a, b) => b[0].length - a[0].length)[0];
  if (!elegida) return { antes: titulo, palabra: '', despues: '' };
  const inicio = elegida.index!;
  return { antes: titulo.slice(0, inicio), palabra: elegida[0], despues: titulo.slice(inicio + elegida[0].length) };
};

