const endpoint = 'https://api.brevo.com/v3/smtp/email';

/** Envía un correo transaccional mediante Brevo; la clave solo llega desde el entorno. */
export async function enviarCorreo({ apiKey, destinatario, asunto, texto, html, idempotencia, fetchImpl = fetch }) {
  if (!apiKey || !destinatario || !asunto || !texto) {
    throw new Error('Faltan datos para enviar el correo.');
  }

  const respuesta = await fetchImpl(endpoint, {
    method: 'POST',
    headers: { 'api-key': apiKey, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      sender: { name: 'Club 101 | Nebula', email: 'club@diarionebula.es' },
      to: [{ email: destinatario }],
      subject: asunto,
      textContent: texto,
      ...(html ? { htmlContent: html } : {}),
      ...(idempotencia ? { headers: { IdempotencyKey: idempotencia } } : {}),
    }),
  });

  if (!respuesta.ok) throw new Error(`Brevo rechazó el envío (${respuesta.status}).`);
  return respuesta.json();
}
