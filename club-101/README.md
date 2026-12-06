# Club 101: estado y pruebas

El formulario y los envíos automáticos están activos en producción. El Worker requiere D1, Turnstile y Brevo. Nunca se deben guardar claves privadas en este repositorio.

## Pruebas locales

```bash
node --test club-101/*.test.mjs
npx wrangler deploy --dry-run --config club-101/wrangler.jsonc --outdir club-101/.dry-run
```

Las pruebas usan SQLite en memoria y simulan Brevo y Turnstile: no crean suscriptores ni envían correos reales.

## Base de datos

Las migraciones se aplican en orden. La base remota `club-101` tiene aplicadas las migraciones 0001 a 0006, incluidas las tablas de entregas, programación y cuota. No ejecutar dos veces una migración `ALTER TABLE` ya aplicada. Verificar la estructura real antes de desplegar.

## Operación

- Configurar como secretos del Worker `BREVO_API_KEY`, `TURNSTILE_SECRET` y `BREVO_WEBHOOK_SECRET`; no incluir sus valores en código, variables públicas o capturas.
- Configurar y probar el webhook autenticado de Brevo para bajas, quejas y rechazos definitivos.
- Los boletines de marketing se envían por la API de Brevo con consentimiento expreso, confirmación y enlace de baja. Brevo contempla correo de marketing mediante su API y su plataforma transaccional; las estadísticas aparecen en el área transaccional. Ver [diferencias entre tipos de correo](https://help.brevo.com/hc/en-us/articles/360021196220-What-are-the-differences-between-marketing-transactional-and-automation-emails) y [cola de envíos](https://help.brevo.com/hc/en-us/articles/360021917460-Why-are-emails-added-to-a-queue).
- Comprobar en un entorno de prueba el alta, confirmación, preferencias, baja y supresiones con correos reales propios.
- Comprobar la cola, límites y reintentos, incluyendo qué hacer con lotes de estado `incierta` o `enviando`. Nunca reenviarlos automáticamente sin investigar si Brevo aceptó el mensaje.
- Revisar la política de privacidad y los acuerdos con los proveedores para el tratamiento de datos.
- `ENVIOS_ACTIVOS` controla el programador. El formulario público se controla por separado con `PUBLIC_CLUB_101_ACTIVO` y `PUBLIC_CLUB_101_API` en la compilación del sitio.

Los resúmenes están previstos para las 19:00 de Madrid y los domingos a las 09:00; cada publicación requiere procesar el índice después de que la web se haya reconstruido. El control local reserva un margen en una ventana móvil de 24 horas, pero no conoce otros correos enviados desde la cuenta Brevo; sus límites reales y el uso de otros servicios deben vigilarse antes de ponerlo en marcha.

## Comprobación real del 6 de diciembre de 2026

Se probó el formulario publicado con una cuenta propia: llegó el correo de confirmación y se confirmó el alta. Se preparó una entrega de una noticia existente para esa cuenta; el programador la procesó y el boletín llegó a Gmail. Se comprobó el enlace de baja y la cuenta de prueba quedó dada de baja. La programación diaria y semanal se procesó; la cola no tenía entregas inciertas ni pendientes al terminar la revisión. El envío de prueba verificó el procesamiento de una entrega preparada, no la selección automática de contenido recién publicado.

La prueba integrada de la tarea programada simula publicaciones posteriores al alta y comprueba la selección por preferencias, el envío y la ausencia de duplicados. La prueba real descrita arriba utilizó una entrega preparada para la cuenta propia; no publicó contenido ficticio.
