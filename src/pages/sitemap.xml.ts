import type { APIRoute } from 'astro';
import { temas } from '../utils/temas';
import { getCollection } from 'astro:content';
import { estaPublicada } from '../utils/publicacion';

const escaparXml = (valor: string) =>
  valor.replace(/[<>&'\"]/g, (caracter) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    "'": '&apos;',
    '"': '&quot;',
  })[caracter] ?? caracter);

export const GET: APIRoute = async ({ site }) => {
  const origen = site ?? new URL('https://diarionebula.es');
  const base = new URL('/', origen);
  const ahora = new Date();
  const articulos = (await getCollection('articulos')).filter(
    (articulo) => articulo.data.serie !== 'a-prueba' && estaPublicada(articulo.data, ahora)
  );
  const actualidad = (await getCollection('actualidad')).filter(
    (pieza) => estaPublicada(pieza.data, ahora)
  );
  const paginas = [
    ...temas.map(tema => ({ url: new URL(`temas/${tema.clave}/`, base).href })),
    { url: base.href },
    { url: new URL('trabaja-conmigo/', base).href },
    { url: new URL('laboratorio/', base).href },
    { url: new URL('laboratorio/lo-que-te-preocupa/', base).href },
    { url: new URL('club-101/', base).href },
    { url: new URL('colabora/', base).href },
    { url: new URL('articulos/', base).href },
    { url: new URL('actualidad/', base).href },
    { url: new URL('trama/', base).href },
    { url: new URL('a-prueba/', base).href },
    { url: new URL('a-prueba/somnibuds-48-horas/', base).href },
    { url: new URL('mas-cosme/', base).href },
    { url: new URL('sobre-nebula/', base).href },
    { url: new URL('privacidad/', base).href },
    ...articulos.map((articulo) => ({
      url: new URL(`articulos/${articulo.id}/`, base).href,
    })),
    ...actualidad.map((pieza) => ({
      url: new URL(`actualidad/${pieza.id}/`, base).href,
    })),
  ];

  const urls = paginas.map(({ url }) => `
  <url>
    <loc>${escaparXml(url)}</loc>
  </url>`).join('');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
