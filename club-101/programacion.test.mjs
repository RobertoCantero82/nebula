import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ventanaEnvio, ultimaVentana } from './programacion.mjs';

test('respeta las 19:00 de Madrid en invierno y verano', () => {
  assert.equal(ventanaEnvio('diaria', '2026-01-05T18:15:00Z').clave, 'diaria:2026-01-05');
  assert.equal(ventanaEnvio('diaria', '2026-07-05T17:15:00Z').clave, 'diaria:2026-07-05');
  assert.equal(ventanaEnvio('diaria', '2026-07-05T18:15:00Z'), null);
});

test('semanal solo el domingo a las 09:00 de Madrid', () => {
  assert.equal(ventanaEnvio('semanal', '2026-01-04T08:30:00Z').clave, 'semanal:2026-01-04');
  assert.equal(ventanaEnvio('semanal', '2026-07-05T07:30:00Z').clave, 'semanal:2026-07-05');
  assert.equal(ventanaEnvio('semanal', '2026-07-06T07:30:00Z'), null);
});

test('recupera ventanas perdidas respetando horario de invierno y verano', () => {
  assert.deepEqual(ultimaVentana('diaria', '2026-07-06T08:00:00Z'), { tipo: 'diaria', clave: 'diaria:2026-07-05', corte: '2026-07-05T17:00:00.000Z' });
  assert.deepEqual(ultimaVentana('semanal', '2026-01-05T08:00:00Z'), { tipo: 'semanal', clave: 'semanal:2026-01-04', corte: '2026-01-04T08:00:00.000Z' });
  assert.equal(ultimaVentana('semanal', '2026-07-05T06:59:00Z').clave, 'semanal:2026-06-28');
});
