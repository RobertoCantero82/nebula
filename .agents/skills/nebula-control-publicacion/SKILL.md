---
name: nebula-control-publicacion
description: Revisar la calidad editorial, el esquema, los recursos, los enlaces y la compilación de una pieza de Nebula antes de entregarla o publicarla. Usar después de crear o cambiar artículos y actualidad; no publica ni hace commits por sí sola.
---

# Control de publicación de Nebula

Audita la pieza y sus archivos relacionados. Si el usuario pidió crear o corregir contenido, arregla los fallos dentro de ese alcance. Si solo pidió una revisión, informa de los problemas con rutas y líneas sin modificar archivos.

## Revisión editorial

- Comprueba que la voz del autor emplee la primera persona singular y no el plural editorial. Respeta las citas, atribuciones y referencias a acciones colectivas.

- Lee `AGENTS.md` y aplica sus criterios de lenguaje y atribución.
- Comprueba que titular, descripción y apertura hacen la misma promesa y que el cierre la resuelve.
- Revisa que el slug identifique el tema sin adelantar el hallazgo, la respuesta ni el giro principal. No cambies una URL ya publicada sin conservar la ruta anterior mediante una redirección y actualizar los enlaces internos.
- Busca jerga evitable, frases largas, repeticiones, tono promocional y cifras sin contexto.
- Distingue hechos observados, previsiones ajenas, afirmaciones empresariales e inferencias del autor. Evita la repetición innecesaria de nombres de fuentes en el relato sin eliminar atribuciones relevantes ni enlaces de respaldo.
- Comprueba que cada artículo, noticia o guía integre de forma natural en su texto enlaces a otros contenidos pertinentes de Nebula, sobre palabras que tengan sentido en la frase, y no solo en un bloque independiente. Verifica que sus rutas existan y estén publicadas a la fecha de la pieza.
- Confirma que las limitaciones capaces de cambiar la interpretación aparecen en el texto, no quedan escondidas solo en la metodología.
- En artículos de datos, exige una clasificación clara como EDA o machine learning. Para ML, comprueba baseline, partición entrenamiento/prueba, métricas y reproducibilidad; si faltan, no lo presentes como ML.

## Revisión estructural

1. Lee `src/content.config.ts` y valida el frontmatter contra el esquema actual.
2. Comprueba que fecha, carpeta y slug corresponden a la URL prevista.
3. Revisa que cada ruta local referenciada exista. En el cuerpo publicado, conserva el prefijo público `/nebula/` cuando lo exija la base del sitio; en `imagenPortada`, sigue la convención que consumen los layouts actuales.
4. Comprueba en escritorio y móvil que la lista de fuentes y el texto de cada enlace estén centrados bajo el título, sin viñetas y dentro de la columna de lectura. Verifica textos alternativos, pies, identificadores únicos, unidades, escalas y notas de gráficos. Comprueba visualmente en escritorio y móvil que cada vídeo esté centrado respecto a la columna de lectura, conserve su proporción y no se desborde; revisa también los reproductores insertados directamente, sin contenedor.
5. Si hay notebook, confirma que está en `public/analisis/`, que dispone de los datos locales permitidos o de una descarga reproducible y que el artículo lo enlaza.
6. En artículos de datos, confirma que la portada original existe en `public/imagenes/`, está declarada en `imagenPortada` y no contiene texto, logotipos ni marcas de agua. En Actualidad, comprueba la procedencia y el crédito enlazado de la imagen real. Si la imagen y su procedencia las facilita el usuario, úsala según sus instrucciones; para imágenes buscadas por tu cuenta, verifica el permiso de publicación. Comprueba su presentación como miniatura y fondo ligeramente desenfocado del titular, legible en escritorio y móvil.

## Compilación y salida

Ejecuta `npm run build`. No ocultes advertencias relevantes. Después inspecciona `dist/` para confirmar que se han generado la página, la portada, el notebook y cualquier otro recurso local nuevo.

Si la tarea requiere inspección visual local, inicia Astro solo en segundo plano con `astro dev --background`; usa `astro dev status`, `astro dev logs` y `astro dev stop` para gestionarlo.

Resume el resultado con el estado de la compilación, la pieza y URL prevista, los recursos comprobados y las correcciones realizadas o problemas pendientes.

No hagas commit, push, despliegue ni publicación social salvo petición explícita.
