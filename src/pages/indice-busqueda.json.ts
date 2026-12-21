import { getCollection } from 'astro:content';
import { nombreCategoria } from '../utils/temas';
import { fechaPublicacion, estaPublicada } from '../utils/publicacion';

export async function GET() {
const limpiarTexto = (texto = '') => texto
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/\[[^\]]*\]\([^)]*\)/g, ' ')
  .replace(/[#*_`>|{}]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const ahora = new Date();
const articulos = (await getCollection('articulos')).filter(articulo => estaPublicada(articulo.data, ahora));
const actualidad = (await getCollection('actualidad')).filter(pieza => estaPublicada(pieza.data, ahora));
const indiceBusqueda = [
  ...articulos
  .sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime())
  .map((articulo) => ({
    titulo: articulo.data.titulo,
    descripcion: articulo.data.descripcion,
    tema: articulo.data.serie === 'trama' ? 'CINE | TRAMA' : articulo.data.tema,
    ruta: articulo.data.serie === 'a-prueba' ? `/a-prueba/${articulo.id}/` : `/articulos/${articulo.id}/`,
    texto: limpiarTexto(articulo.body),
  })),
  ...actualidad
    .sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime())
    .map((pieza) => ({
      publicar: fechaPublicacion(pieza.data).getTime(),
      titulo: pieza.data.titulo,
      descripcion: pieza.data.descripcion,
      tema: `ACTUALIDAD | ${nombreCategoria(pieza.data.categoria).toUpperCase()}`,
      ruta: `/actualidad/${pieza.id}/`,
      texto: limpiarTexto(pieza.body),
    })),
];

return new Response(JSON.stringify(indiceBusqueda), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
