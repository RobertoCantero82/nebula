const formatoMadrid = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Madrid', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

export function debePublicar(instante) {
  const partes = Object.fromEntries(formatoMadrid.formatToParts(instante).map(({ type, value }) => [type, value]));
  return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(partes.weekday)
    && partes.hour === '15' && ['00', '10', '20', '30'].includes(partes.minute);
}

export async function ejecutar(instante, token, enviar = fetch) {
  if (!debePublicar(instante)) return false;
  if (!token) throw new Error('Falta el secreto de GitHub.');
  const respuesta = await enviar('https://api.github.com/repos/RobertoCantero82/nebula/actions/workflows/deploy.yml/dispatches', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'User-Agent': 'nebula-publicacion-automatica', 'X-GitHub-Api-Version': '2022-11-28', 'Content-Type': 'application/json' },
    body: JSON.stringify({ ref: 'main' }),
  });
  if (!respuesta.ok) throw new Error(`GitHub rechazó el despliegue: HTTP ${respuesta.status}.`);
  console.info('Despliegue de publicación solicitado.');
  return true;
}

export default {
  async scheduled(controller, env) {

        await ejecutar(new Date(controller.scheduledTime), env.GITHUB_TOKEN);
  },
};




