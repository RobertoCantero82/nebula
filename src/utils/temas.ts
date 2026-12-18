export const temas = [
  { clave: 'tecnologia', nombre: 'Tecnología', descripcion: 'Inteligencia artificial, dispositivos y el mundo digital.' },
  { clave: 'ciencia', nombre: 'Ciencia', descripcion: 'Espacio, naturaleza e investigación.' },
  { clave: 'ia', nombre: 'Inteligencia artificial', descripcion: 'Noticias e historias sobre inteligencia artificial.' },
  { clave: 'cine-series', nombre: 'Cine y series', descripcion: 'Historias de cine y series.' },
  { clave: 'videojuegos', nombre: 'Videojuegos', descripcion: 'Noticias e historias sobre videojuegos.' },
  { clave: 'espacio', nombre: 'Espacio', descripcion: 'Exploración espacial y astronomía.' },
  { clave: 'vehiculos-electricos', nombre: 'Vehículos eléctricos', descripcion: 'Noticias sobre movilidad eléctrica.' },
  { clave: 'deporte', nombre: 'Deporte', descripcion: 'Historias y datos del deporte.' },
  { clave: 'sociedad', nombre: 'Sociedad', descripcion: 'Historias y datos sobre nuestra vida en común.' },
  { clave: 'economia', nombre: 'Economía', descripcion: 'Datos e historias sobre empresas y economía.' },
  { clave: 'extra', nombre: 'Cultura y más', descripcion: 'Cine, series, cultura y otras historias sorprendentes.' },
  { clave: 'hazlo-facil', nombre: 'Modo fácil', descripcion: 'Trucos, consejos y pequeñas soluciones para tu día a día.' },
];

// Los temas editoriales son independientes de las categorías de Club 101.
export function perteneceASeccion(data: { tema?: string; categoria?: string; serie?: string }, clave: string): boolean {
  const valor = (data.categoria || data.tema || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
  if (clave === 'extra') return temaPrincipal(data) === 'extra';
  if (clave === 'cine-series') return data.serie === 'trama' || /cine|series/.test(valor);
  if (clave === 'deporte') return /baloncesto|deporte/.test(valor);
  if (clave === 'sociedad') return /sociedad/.test(valor);
  if (clave === 'economia') return /economia/.test(valor);
  if (clave === 'ia') return /inteligencia artificial|^ia$/.test(valor);
  return temaPrincipal(data) === clave || valor === clave;
}

// agrupo las publicaciones y conservo sus categorías y enlaces originales
export function temaPrincipal(data: { tema?: string; categoria?: string; serie?: string }): string {
  if (data.serie === 'trama') return 'extra';
  const tema = (data.categoria || data.tema || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
  if (/^hazlo[- ]facil$/.test(tema)) return 'hazlo-facil';
  if (/tecnologia|inteligencia artificial|^ia$|robotica|software|vehiculos-electricos/.test(tema)) return 'tecnologia';
  if (/ciencia|biodiversidad|biologia|espacio|fisica|naturaleza/.test(tema)) return 'ciencia';
  return 'extra';
}

export function nombreCategoria(categoria: string): string {
  const nombres: Record<string, string> = {
    tecnologia: 'Tecnología', ia: 'IA', ciencia: 'Ciencia', espacio: 'Espacio',
    'vehiculos-electricos': 'Vehículos eléctricos', videojuegos: 'Videojuegos',
    'cine-series': 'Cine y series', 'hazlo-facil': 'Modo fácil',
  };
  return nombres[categoria] ?? temas.find(tema => tema.clave === temaPrincipal({ categoria }))?.nombre ?? 'Cultura y más';
}
