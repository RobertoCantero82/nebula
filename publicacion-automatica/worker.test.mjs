import { test } from 'node:test';
import assert from 'node:assert/strict';
import { debePublicar, ejecutar } from './worker.mjs';

test('respeta Madrid en invierno, verano y fines de semana', () => {
  assert.equal(debePublicar(new Date('2026-12-09T14:00:00Z')), true);
  assert.equal(debePublicar(new Date('2026-07-08T13:00:00Z')), true);
  assert.equal(debePublicar(new Date('2026-12-09T14:10:00Z')), true);
  assert.equal(debePublicar(new Date('2026-12-09T13:55:00Z')), false);
  assert.equal(debePublicar(new Date('2026-12-12T14:00:00Z')), true);
  assert.equal(debePublicar(new Date('2026-12-09T07:00:00Z')), true);
  assert.equal(debePublicar(new Date('2026-12-09T06:00:00Z')), false);
  assert.equal(debePublicar(new Date('2026-07-08T06:00:00Z')), true);
  assert.equal(debePublicar(new Date('2026-12-09T20:00:00Z')), false);
});

test('solicita despliegue y detecta fallos', async () => {
  const hora = new Date('2026-12-09T14:00:00Z');
  let solicitud;
  assert.equal(await ejecutar(hora, 'token-prueba', async (url, opciones) => { solicitud = { url, opciones }; return { ok: true }; }), true);
  assert.equal(JSON.parse(solicitud.opciones.body).ref, 'main');
  assert.match(solicitud.url, /deploy.yml\/dispatches$/);
  await assert.rejects(ejecutar(hora, 'token-prueba', async () => ({ ok: false, status: 403 })), /403/);
  await assert.rejects(ejecutar(hora, ''), /secreto/);
});
