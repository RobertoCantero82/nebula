const clave = 'nebula-analitica-v1';
const plazo = 60 * 60 * 24 * 180;
const denegado = {
  analytics_storage: 'denied', ad_storage: 'denied',
  ad_user_data: 'denied', ad_personalization: 'denied',
};
let preferenciaTemporal;
let idActivo;
let ultimaPagina;

function preferencia() {
  try {
    const dato = JSON.parse(localStorage.getItem(clave) ?? 'null');
    if (dato?.hasta > Date.now() && ['si', 'no'].includes(dato.valor)) return dato.valor;
  } catch { /* Algunos navegadores bloquean el almacenamiento. */ }
  return preferenciaTemporal;
}

function paginaEditorial(ruta) {
  return ruta === '/' || /^\/(?:articulos|actualidad|temas|trama|mas-cosme)(?:\/|$)/.test(ruta);
}

function destino() {
  const entrada = new URL(location.href);
  const salida = new URL(entrada.pathname, entrada.origin);
  for (const nombre of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_id', 'utm_term']) {
    const valor = entrada.searchParams.get(nombre);
    if (valor && /^[a-z0-9_-]{1,80}$/i.test(valor)) salida.searchParams.set(nombre, valor);
  }
  return salida.href;
}

function referente() {
  if (ultimaPagina) return new URL(ultimaPagina).origin + new URL(ultimaPagina).pathname;
  try {
    const url = new URL(document.referrer);
    return /^https?:$/.test(url.protocol) ? url.origin + '/' : '';
  } catch { return ''; }
}

function detener(id) {
  if (id) window['ga-disable-' + id] = true;
}

function borrarCookies() {
  const dominios = ['', '; domain=' + location.hostname, '; domain=.' + location.hostname];
  for (const par of document.cookie.split(';')) {
    const nombre = par.split('=')[0].trim();
    if (!/^_ga(?:_[A-Z0-9]+)?$/.test(nombre)) continue;
    for (const dominio of dominios) document.cookie = nombre + '=; Max-Age=0; Path=/' + dominio;
  }
}

function medir(id) {
  const pagina = destino();
  window['ga-disable-' + id] = false;
  if (!idActivo) {
    idActivo = id;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', denegado);
    window.gtag('consent', 'update', { ...denegado, analytics_storage: 'granted' });
    window.gtag('js', new Date());
    window.gtag('config', id, {
      send_page_view: false, page_location: pagina, page_referrer: referente(),
      allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_domain: 'none', cookie_expires: plazo, cookie_update: false,
    });
    const etiqueta = document.createElement('script');
    etiqueta.async = true;
    etiqueta.referrerPolicy = 'no-referrer';
    etiqueta.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.body.append(etiqueta);
  }
  if (pagina === ultimaPagina) return;
  window.gtag('event', 'page_view', {
    send_to: id, page_location: pagina, page_referrer: referente(), page_title: document.title,
  });
  ultimaPagina = pagina;
}

function sincronizar() {
  const aviso = document.querySelector('[data-nebula-analytics]');
  if (!aviso) { detener(idActivo); return; }
  const id = aviso.dataset.nebulaAnalytics;
  const eleccion = preferencia();
  const editorial = paginaEditorial(location.pathname);
  aviso.hidden = !editorial || Boolean(eleccion);
  if (editorial && eleccion === 'si') medir(id);
  else {
    detener(idActivo);
    ultimaPagina = undefined;
  }
}

document.addEventListener('astro:before-swap', (evento) => {
  const siguiente = evento.newDocument?.querySelector('[data-nebula-analytics]');
  if (!siguiente || !paginaEditorial(evento.to?.pathname || '/no-medir')) detener(idActivo);
});
document.addEventListener('astro:page-load', sincronizar);
sincronizar();

document.addEventListener('click', (evento) => {
  if (!(evento.target instanceof Element)) return;
  const aviso = document.querySelector('[data-nebula-analytics]');
  if (!aviso) return;
  if (evento.target.closest('[data-nebula-analytics-open]')) {
    aviso.hidden = false;
    aviso.querySelector('button')?.focus();
    return;
  }
  const boton = evento.target.closest('[data-nebula-choice]');
  if (!boton || !aviso.contains(boton)) return;
  const valor = boton.dataset.nebulaChoice;
  if (!['si', 'no'].includes(valor)) return;
  const teniaEtiqueta = Boolean(idActivo);
  preferenciaTemporal = valor;
  let guardada = false;
  try {
    localStorage.setItem(clave, JSON.stringify({ valor, hasta: Date.now() + plazo * 1000 }));
    guardada = true;
  } catch { /* Se respeta la decisión durante la página actual. */ }
  if (valor === 'no') {
    detener(idActivo);
    borrarCookies();
    if (teniaEtiqueta && guardada) { location.reload(); return; }
  }
  sincronizar();
});

window.addEventListener('storage', (evento) => {
  if (evento.key !== clave && evento.key !== null) return;
  preferenciaTemporal = undefined;
  if (preferencia() !== 'si') {
    detener(idActivo);
    borrarCookies();
    if (idActivo) { location.reload(); return; }
  }
  sincronizar();
});
