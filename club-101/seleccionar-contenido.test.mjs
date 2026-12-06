import { test } from 'node:test';
import assert from 'node:assert/strict';
import { seleccionarContenido } from './seleccionar-contenido.mjs';

test('selecciona solo novedades del periodo y preferencias, sin duplicarlas', () => {
  const piezas = [
    { id: '1', seccion: 'actualidad', categoria: 'ciencia', publicado: '2026-01-02T10:00:00Z' },
    { id: '2', seccion: 'actualidad', categoria: 'extra', publicado: '2026-01-02T10:00:00Z' },
    { id: '3', seccion: 'cosme', publicado: '2026-01-02T11:00:00Z' },
    { id: '4', seccion: 'cosme', publicado: '2026-01-01T10:00:00Z' },
    { id: '5', seccion: 'cosme', publicado: '2026-01-03T10:00:00Z' },
  ];
  const resultado = seleccionarContenido({ contenido: [...piezas, piezas[0]], preferencias: ['actualidad:ciencia', 'cosme'], desde: '2026-01-01T10:00:00Z', hasta: '2026-01-02T11:00:00Z' });
  assert.deepEqual(resultado.map(p => p.id), ['1', '3']);
});

test('rechaza intervalos incorrectos', () => {
  assert.throws(() => seleccionarContenido({ contenido: [], preferencias: [], desde: 'no es fecha', hasta: '2026-01-02' }));
});
