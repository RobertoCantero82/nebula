# Imágenes nuevas de Nebula

Desde el 27 de diciembre de 2026 se conserva el original fuera del repositorio y se publica la imagen desde `https://media.diarionebula.es`. Las portadas históricas y las tiras ya migradas no deben reconvertirse ni recuperar sus PNG en Git.

## Configuración única (Windows)

1. Tener Node 22.12 o posterior, Git y ejecutar `npm ci` al actualizar Nebula.
2. En Cloudflare R2, crear un token de cuenta independiente con permisos **Lectura y escritura de objetos**, limitado a `nebula-media`. Mantener intactos los secretos de GitHub que se usan en la automatización de emergencia.
3. En una terminal local interactiva, ejecutar `npm run media:configurar`. Introducir ID y secreto solamente allí. Se guarda una credencial de Windows protegida mediante DPAPI en el perfil local, fuera de Git. No enviar valores por chat, ni escribirlos en comandos, archivos del repositorio o capturas. No se sobrescribe una credencial existente.
4. Ejecutar `npm run media:activar-control` para activar un control de commit solo en este repositorio. Si ya hay otro hook, no lo sustituye; ejecutar `npm run media:verificar` manualmente antes de cada commit.

## Flujo diario (Codex)

Guardar el archivo original en `.media-local/` (ignorada) o en una carpeta fuera de Nebula. Aplicar primero el recorte editorial acordado si procede, no redimensionar durante la compresión.

```powershell
npm run media:subir -- --archivo ".media-local/portada.png" --tipo ilustracion --destino portada --nombre ejemplo-articulo
npm run media:subir -- --archivo ".media-local/tira.png" --tipo ilustracion --destino cosme --fecha 2026-12-28
```

Para fotos usa `--tipo foto`, para capturas o gráficos `--tipo captura` o `--tipo grafico`, para conservar un formato dado `--tipo original`. Para una imagen de interior, usa `--destino imagen`. La compresión de fotos e ilustraciones usa WebP calidad 90, sin redimensionar y con comprobación; los gráficos se conservan sin pérdida. Si la versión optimizada no reduce el peso o no pasa la verificación, se conserva la original.

El programa no toca ni elimina el archivo de entrada: crea un respaldo verificado fuera de Git (`Nebula-respaldos/media` en la carpeta de usuario), sube con una clave inmutable y verifica la descarga pública mediante SHA-256. Devuelve un JSON con URL, dimensiones y peso. Usa esa URL en el Markdown y/o manifest, manteniendo el crédito y la licencia. Las pruebas `--prueba` se suben a un prefijo separado que nunca se utiliza en producción.

Antes de entregar, ejecuta `npm run media:verificar` y `npm run build`. Si hay una imagen local nueva, una URL no verificada o la subida falla, no se debe publicar. La automatización de GitHub sigue disponible como respaldo para publicadores antiguos, no como flujo habitual.
