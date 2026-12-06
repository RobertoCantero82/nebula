const encoder = new TextEncoder();

/** Genera un token de un solo uso con entropía criptográfica. */
export function crearToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
}

/** Solo este resumen se almacena; el token original va en el enlace enviado. */
export async function resumirToken(token) {
  if (!/^[a-f0-9]{64}$/.test(token)) throw new Error('Token no válido.');
  const digest = await crypto.subtle.digest('SHA-256', encoder.encode(token));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
}
