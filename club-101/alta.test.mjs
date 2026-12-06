import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { solicitarAlta } from './alta.mjs';
import { confirmarAlta } from './confirmacion.mjs';
import worker from './worker.mjs';
import { crearEnlaceBaja, darDeBaja } from './baja.mjs';
import { cambiarPreferencias } from './gestionar.mjs';
import { prepararEntrega, enviarLote } from './entregas.mjs';
import { procesarSuscripcion } from './procesar-suscripcion.mjs';
import { registrarEventoBrevo } from './webhook-brevo.mjs';
import { procesarPagina } from './procesar-pagina.mjs';
import { ejecutarProgramacion } from './ejecutar-programacion.mjs';
import { enviarCorreo } from './brevo.mjs';
import { enviarConCuota } from './cuota.mjs';

function baseDePrueba() {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(readFileSync(new URL('./migrations/0001_suscripciones.sql', import.meta.url), 'utf8'));
  sqlite.exec(readFileSync(new URL('./migrations/0002_frecuencia.sql', import.meta.url), 'utf8'));
  sqlite.exec(readFileSync(new URL('./migrations/0003_entregas.sql', import.meta.url), 'utf8'));
  sqlite.exec(readFileSync(new URL('./migrations/0004_programacion.sql', import.meta.url), 'utf8'));
  sqlite.exec(readFileSync(new URL('./migrations/0005_preferencias_fecha.sql', import.meta.url), 'utf8'));
  sqlite.exec(readFileSync(new URL('./migrations/0006_cuota.sql', import.meta.url), 'utf8'));
  return {
    sqlite,
    prepare(sql) {
      return { bind(...args) { return {
        first: async () => sqlite.prepare(sql).get(...args) ?? null,
        all: async () => ({ results: sqlite.prepare(sql).all(...args) }),
        ejecutar: () => ({ meta: { changes: Number(sqlite.prepare(sql).run(...args).changes) } }),
      }; } };
    },
    async batch(sentencias) {
      sqlite.exec('BEGIN');
      try { const resultado = sentencias.map(s => s.ejecutar()); sqlite.exec('COMMIT'); return resultado; }
      catch (error) { sqlite.exec('ROLLBACK'); throw error; }
    },
  };
}

test('alta, confirmación y protección ante enlaces repetidos', async () => {
  const db = baseDePrueba();
  const ahora = new Date('2026-01-01T10:00:00Z');
  const alta = await solicitarAlta({ db, correo: ' Lector@Example.org ', preferencias: ['actualidad:ciencia', 'cosme'], frecuencia: 'semanal', ahora });
  assert.equal(db.sqlite.prepare('SELECT estado FROM suscripciones').get().estado, 'pendiente');
  assert.equal(db.sqlite.prepare('SELECT frecuencia FROM suscripciones').get().frecuencia, 'semanal');
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) AS n FROM preferencias').get().n, 2);
  assert.equal(db.sqlite.prepare('SELECT token_hash FROM enlaces_temporales').get().token_hash === alta.token, false);
  assert.equal(await confirmarAlta({ db, token: alta.token, ahora }), true);
  assert.equal(await confirmarAlta({ db, token: alta.token, ahora }), false);
  const repetida = await solicitarAlta({ db, correo: 'lector@example.org', preferencias: ['trama'], frecuencia: 'diaria', ahora });
  assert.equal(repetida.token, null);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) AS n FROM preferencias').get().n, 2);
});

test('un enlace caducado no activa la suscripción', async () => {
  const db = baseDePrueba();
  const alta = await solicitarAlta({ db, correo: 'lector@example.org', preferencias: ['trama'], frecuencia: 'diaria', ahora: new Date('2026-01-01T10:00:00Z') });
  assert.equal(await confirmarAlta({ db, token: alta.token, ahora: new Date('2026-01-02T10:00:00Z') }), false);
  assert.equal(db.sqlite.prepare('SELECT estado FROM suscripciones').get().estado, 'pendiente');
});

test('formulario, correo simulado y confirmación manual', async () => {
  const db = baseDePrueba();
  const fetchOriginal = globalThis.fetch;
  let mensaje;
  globalThis.fetch = async (url, opciones) => {
    if (url.startsWith('https://challenges.cloudflare.com/')) return Response.json({ success: true, hostname: 'diarionebula.es' });
    if (url.startsWith('https://api.brevo.com/')) { mensaje = JSON.parse(opciones.body); return Response.json({ messageId: 'prueba' }); }
    throw new Error('Solicitud externa inesperada');
  };
  try {
    const form = new URLSearchParams({ correo: 'lector@example.org', consentimiento: 'si', preferencias: 'cosme', frecuencia: 'publicacion', 'cf-turnstile-response': 'prueba' });
    const alta = await worker.fetch(new Request('https://club.example/alta', { method: 'POST', headers: { origin: 'https://diarionebula.es', 'content-type': 'application/x-www-form-urlencoded' }, body: form }), { DB: db, TURNSTILE_SECRET: 'prueba', BREVO_API_KEY: 'prueba', ALTAS_ACTIVAS: 'true' });
    assert.equal(alta.status, 200);
    assert.equal(mensaje.sender.email, 'club@diarionebula.es');
    const enlace = mensaje.textContent.match(/https:\/\/club\.example\/confirmar\?token=[a-f0-9]+/)[0];
    assert.equal((await worker.fetch(new Request(enlace), { DB: db })).status, 200);
    assert.equal(db.sqlite.prepare('SELECT estado FROM suscripciones').get().estado, 'pendiente');
    const token = new URL(enlace).searchParams.get('token');
    const confirmado = await worker.fetch(new Request('https://club.example/confirmar', { method: 'POST', body: new URLSearchParams({ token }) }), { DB: db });
    assert.equal(confirmado.status, 200);
    assert.equal(db.sqlite.prepare('SELECT estado FROM suscripciones').get().estado, 'confirmada');
    const pedirBaja = new URLSearchParams({ correo: 'lector@example.org', 'cf-turnstile-response': 'prueba' });
    const solicitada = await worker.fetch(new Request('https://club.example/solicitar-baja', { method: 'POST', headers: { origin: 'https://diarionebula.es', 'content-type': 'application/x-www-form-urlencoded' }, body: pedirBaja }), { DB: db, TURNSTILE_SECRET: 'prueba', BREVO_API_KEY: 'prueba' });
    assert.equal(solicitada.status, 200);
    const enlacePreferencias = mensaje.textContent.match(/https:\/\/club\.example\/preferencias\?token=[a-f0-9]+/)[0];
    const paginaPreferencias = await worker.fetch(new Request(enlacePreferencias), { DB: db });
    assert.equal(paginaPreferencias.status, 200);
    assert.match(await paginaPreferencias.text(), /name="preferencias" value="cosme" checked/);
    const enlaceBaja = mensaje.textContent.match(/https:\/\/club\.example\/baja\?token=[a-f0-9]+/)[0];
    assert.equal((await worker.fetch(new Request(enlaceBaja), { DB: db })).status, 200);
    assert.equal(db.sqlite.prepare('SELECT estado FROM suscripciones').get().estado, 'confirmada');
    const baja = await worker.fetch(new Request('https://club.example/baja', { method: 'POST', body: new URLSearchParams({ token: new URL(enlaceBaja).searchParams.get('token') }) }), { DB: db });
    assert.equal(baja.status, 200);
    assert.equal(db.sqlite.prepare('SELECT estado FROM suscripciones').get().estado, 'baja');
  } finally { globalThis.fetch = fetchOriginal; }
});

test('baja confirmada y protección frente a reutilización o caducidad', async () => {
  const db = baseDePrueba();
  const ahora = new Date('2026-01-01T10:00:00Z');
  const alta = await solicitarAlta({ db, correo: 'lector@example.org', preferencias: ['cosme'], frecuencia: 'diaria', ahora });
  assert.equal(await confirmarAlta({ db, token: alta.token, ahora }), true);
  const id = db.sqlite.prepare('SELECT id FROM suscripciones').get().id;
  const { token, caduca } = await crearEnlaceBaja({ db, suscripcionId: id, ahora });
  await prepararEntrega({ db, suscripcionId: id, piezas: [{ id: 'cosme/pendiente' }], ahora });
  assert.equal(await darDeBaja({ db, token, ahora: new Date(caduca) }), false);
  assert.equal(db.sqlite.prepare('SELECT estado FROM suscripciones').get().estado, 'confirmada');
  assert.equal(await darDeBaja({ db, token, ahora }), true);
  assert.equal(await darDeBaja({ db, token, ahora }), false);
  assert.equal(db.sqlite.prepare('SELECT estado FROM suscripciones').get().estado, 'baja');
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) AS n FROM entregas').get().n, 0);
  assert.equal(await crearEnlaceBaja({ db, suscripcionId: id, ahora }), null);
});

test('cambio de secciones y frecuencia exige enlace vigente', async () => {
  const db = baseDePrueba();
  const ahora = new Date('2026-01-01T10:00:00Z');
  const alta = await solicitarAlta({ db, correo: 'lector@example.org', preferencias: ['cosme'], frecuencia: 'diaria', ahora });
  await confirmarAlta({ db, token: alta.token, ahora });
  const id = db.sqlite.prepare('SELECT id FROM suscripciones').get().id;
  const { token } = await crearEnlaceBaja({ db, suscripcionId: id, ahora });
  await prepararEntrega({ db, suscripcionId: id, piezas: [{ id: 'cosme/pendiente' }], ahora });
  assert.equal(await cambiarPreferencias({ db, token, preferencias: ['trama', 'historias:ciencia'], frecuencia: 'semanal', ahora }), true);
  assert.equal(db.sqlite.prepare('SELECT frecuencia FROM suscripciones').get().frecuencia, 'semanal');
  assert.deepEqual(db.sqlite.prepare('SELECT opcion FROM preferencias ORDER BY opcion').all().map(row => row.opcion), ['historias:ciencia', 'trama']);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) AS n FROM entregas').get().n, 0);
  assert.equal(await cambiarPreferencias({ db, token, preferencias: ['cosme'], frecuencia: 'diaria', ahora }), false);
});

test('reserva cada pieza una sola vez y solo para suscripciones activas', async () => {
  const db = baseDePrueba();
  const ahora = new Date('2026-01-01T10:00:00Z');
  const alta = await solicitarAlta({ db, correo: 'lector@example.org', preferencias: ['cosme'], frecuencia: 'diaria', ahora });
  const id = db.sqlite.prepare('SELECT id FROM suscripciones').get().id;
  assert.equal(await prepararEntrega({ db, suscripcionId: id, piezas: [{ id: 'cosme/1' }], ahora }), null);
  await confirmarAlta({ db, token: alta.token, ahora });
  assert.deepEqual((await prepararEntrega({ db, suscripcionId: id, piezas: [{ id: 'cosme/1' }, { id: 'cosme/1' }], ahora })).ids, ['cosme/1']);
  assert.equal(await prepararEntrega({ db, suscripcionId: id, piezas: [{ id: 'cosme/1' }], ahora }), null);
});

test('un lote enviado no se repite y una respuesta ambigua queda pendiente de revisión', async () => {
  const db = baseDePrueba();
  const ahora = new Date('2026-01-01T10:00:00Z');
  const alta = await solicitarAlta({ db, correo: 'lector@example.org', preferencias: ['cosme'], frecuencia: 'diaria', ahora });
  await confirmarAlta({ db, token: alta.token, ahora });
  const id = db.sqlite.prepare('SELECT id FROM suscripciones').get().id;
  const pieza = { id: 'cosme/1', seccion: 'cosme', titulo: 'Cosme', url: 'https://diarionebula.es/mas-cosme/' };
  const { lote } = await prepararEntrega({ db, suscripcionId: id, piezas: [pieza], ahora });
  let envios = 0;
  const enviar = async correo => { envios++; assert.match(correo.texto, /https:\/\/club.example\/baja\?token=/); };
  assert.equal(await enviarLote({ db, lote, contenido: [pieza], origenServicio: 'https://club.example', enviar, ahora }), 'enviada');
  assert.equal(await enviarLote({ db, lote, contenido: [pieza], origenServicio: 'https://club.example', enviar, ahora }), 'sin-envio');
  assert.equal(envios, 1);
  const otra = { ...pieza, id: 'cosme/2' };
  const segundo = await prepararEntrega({ db, suscripcionId: id, piezas: [otra], ahora });
  assert.equal(await enviarLote({ db, lote: segundo.lote, contenido: [otra], origenServicio: 'https://club.example', enviar: async () => { throw new Error('timeout'); }, ahora }), 'incierta');
  assert.equal(db.sqlite.prepare('SELECT estado FROM entregas WHERE lote_id = ?').get(segundo.lote).estado, 'incierta');
});

test('el procesamiento diario envía un resumen y no lo repite', async () => {
  const db = baseDePrueba();
  const alta = await solicitarAlta({ db, correo: 'lector@example.org', preferencias: ['cosme'], frecuencia: 'diaria', ahora: new Date('2026-01-01T10:00:00Z') });
  await confirmarAlta({ db, token: alta.token, ahora: new Date('2026-01-01T10:00:00Z') });
  const suscripcion = db.sqlite.prepare('SELECT * FROM suscripciones').get();
  const pieza = { id: 'cosme/2', seccion: 'cosme', titulo: 'Cosme', url: 'https://diarionebula.es/mas-cosme/', publicado: '2026-01-02T10:00:00Z' };
  const datos = { db, suscripcion, contenido: [pieza], preferencias: ['cosme'], yaReservadas: [], origenServicio: 'https://club.example', enviar: async () => {}, ahora: new Date('2026-01-02T18:00:00Z') };
  assert.deepEqual(await procesarSuscripcion(datos), ['enviada']);
  assert.deepEqual(await procesarSuscripcion(datos), []);
});

test('una baja del proveedor detiene envíos y un evento anterior al alta no la modifica', async () => {
  const db = baseDePrueba();
  const ahora = new Date('2026-01-02T10:00:00Z');
  const alta = await solicitarAlta({ db, correo: 'lector@example.org', preferencias: ['cosme'], frecuencia: 'diaria', ahora });
  await confirmarAlta({ db, token: alta.token, ahora });
  const evento = { event: 'unsubscribed', email: 'lector@example.org', ts_event: Math.floor(ahora.getTime() / 1000) - 60 };
  assert.equal(await registrarEventoBrevo({ db, evento, ahora }), false);
  assert.equal(db.sqlite.prepare('SELECT estado FROM suscripciones').get().estado, 'confirmada');
  evento.ts_event = Math.floor(ahora.getTime() / 1000);
  assert.equal(await registrarEventoBrevo({ db, evento, ahora }), true);
  assert.equal(db.sqlite.prepare('SELECT estado FROM suscripciones').get().estado, 'baja');
});

test('el webhook rechaza solicitudes sin la clave y acepta eventos autenticados', async () => {
  const db = baseDePrueba();
  const secreto = 'clave-de-prueba-suficientemente-larga';
  const cuerpo = JSON.stringify({ event: 'unsubscribe', email: 'lector@example.org', ts_event: Math.floor(Date.now() / 1000) });
  const sinClave = await worker.fetch(new Request('https://club.example/eventos-brevo', { method: 'POST', body: cuerpo }), { DB: db, BREVO_WEBHOOK_SECRET: secreto });
  assert.equal(sinClave.status, 401);
  const valido = await worker.fetch(new Request('https://club.example/eventos-brevo', { method: 'POST', headers: { authorization: `bearer ${secreto}` }, body: cuerpo }), { DB: db, BREVO_WEBHOOK_SECRET: secreto });
  assert.equal(valido.status, 204);
});

test('procesa lectores por páginas sin repetir entregas', async () => {
  const db = baseDePrueba();
  const altaFecha = new Date('2026-01-01T10:00:00Z');
  for (const correo of ['a@example.org', 'b@example.org', 'c@example.org']) {
    const alta = await solicitarAlta({ db, correo, preferencias: ['cosme'], frecuencia: 'diaria', ahora: altaFecha });
    await confirmarAlta({ db, token: alta.token, ahora: altaFecha });
  }
  const contenido = [{ id: 'cosme/2', seccion: 'cosme', titulo: 'Cosme', url: 'https://diarionebula.es/mas-cosme/', publicado: '2026-01-02T10:00:00Z' }];
  const enviados = [];
  const opciones = { db, contenido, origenServicio: 'https://club.example', enviar: async correo => enviados.push(correo.destinatario), ahora: new Date('2026-01-02T18:00:00Z'), frecuencia: 'diaria', limite: 2 };
  const primera = await procesarPagina(opciones);
  assert.ok(primera.siguiente);
  const segunda = await procesarPagina({ ...opciones, cursor: primera.siguiente });
  assert.equal(segunda.siguiente, null);
  assert.equal(enviados.length, 3);
  await procesarPagina(opciones);
  assert.equal(enviados.length, 3);
});

test('recupera un lote preparado tras una interrupción', async () => {
  const db = baseDePrueba();
  const altaFecha = new Date('2026-01-01T10:00:00Z');
  const alta = await solicitarAlta({ db, correo: 'lector@example.org', preferencias: ['cosme'], frecuencia: 'diaria', ahora: altaFecha });
  await confirmarAlta({ db, token: alta.token, ahora: altaFecha });
  const id = db.sqlite.prepare('SELECT id FROM suscripciones').get().id;
  const pieza = { id: 'cosme/2', seccion: 'cosme', titulo: 'Cosme', url: 'https://diarionebula.es/mas-cosme/', publicado: '2026-01-02T10:00:00Z' };
  const reserva = await prepararEntrega({ db, suscripcionId: id, piezas: [pieza], ahora: altaFecha });
  let enviados = 0;
  const pagina = await procesarPagina({ db, contenido: [pieza], origenServicio: 'https://club.example', enviar: async () => enviados++, ahora: new Date('2026-01-02T18:00:00Z'), frecuencia: 'diaria' });
  assert.equal(enviados, 1);
  assert.deepEqual(pagina.resultados[0].estados, ['enviada']);
  assert.equal(db.sqlite.prepare('SELECT estado FROM entregas WHERE lote_id = ?').get(reserva.lote).estado, 'enviada');
});

test('encola la ventana diaria y la procesa sin repetir correos', async () => {
  const db = baseDePrueba();
  const altaFecha = new Date('2026-01-01T10:00:00Z');
  const alta = await solicitarAlta({ db, correo: 'lector@example.org', preferencias: ['cosme'], frecuencia: 'diaria', ahora: altaFecha });
  await confirmarAlta({ db, token: alta.token, ahora: altaFecha });
  const contenido = [{ id: 'cosme/2', seccion: 'cosme', titulo: 'Cosme', url: 'https://diarionebula.es/mas-cosme/', publicado: '2026-01-02T10:00:00Z' }];
  let enviados = 0;
  const opciones = { db, contenido, origenServicio: 'https://club.example', enviar: async () => enviados++, ahora: new Date('2026-01-02T18:00:00Z') };
  await ejecutarProgramacion(opciones);
  await ejecutarProgramacion(opciones);
  assert.equal(enviados, 1);
  assert.equal(db.sqlite.prepare("SELECT estado FROM ejecuciones WHERE clave = 'diaria:2026-01-02'").get().estado, 'completa');
});

test('el envío al proveedor utiliza clave de idempotencia sin mostrar la API key', async () => {
  let cuerpo;
  const fetchImpl = async (_url, opciones) => { cuerpo = JSON.parse(opciones.body); return Response.json({ messageId: 'prueba' }); };
  await enviarCorreo({ apiKey: 'clave-ficticia', destinatario: 'lector@example.org', asunto: 'Prueba', texto: 'Hola', idempotencia: 'lote-123', fetchImpl });
  assert.equal(cuerpo.headers.IdempotencyKey, 'lote-123');
  assert.equal(JSON.stringify(cuerpo).includes('clave-ficticia'), false);
});

test('el programador no consulta ni envía nada mientras está desactivado', async () => {
  const fetchOriginal = globalThis.fetch;
  globalThis.fetch = async () => { throw new Error('No debe haber solicitudes externas'); };
  try { await worker.scheduled({ scheduledTime: Date.now() }, { ENVIOS_ACTIVOS: 'false' }); }
  finally { globalThis.fetch = fetchOriginal; }
});

test('reserva margen de cuota para correos de gestión', async () => {
  const db = baseDePrueba();
  const ahora = new Date('2026-01-02T10:00:00Z');
  const insertar = db.sqlite.prepare('INSERT INTO cuota_envios VALUES (?, ?, ?)');
  for (let i = 0; i < 200; i++) insertar.run(`id-${i}`, '2026-01-02T09:00:00.000Z', 'novedades');
  let enviados = 0;
  const enviar = async () => { enviados++; };
  await assert.rejects(enviarConCuota({ db, clase: 'novedades', ahora, enviar }), error => error.code === 'CUOTA');
  await enviarConCuota({ db, clase: 'gestion', ahora, enviar });
  assert.equal(enviados, 1);
});

test('si se alcanza la cuota, la entrega se aplaza sin marcarse como enviada', async () => {
  const db = baseDePrueba();
  const ahora = new Date('2026-01-02T18:00:00Z');
  const alta = await solicitarAlta({ db, correo: 'lector@example.org', preferencias: ['cosme'], frecuencia: 'diaria', ahora: new Date('2026-01-01T10:00:00Z') });
  await confirmarAlta({ db, token: alta.token, ahora: new Date('2026-01-01T10:00:00Z') });
  const id = db.sqlite.prepare('SELECT id FROM suscripciones').get().id;
  const pieza = { id: 'cosme/2', seccion: 'cosme', titulo: 'Cosme', url: 'https://diarionebula.es/mas-cosme/' };
  const { lote } = await prepararEntrega({ db, suscripcionId: id, piezas: [pieza], ahora });
  const enviar = async () => { const error = new Error('Límite'); error.code = 'CUOTA'; throw error; };
  assert.equal(await enviarLote({ db, lote, contenido: [pieza], origenServicio: 'https://club.example', enviar, ahora }), 'aplazada');
  assert.equal(db.sqlite.prepare('SELECT estado FROM entregas WHERE lote_id = ?').get(lote).estado, 'preparada');
});

test('un lote cuyo contenido ya no existe queda para revisión sin enviar', async () => {
  const db = baseDePrueba();
  const ahora = new Date('2026-01-02T18:00:00Z');
  const alta = await solicitarAlta({ db, correo: 'lector@example.org', preferencias: ['cosme'], frecuencia: 'diaria', ahora });
  await confirmarAlta({ db, token: alta.token, ahora });
  const id = db.sqlite.prepare('SELECT id FROM suscripciones').get().id;
  const { lote } = await prepararEntrega({ db, suscripcionId: id, piezas: [{ id: 'cosme/eliminada' }], ahora });
  assert.equal(await enviarLote({ db, lote, contenido: [], origenServicio: 'https://club.example', enviar: async () => { throw new Error('No debe enviar'); }, ahora }), 'incierta');
  assert.equal(db.sqlite.prepare('SELECT estado FROM entregas WHERE lote_id = ?').get(lote).estado, 'incierta');
});


test('la tarea programada selecciona nuevas publicaciones elegidas y no las duplica', async () => {
  const db = baseDePrueba();
  const alta = await solicitarAlta({ db, correo: 'lector@example.org', preferencias: ['actualidad:ciencia'], frecuencia: 'publicacion', ahora: new Date('2026-01-02T09:00:00Z') });
  await confirmarAlta({ db, token: alta.token, ahora: new Date('2026-01-02T09:00:00Z') });
  const contenido = [
    { id: 'actualidad/elegida', seccion: 'actualidad', categoria: 'ciencia', titulo: 'Noticia elegida', url: 'https://diarionebula.es/actualidad/elegida/', publicado: '2026-01-02T10:00:00Z' },
    { id: 'actualidad/otra', seccion: 'actualidad', categoria: 'extra', titulo: 'Otra noticia', url: 'https://diarionebula.es/actualidad/otra/', publicado: '2026-01-02T10:00:00Z' },
    { id: 'actualidad/antigua', seccion: 'actualidad', categoria: 'ciencia', titulo: 'Anterior al alta', url: 'https://diarionebula.es/actualidad/antigua/', publicado: '2026-01-02T08:00:00Z' },
  ];
  const fetchOriginal = globalThis.fetch;
  const enviados = [];
  globalThis.fetch = async (url, opciones) => {
    if (url === 'https://diarionebula.es/club-101/contenido.json') return Response.json({ contenido });
    if (url === 'https://api.brevo.com/v3/smtp/email') { enviados.push(JSON.parse(opciones.body)); return Response.json({ messageId: 'prueba' }); }
    throw new Error('Solicitud externa inesperada');
  };
  try {
    const env = { DB: db, ENVIOS_ACTIVOS: 'true', ORIGEN_SERVICIO: 'https://club.example', BREVO_API_KEY: 'prueba' };
    for (let minuto = 0; minuto < 5; minuto++) await worker.scheduled({ scheduledTime: Date.parse('2026-01-02T11:00:00Z') + minuto * 300000 }, env);
    assert.equal(enviados.length, 1);
    assert.match(enviados[0].htmlContent, /Noticia elegida/);
    assert.doesNotMatch(enviados[0].htmlContent, /Otra noticia|Anterior al alta/);
    assert.equal(db.sqlite.prepare("SELECT COUNT(*) AS n FROM entregas WHERE estado = 'enviada'").get().n, 1);
  } finally { globalThis.fetch = fetchOriginal; }
});
