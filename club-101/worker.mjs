import { solicitarAlta } from './alta.mjs';
import { confirmarAlta } from './confirmacion.mjs';
import { crearEnlaceBaja, darDeBaja } from './baja.mjs';
import { cambiarPreferencias } from './gestionar.mjs';
import { resumirToken } from './tokens.mjs';
import { registrarEventoBrevo } from './webhook-brevo.mjs';
import { ejecutarProgramacion } from './ejecutar-programacion.mjs';
import { enviarConCuota } from './cuota.mjs';

const origenWeb = 'https://diarionebula.es';
const respuesta = (mensaje, status = 200) => new Response(mensaje, {
  status,
  headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' },
});

async function verificarTurnstile(token, secret) {
  if (typeof token !== 'string' || !token || !secret) return false;
  const body = new URLSearchParams({ secret, response: token });
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  if (!r.ok) return false;
  const resultado = await r.json();
  return resultado.success === true && resultado.hostname === 'diarionebula.es';
}

async function secretoCoincide(recibido, esperado) {
  if (!recibido || !esperado || esperado.length < 32) return false;
  const encoder = new TextEncoder();
  const [a, b] = await Promise.all([recibido, esperado].map(valor => crypto.subtle.digest('SHA-256', encoder.encode(valor))));
  const primero = new Uint8Array(a), segundo = new Uint8Array(b);
  let diferencia = 0;
  for (let i = 0; i < primero.length; i++) diferencia |= primero[i] ^ segundo[i];
  return diferencia === 0;
}

export default {
  async scheduled(controller, env) {
    // La programación solo se habilitará después de las pruebas con las cuentas reales.
    if (env.ENVIOS_ACTIVOS !== 'true') return;
    const r = await fetch('https://diarionebula.es/club-101/contenido.json');
    if (!r.ok) throw new Error('No se puede consultar el contenido publicado.');
    const datos = await r.json();
    if (!Array.isArray(datos.contenido)) throw new Error('Índice de contenidos no válido.');
    await ejecutarProgramacion({
      db: env.DB,
      contenido: datos.contenido,
      origenServicio: env.ORIGEN_SERVICIO,
      enviar: correo => enviarConCuota({ ...correo, db: env.DB, clase: 'novedades', apiKey: env.BREVO_API_KEY }),
      ahora: new Date(controller.scheduledTime),
    });
  },
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/eventos-brevo' && request.method === 'POST') {
      const credencial = /^Bearer\s+(.+)$/i.exec(request.headers.get('authorization') || '')?.[1];
      const autorizado = await secretoCoincide(credencial, env.BREVO_WEBHOOK_SECRET);
      if (!env.BREVO_WEBHOOK_SECRET || !autorizado) {
        console.warn('Webhook de Brevo: autenticación rechazada.');
        return respuesta('No autorizado.', 401);
      }
      try {
        const evento = await request.json();
        await registrarEventoBrevo({ db: env.DB, evento });
        console.info('Webhook de Brevo: evento recibido.');
        return new Response(null, { status: 204 });
      } catch { return respuesta('No se pudo procesar el evento.', 400); }
    }
    if (url.pathname === '/preferencias' && request.method === 'GET') {
      const token = url.searchParams.get('token') || '';
      if (!/^[a-f0-9]{64}$/.test(token)) return respuesta('Enlace no válido.', 400);
      const hash = await resumirToken(token);
      const suscripcion = await env.DB.prepare(`SELECT s.id, s.frecuencia FROM suscripciones s JOIN enlaces_temporales e ON e.suscripcion_id = s.id
        WHERE e.token_hash = ? AND e.finalidad = 'gestionar' AND e.usado_en IS NULL AND e.caduca_en > ? AND s.estado = 'confirmada'`).bind(hash, new Date().toISOString()).first();
      if (!suscripcion) return respuesta('El enlace no es válido, ha caducado o ya se ha utilizado.', 400);
      const guardadas = await env.DB.prepare('SELECT opcion FROM preferencias WHERE suscripcion_id = ?').bind(suscripcion.id).all();
      const elegidas = new Set(guardadas.results.map(fila => fila.opcion));
      const opciones = [ ['actualidad:tecnologia', 'Actualidad: Tecnología'], ['actualidad:ciencia', 'Actualidad: Ciencia'], ['actualidad:extra', 'Actualidad: Extra'], ['actualidad:hazlo-facil', 'Actualidad: Hazlo fácil'], ['historias:tecnologia', 'Historias con datos: Tecnología'], ['historias:ciencia', 'Historias con datos: Ciencia'], ['historias:extra', 'Historias con datos: Extra'], ['cosme', 'Cosme'], ['trama', 'Trama'] ];
      const casillas = opciones.map(([valor, nombre]) => `<label><input type="checkbox" name="preferencias" value="${valor}"${elegidas.has(valor) ? ' checked' : ''}> ${nombre}</label><br>`).join('');
      const frecuencias = [ ['publicacion', 'Cada publicación'], ['diaria', 'Diario'], ['semanal', 'Semanal'] ].map(([valor, nombre]) => `<label><input type="radio" name="frecuencia" value="${valor}"${suscripcion.frecuencia === valor ? ' checked' : ''} required> ${nombre}</label><br>`).join('');
      return new Response(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Preferencias de Club 101</title><body><main><h1>Tus preferencias</h1><form method="post"><input type="hidden" name="token" value="${token}"><fieldset><legend>Elige al menos una sección</legend>${casillas}</fieldset><fieldset><legend>Frecuencia</legend>${frecuencias}</fieldset><button type="submit">Guardar preferencias</button></form></main></body></html>`, {
        headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'referrer-policy': 'no-referrer', 'content-security-policy': "default-src 'none'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'", 'x-content-type-options': 'nosniff' },
      });
    }
    if (url.pathname === '/preferencias' && request.method === 'POST') {
      const form = await request.formData();
      try {
        const ok = await cambiarPreferencias({ db: env.DB, token: form.get('token'), preferencias: form.getAll('preferencias'), frecuencia: form.get('frecuencia') });
        return respuesta(ok ? 'Tus preferencias se han guardado.' : 'El enlace no es válido, ha caducado o ya se ha utilizado.', ok ? 200 : 400);
      } catch { return respuesta('Elige al menos una sección y una frecuencia válida; vuelve atrás para corregirlo.', 400); }
    }
    if (url.pathname === '/baja' && request.method === 'GET') {
      const token = url.searchParams.get('token') || '';
      if (!/^[a-f0-9]{64}$/.test(token)) return respuesta('Enlace no válido.', 400);
      return new Response(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Baja de Club 101</title><body><main><h1>Club 101</h1><p>Pulsa el botón para dejar de recibir correos.</p><form method="post"><input type="hidden" name="token" value="${token}"><button type="submit">Dar de baja mi suscripción</button></form></main></body></html>`, {
        headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'referrer-policy': 'no-referrer', 'content-security-policy': "default-src 'none'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'", 'x-content-type-options': 'nosniff' },
      });
    }
    if (url.pathname === '/baja' && request.method === 'POST') {
      const form = await request.formData();
      const ok = await darDeBaja({ db: env.DB, token: form.get('token') });
      return respuesta(ok ? 'Has dejado de recibir los correos de Club 101.' : 'El enlace no es válido, ha caducado o ya se ha utilizado.', ok ? 200 : 400);
    }
    if (url.pathname === '/confirmar' && request.method === 'GET') {
      // Un GET no activa el alta: los programas que examinan enlaces pueden abrirlo automáticamente.
      const token = url.searchParams.get('token') || '';
      if (!/^[a-f0-9]{64}$/.test(token)) return respuesta('Enlace no válido.', 400);
      return new Response(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Confirmar suscripción</title><body><main><h1>Club 101</h1><p>Pulsa el botón para confirmar tu suscripción.</p><form method="post"><input type="hidden" name="token" value="${token}"><button type="submit">Confirmar suscripción</button></form></main></body></html>`, {
        headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'referrer-policy': 'no-referrer', 'content-security-policy': "default-src 'none'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'", 'x-content-type-options': 'nosniff' },
      });
    }
    if (url.pathname === '/confirmar' && request.method === 'POST') {
      const form = await request.formData();
      const ok = await confirmarAlta({ db: env.DB, token: form.get('token') });
      return respuesta(ok ? 'Tu suscripción a Club 101 está confirmada.' : 'El enlace no es válido, ha caducado o ya se ha utilizado.', ok ? 200 : 400);
    }
    if (!['/alta', '/solicitar-baja'].includes(url.pathname) || request.method !== 'POST') return respuesta('No encontrado.', 404);
    const headers = { 'access-control-allow-origin': origenWeb, vary: 'Origin' };
    const contestar = (mensaje, status = 200) => new Response(mensaje, { status, headers: { ...headers, 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
    if (url.pathname === '/alta' && env.ALTAS_ACTIVAS !== 'true') return contestar('Las suscripciones todavía no están disponibles.', 503);
    if (request.headers.get('origin') !== origenWeb) return contestar('Origen no permitido.', 403);
    if (!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')) return contestar('Solicitud no válida.', 400);
    try {
      const form = await request.formData();
      if (!await verificarTurnstile(form.get('cf-turnstile-response'), env.TURNSTILE_SECRET)) return contestar('No se ha podido validar la solicitud.', 400);
      if (url.pathname === '/solicitar-baja') {
        const correo = form.get('correo');
        if (typeof correo !== 'string' || correo.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) return contestar('Introduce un correo válido.', 400);
        const direccion = correo.trim().toLowerCase();
        const suscripcion = await env.DB.prepare("SELECT id FROM suscripciones WHERE correo = ? AND estado = 'confirmada'").bind(direccion).first();
        if (suscripcion) {
          const enlaceBaja = await crearEnlaceBaja({ db: env.DB, suscripcionId: suscripcion.id });
          if (enlaceBaja) await enviarConCuota({ db: env.DB, clase: 'gestion', apiKey: env.BREVO_API_KEY, destinatario: direccion, asunto: 'Gestiona tu suscripción a Club 101', texto: `Para cambiar tus preferencias:\n\n${url.origin}/preferencias?token=${enlaceBaja.token}\n\nPara darte de baja:\n\n${url.origin}/baja?token=${enlaceBaja.token}\n\nCada enlace solo puede usarse una vez. Si no lo has solicitado, ignora este mensaje.` });
        }
        return contestar('Si existe una suscripción activa, recibirás un enlace de baja.');
      }
      if (form.get('consentimiento') !== 'si') return contestar('Debes aceptar la suscripción.', 400);
      const alta = await solicitarAlta({ db: env.DB, correo: form.get('correo'), preferencias: form.getAll('preferencias'), frecuencia: form.get('frecuencia') });
      if (alta.token) {
        const enlace = `${url.origin}/confirmar?token=${alta.token}`;
        await enviarConCuota({ db: env.DB, clase: 'gestion', apiKey: env.BREVO_API_KEY, destinatario: alta.correo, asunto: 'Confirma tu suscripción a Club 101', texto: `Para confirmar tu suscripción a Club 101, abre este enlace:\n\n${enlace}\n\nEl enlace caduca en 24 horas. Si no has solicitado el alta, ignora este mensaje.` });
      }
      return contestar('Si la dirección puede suscribirse, recibirás un correo de confirmación.');
    } catch (error) {
      if (error instanceof Error && /correo válido|sección|selección|frecuencia/.test(error.message)) return contestar('Revisa el correo, las secciones y la frecuencia elegidas.', 400);
      return contestar('No hemos podido completar la solicitud. Inténtalo más tarde.', 500);
    }
  },
};
