import { test } from 'node:test';
import assert from 'node:assert/strict';
import { planificar } from './planificar.mjs';

const contenido = [
  { id: 'antes', seccion: 'cosme', publicado: '2026-01-01T10:00:00Z' },
  { id: 'uno', seccion: 'cosme', publicado: '2026-01-02T10:00:00Z' },
  { id: 'dos', seccion: 'cosme', publicado: '2026-01-03T10:00:00Z' },
];
const base = { contenido, preferencias: ['cosme'], yaReservadas: [], ahora: '2026-01-04T18:00:00Z' };

test('cada publicación se prepara por separado y excluye piezas anteriores al alta', () => {
  const lotes = planificar({ ...base, suscripcion: { estado: 'confirmada', frecuencia: 'publicacion', confirmada_en: '2026-01-01T10:00:00Z' } });
  assert.deepEqual(lotes.map(lote => lote.map(p => p.id)), [['uno'], ['dos']]);
});

test('el resumen diario agrupa novedades y excluye piezas ya reservadas', () => {
  const lotes = planificar({ ...base, yaReservadas: ['uno'], suscripcion: { estado: 'confirmada', frecuencia: 'diaria', confirmada_en: '2026-01-01T10:00:00Z' } });
  assert.deepEqual(lotes.map(lote => lote.map(p => p.id)), [['dos']]);
  assert.deepEqual(planificar({ ...base, ahora: '2026-01-04T17:00:00Z', suscripcion: { estado: 'confirmada', frecuencia: 'diaria', confirmada_en: '2026-01-01T10:00:00Z' } }), []);
});

test('no prepara envíos para bajas', () => {
  assert.deepEqual(planificar({ ...base, suscripcion: { estado: 'baja', frecuencia: 'publicacion' } }), []);
});

test('no envía contenido anterior a un cambio de preferencias', () => {
  const lotes = planificar({ ...base, suscripcion: { estado: 'confirmada', frecuencia: 'diaria', confirmada_en: '2026-01-01T10:00:00Z', preferencias_actualizadas_en: '2026-01-02T12:00:00Z' } });
  assert.deepEqual(lotes.map(lote => lote.map(p => p.id)), [['dos']]);
});
