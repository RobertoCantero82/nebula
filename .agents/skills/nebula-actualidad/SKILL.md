---
name: nebula-actualidad
description: Crear o editar piezas de actualidad de Nebula en src/content/actualidad, tanto relatos visuales de cinco pantallas como guías hazlo-facil. No usar para artículos largos ni publicaciones sociales.
---

# Actualidad de Nebula

Produce una pieza breve, visual y comprobada para la colección `actualidad`. La historia debe entenderse deprisa, pero no sacrificar contexto ni atribución.

## Investiga y elige el formato

1. Lee el `AGENTS.md` de la raíz y aplica su norma de lenguaje coloquial y rigor periodístico.
2. Lee `src/content.config.ts` antes de editar: sus campos, enumeraciones y validaciones son la fuente de verdad.
3. Revisa las dos piezas más recientes del mismo formato y categoría.
4. Verifica los hechos actuales en la web. Prioriza el estudio, documento, registro o anuncio original; añade una segunda fuente independiente cuando sea útil para contextualizar o cuestionar una afirmación.
5. Distingue entre `hazlo-facil`, para una tarea que el lector puede completar siguiendo pasos, y el formato narrativo, para explicar una noticia en exactamente cinco pantallas conforme al esquema vigente.

## Construye la historia

Para una pieza narrativa, reparte la información con progresión, no como cinco resúmenes repetidos:

1. Presenta la escena o contradicción.
2. Enseña la prueba principal.
3. Permite explorar el mecanismo, los datos o las alternativas.
4. Aporta escala, comparación o contexto.
5. Resuelve la historia y deja claro el matiz que evita exagerarla.

Elige en cada pantalla un `tipo` permitido por el esquema y que corresponda de verdad al contenido. No fuerces un interactivo si una explicación directa funciona mejor. Los datos de controles y respuestas deben mantener el mismo orden y longitud cuando el componente los empareje.

Para `hazlo-facil`, escribe pasos accionables en orden real, explica el resultado esperado y añade un consejo solo si previene un fallo frecuente. No prometas que una función estará disponible para todas las cuentas, regiones o versiones si la fuente no lo garantiza.

## Redacta e integra

- Usa un titular claro con una tensión honesta; la descripción debe aportar contexto, no repetirlo.
- Explica tecnicismos dentro de la narración. Mantén frases cortas y evita lenguaje promocional.
- Atribuye expresamente cifras, fechas futuras, prestaciones y planes comunicados por empresas.
- No generalices desde un único caso clínico, un prototipo, una nota de prensa o una muestra pequeña.
- Guarda la pieza en `src/content/actualidad/AAAA-MM-DD/<slug>.md` con la fecha editorial correcta.
- Omite los campos `cifraDestacada` y `etiquetaCifra` del frontmatter salvo que el usuario solicite expresamente una cifra destacada.
- Incluye al menos una fuente válida, según el esquema. Cada `detalle` debe explicar qué respalda esa fuente.
- Toda imagen necesita una ruta pública válida y un texto alternativo informativo. Usa un pie para procedencia, licencia o contexto cuando corresponda.
- No reutilices imágenes sin confirmar que pueden publicarse. No inventes capturas ni atribuciones.

## Verifica

Ejecuta la skill `$nebula-control-publicacion` si está disponible. Como mínimo, corre `npm run build`, confirma que la ruta generada y los recursos existen en `dist/` y revisa la pieza en tamaño móvil si has añadido o cambiado una interacción. No hagas commit, push ni publiques sin autorización explícita.
