import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import tiras from '../../../public/cosme/tiras.json';
import { estaPublicada, fechaPublicacion } from '../../utils/publicacion';
import { temaPrincipal } from '../../utils/temas';

export const GET: APIRoute = async ({ site }) => {
  const ahora = new Date();
  const origen = site ?? new URL('https://diarionebula.es');
  const url = (ruta: string) => new URL(ruta, origen).href;
  const actualidad = (await getCollection('actualidad'))
    .filter(pieza => estaPublicada(pieza.data, ahora))
    .map(pieza => ({
      id: `actualidad/${pieza.id}`,
      seccion: 'actualidad',
      categoria: temaPrincipal(pieza.data),
      titulo: pieza.data.titulo,
      descripcion: pieza.data.descripcion,
      url: url(`/actualidad/${pieza.id}/`),
      publicado: fechaPublicacion(pieza.data).toISOString(),
    }));
  const articulos = (await getCollection('articulos'))
    .filter(articulo => estaPublicada(articulo.data, ahora))
    .map(articulo => ({
      id: `articulos/${articulo.id}`,
      seccion: articulo.data.serie === 'trama' ? 'trama' : 'historias',
      categoria: articulo.data.serie === 'trama' ? null : articulo.data.categoriaClub,
      titulo: articulo.data.titulo,
      descripcion: articulo.data.descripcion,
      url: url(`/articulos/${articulo.id}/`),
      publicado: fechaPublicacion(articulo.data).toISOString(),
    }));
  const cosme = tiras.map(tira => ({
    id: `cosme/${tira.fecha}`,
    seccion: 'cosme',
    categoria: null,
    titulo: `Cosme: ${tira.fecha}`,
    descripcion: '',
    url: url('/mas-cosme/'),
    publicado: fechaPublicacion({ fecha: new Date(`${tira.fecha}T00:00:00Z`), hora: 'hora' in tira && typeof tira.hora === 'string' ? tira.hora : '00:00' }).toISOString(),
  })).filter(tira => new Date(tira.publicado) <= ahora);

  const contenido = [...actualidad, ...articulos, ...cosme]
    .sort((a, b) => b.publicado.localeCompare(a.publicado));

  return new Response(JSON.stringify({ contenido }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
