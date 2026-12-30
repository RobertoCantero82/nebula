---
name: nebula-actualidad
description: Crear o editar piezas de actualidad de Nebula en src/content/actualidad, tanto relatos visuales de cinco pantallas como piezas de Modo fácil. No usar para artículos largos ni publicaciones sociales.
---

# Actualidad de Nebula

Produce una pieza breve, visual y comprobada para la colección `actualidad`. La historia debe entenderse deprisa, pero no sacrificar contexto ni atribución.

## Acceso al repositorio y continuidad del trabajo

En el PC de Roberto, el repositorio de trabajo de Nebula es `C:\Users\rober\OneDrive\Documentos\proyectos_datos\nebula`. La carpeta de un proyecto de ChatGPT puede ser distinta: no es otra copia de la web. Al comenzar una tarea que implique archivos de Nebula, comprueba el directorio real con `git -C "<ruta>" rev-parse --show-toplevel` y `git -C "<ruta>" status --short` antes de editar. Lee los AGENTS.md aplicables y utiliza la ruta real como directorio de trabajo en cada comando (workdir o equivalente). Si se trabaja en otro ordenador o checkout, verifica que corresponda a RobertoCantero82/nebula y utiliza ese checkout autorizado; no crees uno nuevo por defecto.

Si la sesión inicia fuera del repositorio o un comando está limitado por permisos, no des por imposible el trabajo: utiliza las herramientas de autorización puntual disponibles para la escritura o la red que precise el encargo. No desactives protecciones ni intentes eludir una denegación. Mientras se resuelve el permiso, continúa con las comprobaciones y prepara el contenido en una zona permitida si es necesario. Si una URL pública no abre en una herramienta, prueba otra vía permitida y verifica su procedencia; no pidas otra vez material que ya aparece en la ficha de Notion o en el encargo. Solo informa de un bloqueo cuando las alternativas permitidas no funcionen, explicando qué falta exactamente.

Cuando el encargo sea crear o editar una pieza, no des por terminada la tarea hasta comprobar que el archivo quedó en el repositorio real y que las validaciones pertinentes han pasado. No hagas commits, pushes ni despliegues sin autorización expresa; conserva los cambios del usuario y no manipules archivos ajenos al encargo. Si la hora editorial aún no ha llegado, distingue una compilación correcta de una ruta que todavía no debe generarse.

## Investiga y elige el formato

1. Lee el `AGENTS.md` de la raíz y aplica su norma de lenguaje coloquial y rigor periodístico.
2. Lee `src/content.config.ts` antes de editar: sus campos, enumeraciones y validaciones son la fuente de verdad.
3. Revisa las dos piezas más recientes del mismo formato y categoría. Observa expresamente cómo distribuyen las negritas en cada pantalla, párrafo y respuesta interactiva, y reproduce ese criterio visual y editorial en la nueva pieza.
4. Verifica los hechos actuales en la web. Busca y consulta la fuente original de cada dato o afirmación, como el estudio, documento, registro, declaración o anuncio original. Puedes consultar otras fuentes independientes para contrastar y contextualizar, pero en las fuentes publicadas incluye solo las fuentes originales verificadas. No incluyas como fuente el enlace a la noticia facilitado por el usuario si existe una fuente original accesible que respalde la información. Si, tras buscarla, no encuentras otra fuente que respalde la información, puedes incluir el enlace facilitado por el usuario como fuente e indicar con claridad su procedencia y las limitaciones de la verificación.
5. Distingue entre Modo fácil (categoría interna `hazlo-facil`), para trucos, consejos, ideas prácticas y tutoriales, y el formato narrativo, para explicar una noticia en exactamente cinco pantallas conforme al esquema vigente.

## Construye la historia

Para una pieza narrativa, reparte la información con progresión, no como cinco resúmenes repetidos:

1. Presenta la escena o contradicción.
2. Enseña la prueba principal.
3. Permite explorar el mecanismo, los datos o las alternativas.
4. Aporta escala, comparación o contexto.
5. Resuelve la historia y deja claro el matiz que evita exagerarla.

En toda noticia narrativa, la tercera pantalla debe usar `tipo: interactivo-datos`, con exactamente cuatro elementos en `datos` y cuatro explicaciones correspondientes en `respuestas`, en el mismo orden. Utiliza el estilo del componente existente: cuatro botones numerados en una cuadrícula de 2 × 2 y un panel que muestra la explicación de la opción seleccionada, como en la tercera pantalla de `src/content/actualidad/2026-12-03/energia_oscura_fuerza_fuerte.md`. Añade en `texto` una indicación breve para pulsar las opciones y céntrala horizontalmente debajo del interactivo, tanto en escritorio como en móvil. Si el componente no lo hace, adapta sus estilos. Comprueba la interacción y su presentación también en móvil. Esta regla corresponde a noticias narrativas; las piezas de Modo fácil (`hazlo-facil`) siguen su estructura de apartados.

En toda noticia narrativa, la cuarta pantalla debe usar `tipo: contraste`, con exactamente dos elementos en `datos`. Elige una comparación que aporte contexto a la historia y procura equilibrar la longitud de los textos cuando se muestren en columnas. Esta regla corresponde a noticias narrativas; las piezas de Modo fácil (`hazlo-facil`) siguen su estructura de apartados. En las demás pantallas, elige un `tipo` permitido por el esquema y que corresponda al contenido. No fuerces otros interactivos si una explicación directa funciona mejor. Los datos de controles y respuestas deben mantener el mismo orden y longitud cuando el componente los empareje.

Para Modo fácil (categoría interna `hazlo-facil`), adapta los apartados al contenido: ofrece trucos, consejos o ideas prácticas, y usa pasos en orden real cuando se trate de un tutorial. Explica con claridad qué aporta cada apartado y no fuerces una secuencia cuando los consejos sean independientes. No prometas que una función estará disponible para todas las cuentas, regiones o versiones si la fuente no lo garantiza.

En las pantallas 03 ('Ya lo tienes') y 04 ('Un detalle útil') de Modo fácil, desarrolla el resultado y el consejo con suficiente contexto y utilidad práctica. Evita dejarlas en una sola frase escueta: añade varias frases claras y pertinentes, sin repetir lo anterior ni introducir relleno. Adapta la extensión al tema y conserva el rigor.

## Redacta e integra

- Revisa las negritas antes de entregar: siguiendo las referencias recientes, destaca en cada párrafo editorial y en cada respuesta interactiva una idea relevante, con fragmentos breves que tengan sentido por sí solos. Distribúyelas de forma equilibrada por todas las pantallas, también en la apertura, el contexto y el cierre. Evita párrafos enteros en negrita, fragmentos demasiado largos y énfasis que cambien el sentido o separen un matiz necesario. No fuerces negritas en instrucciones breves, pies, títulos o fuentes. Comprueba visualmente el resultado.

- Escribe siempre en cursiva los títulos de películas, series, libros y otras obras en todas sus apariciones, incluidos titulares, textos, listas y pies; combina cursiva y negrita cuando corresponda.

Usa la primera persona singular para la voz del autor y evita el plural editorial. Conserva las citas y atribuciones y no presentes logros de equipos o de la humanidad como acciones personales.

Si el usuario no facilita una imagen, intenta encontrar una fotografía gratuita y pertinente en Unsplash; comprueba su licencia y acredita al autor con enlace a la imagen. Si no encuentras una adecuada, busca en otras fuentes con derechos verificables.

Para las piezas de Actualidad, elige una imagen real relacionada con la noticia, como una fotografía o material oficial, en lugar de generar una ilustración. Si el usuario aporta una imagen e indica su procedencia, úsala y acredita al autor o titular identificable con un enlace a la fuente, sin inventar atribuciones ni pedir una confirmación adicional. Para imágenes buscadas por tu cuenta, comprueba que pueden publicarse y acredita su procedencia; si no se pueden confirmar los derechos, no las publiques. La imagen de portada debe medir exactamente 1280 × 720 píxeles (formato 16:9); adapta la imagen mediante recorte y redimensionado sin deformarla y comprueba las dimensiones del archivo final. Usa la misma imagen como miniatura en portada y como fondo de la apertura del artículo: ocupa toda la pantalla del titular, con el texto encima y un desenfoque suave que permita reconocer la imagen. Ajusta la capa de contraste para que el titular se lea bien. Comprueba el encuadre, la legibilidad y el crédito en escritorio y móvil. Sigue los campos y las capacidades del esquema y el layout vigentes; si faltan, adapta la implementación antes de dar el diseño por terminado.

- Usa un titular claro con una tensión honesta; la descripción debe aportar contexto, no repetirlo.
- En el titular no cuentes todo lo relevante: reserva algún detalle significativo para despertar la curiosidad, sin engañar ni prometer algo que la noticia no cumple.
- Destaca en el titular interior el mismo fragmento y color que en la portada, tanto en noticias como en guías. Elige `palabraDestacada` como texto literal del titular y comprueba la coincidencia y la legibilidad en escritorio y móvil.
- Los títulos de las pantallas no llevan punto final. Conserva los signos de interrogación y exclamación cuando correspondan.
- No utilices nunca el signo de punto y coma en los textos editoriales de Actualidad.
- Explica cada idea con rigor y de forma sencilla para que pueda entenderla cualquier lector, sin conocimientos previos. Usa palabras cotidianas, frases cortas y ejemplos claros. Si un tecnicismo es necesario, explícalo dentro de la narración. Aplica este criterio también al titular, la descripción, los interactivos y los textos de gráficos. Evita el lenguaje promocional.
- Atribuye expresamente cifras, fechas futuras, prestaciones y planes comunicados por empresas. Evita repetir los nombres de medios y fuentes en cada frase cuando el contexto ya los identifique; conserva la atribución explícita cuando sea necesaria para distinguir afirmaciones, incertidumbre u opiniones de hechos comprobados. Mantén las fuentes enlazadas y documentadas.
- No generalices desde un único caso clínico, un prototipo, una nota de prensa o una muestra pequeña.
- Elige un slug breve y descriptivo que identifique el tema sin revelar el hallazgo, la respuesta ni el giro principal. Por ejemplo, usa `roman-mundos-ocultos` en lugar de `roman-apaga-luz-estrella`. Mantén estables las URL ya publicadas. Si un cambio es imprescindible, conserva la ruta anterior mediante una redirección y actualiza los enlaces internos.
- Guarda la pieza en `src/content/actualidad/AAAA-MM-DD/<slug>.md` con la fecha editorial correcta. Si la carpeta del día no existe, créala dentro del repositorio de Nebula antes de guardar la noticia.
- Guarda la imagen de portada en `public/imagenes/actualidad/` y cualquier otro archivo en su carpeta correspondiente del repositorio. Coloca directamente los archivos en sus destinos definitivos cuando tengas acceso y comprueba que las rutas referenciadas existan. Si no puedes escribir allí, comunica el impedimento y no des la integración por terminada.
- Omite los campos `cifraDestacada` y `etiquetaCifra` del frontmatter salvo que el usuario solicite expresamente una cifra destacada.
- Incluye al menos una fuente válida, según el esquema. Cada `detalle` debe explicar qué respalda esa fuente.
- Integra de forma natural en el texto enlaces a otros artículos o noticias pertinentes de Nebula, sobre palabras que tengan sentido en la frase. No los sustituyas por un bloque independiente de lecturas relacionadas. Comprueba que las rutas existan y estén publicadas a la fecha de la pieza; en noticias visuales utiliza enlaces Markdown internos en el texto de las pantallas. Los enlaces integrados en el relato deben verse azules y en cursiva, sin subrayado, también en móvil, con foco visible al usar teclado.
- Toda imagen necesita una ruta pública válida y un texto alternativo informativo. Usa un pie para procedencia, licencia o contexto cuando corresponda.
- Debajo de cada vídeo incluye siempre un pie breve y concreto que describa lo que ocurre o se muestra en él, con atribución cuando corresponda. Consulta la descripción de YouTube para elaborar ese pie cuando permita verificar el contenido. Nunca uses expresiones como 'vídeo facilitado por' ni pies genéricos como 'vídeo facilitado para acompañar la noticia'. No inventes detalles que no puedas verificar.
- Para las imágenes que busques por tu cuenta, confirma que pueden publicarse. No inventes capturas ni atribuciones.

## Verifica

Ejecuta la skill `$nebula-control-publicacion` si está disponible. Como mínimo, corre `npm run build`, confirma que la ruta generada y los recursos existen en `dist/` y revisa la pieza en tamaño móvil si has añadido o cambiado una interacción. No hagas commit, push ni publiques sin autorización explícita.
