const nombres = {
  actualidad: 'Actualidad', historias: 'Historias con datos', cosme: 'Cosme', trama: 'Trama',
};

/** Genera una versión de texto legible para el correo, sin datos personales. */
export function crearResumen(piezas, enlaceBaja) {
  if (!Array.isArray(piezas) || piezas.length === 0) throw new Error('No hay novedades para enviar.');
  const salida = ['Hola,', '', 'Estas son las novedades de Nebula que has elegido:', ''];
  for (const pieza of piezas) {
    let url;
    try { url = new URL(pieza.url); } catch { throw new Error('Enlace de contenido no válido.'); }
    if (url.protocol !== 'https:' || url.hostname !== 'diarionebula.es') throw new Error('Enlace de contenido no válido.');
    if (!nombres[pieza.seccion] || typeof pieza.titulo !== 'string' || /[\r\n]/.test(pieza.titulo)) throw new Error('Contenido no válido.');
    salida.push(`${nombres[pieza.seccion]}: ${pieza.titulo}`, url.href, '');
  }
  if (typeof enlaceBaja !== 'string' || !enlaceBaja.startsWith('https://')) throw new Error('Falta el enlace de baja.');
  salida.push('Si quieres dejar de recibir estos correos:', enlaceBaja, '', 'Si el enlace ha caducado, solicita otro en https://diarionebula.es/club-101/gestionar/', '', 'Nebula');
  return salida.join('\n');
}

const escapar = valor => String(valor).replace(/[&<>"']/g, caracter => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[caracter]);

/** Versión visual del boletín para clientes de correo, con estilos en línea. */
export function crearResumenHtml(piezas, enlaceBaja) {
  crearResumen(piezas, enlaceBaja); // Comparte la validación de enlaces y contenido con el texto alternativo.
  const tarjetas = piezas.map((pieza, indice) => {
    const descripcion = typeof pieza.descripcion === 'string' && pieza.descripcion.trim()
      ? `<p style="margin:0 0 18px;font:16px/1.6 Georgia,serif;color:#5d5a50;">${escapar(pieza.descripcion)}</p>` : '';
    return `<tr><td style="padding:25px 0;${indice ? 'border-top:1px solid #d9d5c8;' : ''}"><p style="margin:0 0 10px;font:700 11px/1.4 Arial,sans-serif;letter-spacing:1.6px;text-transform:uppercase;color:#d85a30;">${escapar(nombres[pieza.seccion])}</p><h2 style="margin:0 0 12px;font:700 25px/1.22 Georgia,serif;color:#1b1836;">${escapar(pieza.titulo)}</h2>${descripcion}<a href="${escapar(new URL(pieza.url).href)}" style="font:700 13px/1.5 Arial,sans-serif;color:#b74523;text-decoration:underline;">Leer en Nebula →</a></td></tr>`;
  }).join('');
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Novedades de Club 101</title></head><body style="margin:0;padding:0;background:#e8e4dc;color:#1b1836;"><div style="display:none;max-height:0;overflow:hidden;">Cosme te da la bienvenida a tus novedades de Nebula.</div><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#e8e4dc;"><tr><td align="center" style="padding:24px 12px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background:#f7f5f0;"><tr><td align="center" style="padding:26px 28px 20px;background:#1b1836;color:#f7f5f0;"><p style="margin:0;font:900 20px/1.2 'Cooper Black',Georgia,serif;letter-spacing:1px;color:#e9e3f7;">NEBULA &nbsp; | &nbsp; CLUB 101</p></td></tr><tr><td style="background:#1b1836;"><img src="https://diarionebula.es/imagenes/cosme-bienvenida-email.png" alt="Cosme te saluda desde el universo de Nebula" width="600" style="display:block;width:100%;max-width:600px;height:auto;border:0;"></td></tr><tr><td align="center" style="padding:30px 30px 38px;background:#1b1836;color:#f7f5f0;"><h1 style="margin:0;font:700 38px/1.08 Georgia,serif;">Hola, curioso/a</h1><p style="max-width:390px;margin:17px auto 0;font:17px/1.55 Georgia,serif;color:#e3def3;">Te traigo el contenido de Nebula que has elegido.</p></td></tr><tr><td style="padding:32px 32px 12px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">${tarjetas}</table></td></tr><tr><td align="center" style="padding:30px 32px;background:#e6e1f1;font:15px/1.6 Georgia,serif;color:#1b1836;"><p style="margin:0;">Gracias por compartir tu curiosidad con nosotros.</p><p style="margin:12px 0 0;font:italic 29px/1.2 'Brush Script MT','Segoe Script',cursive;color:#1b1836;">Cosme</p></td></tr><tr><td style="padding:25px 32px;background:#1b1836;font:12px/1.7 Arial,sans-serif;color:#d0ccdb;"><p style="margin:0 0 8px;"><strong style="color:#ffffff;">NEBULA</strong> &nbsp;|&nbsp; Historias contadas con datos</p><p style="margin:0;">Recibes este correo porque te apuntaste a Club 101. <a href="${escapar(enlaceBaja)}" style="color:#ffffff;text-decoration:underline;">Darme de baja</a>. Si el enlace ha caducado, <a href="https://diarionebula.es/club-101/gestionar/" style="color:#ffffff;text-decoration:underline;">solicita otro aquí</a>.</p></td></tr></table></td></tr></table></body></html>`;
}
