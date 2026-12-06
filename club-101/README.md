# Club 101: estado y pruebas

El formulario y los envíos automáticos están desactivados por defecto. El Worker requiere D1, Turnstile y Brevo. Nunca se deben guardar claves privadas en este repositorio.

## Pruebas locales

```bash
node --test club-101/*.test.mjs
npx wrangler deploy --dry-run --config club-101/wrangler.jsonc --outdir club-101/.dry-run
```

Las pruebas usan SQLite en memoria y simulan Brevo y Turnstile: no crean suscriptores ni envían correos reales.

## Base de datos

Las migraciones se aplican en orden. La base remota `club-101` tiene aplicadas las migraciones 0001 a 0006, incluidas las tablas de entregas, programación y cuota. No ejecutar dos veces una migración `ALTER TABLE` ya aplicada. Verificar la estructura real antes de desplegar.

## Antes de activar

- Configurar como secretos del Worker `BREVO_API_KEY`, `TURNSTILE_SECRET` y `BREVO_WEBHOOK_SECRET`; no incluir sus valores en código, variables públicas o capturas.
- Configurar y probar el webhook autenticado de Brevo para bajas, quejas y rechazos definitivos.
- Comprobar la configuración y las condiciones de envío de Brevo para boletines; el servicio usa el envío transaccional solo para confirmación y gestión hasta completar esa revisión.
- Comprobar en un entorno de prueba el alta, confirmación, preferencias, baja y supresiones con correos reales propios.
- Comprobar la cola, límites y reintentos, incluyendo qué hacer con lotes de estado `incierta` o `enviando`. Nunca reenviarlos automáticamente sin investigar si Brevo aceptó el mensaje.
- Revisar la política de privacidad y los acuerdos con los proveedores para el tratamiento de datos.
- Solo después configurar el programador y activar `ENVIOS_ACTIVOS`. El formulario público se activa por separado con `PUBLIC_CLUB_101_ACTIVO` y `PUBLIC_CLUB_101_API` en la compilación del sitio.

Los resúmenes están previstos para las 19:00 de Madrid y los domingos a las 09:00; cada publicación requiere procesar el índice después de que la web se haya reconstruido. El control local reserva un margen en una ventana móvil de 24 horas, pero no conoce otros correos enviados desde la cuenta Brevo; sus límites reales y el uso de otros servicios deben vigilarse antes de ponerlo en marcha.
