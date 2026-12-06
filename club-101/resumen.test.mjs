import { test } from 'node:test';
import assert from 'node:assert/strict';
import { crearResumen, crearResumenHtml } from './resumen.mjs';

test('el resumen incluye la historia y el enlace de baja', () => {
  const texto = crearResumen([{ seccion: 'historias', titulo: 'Una historia', url: 'https://diarionebula.es/articulos/una/' }], 'https://club.example/baja');
  assert.match(texto, /Historias con datos: Una historia/);
  assert.match(texto, /https:\/\/club\.example\/baja/);
});

test('el boletín visual escapa el contenido y conserva los enlaces', () => {
  const html = crearResumenHtml([{ seccion: 'historias', titulo: 'Una <historia>', descripcion: 'Ciencia & datos', url: 'https://diarionebula.es/articulos/una/' }], 'https://club.example/baja?token=123');
  assert.match(html, /Una &lt;historia&gt;/);
  assert.match(html, /Ciencia &amp; datos/);
  assert.match(html, /https:\/\/diarionebula\.es\/articulos\/una\//);
  assert.match(html, /https:\/\/club\.example\/baja\?token=123/);
});

test('rechaza correo vacío o enlaces externos', () => {
  assert.throws(() => crearResumen([], 'https://club.example/baja'));
  assert.throws(() => crearResumen([{ seccion: 'trama', titulo: 'Ejemplo', url: 'https://example.org/' }], 'https://club.example/baja'));
});
