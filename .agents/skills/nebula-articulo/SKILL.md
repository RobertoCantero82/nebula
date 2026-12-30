---
name: nebula-articulo
description: Valorar noticias o ideas para análisis de datos de Nebula y crear, editar o rehacer artículos largos en src/content/articulos, con sus recursos reproducibles y portada. No usar para noticias breves de actualidad ni posts de LinkedIn.
---

# Artículo de Nebula

Convierte una idea, unas fuentes o un análisis en un artículo largo listo para publicar en Nebula. Conserva el enfoque periodístico: una idea central, evidencia comprobable, relato ágil y límites visibles.

## Acceso al repositorio y continuidad del trabajo

En el PC de Roberto, el repositorio de trabajo de Nebula es `C:\Users\rober\OneDrive\Documentos\proyectos_datos\nebula`. La carpeta de un proyecto de ChatGPT puede ser distinta: no es otra copia de la web. Al comenzar una tarea que implique archivos de Nebula, comprueba el directorio real con `git -C "<ruta>" rev-parse --show-toplevel` y `git -C "<ruta>" status --short` antes de editar. Lee los AGENTS.md aplicables y utiliza la ruta real como directorio de trabajo en cada comando (workdir o equivalente). Si se trabaja en otro ordenador o checkout, verifica que corresponda a RobertoCantero82/nebula y utiliza ese checkout autorizado; no crees uno nuevo por defecto.

Si la sesión inicia fuera del repositorio o un comando está limitado por permisos, no des por imposible el trabajo: utiliza las herramientas de autorización puntual disponibles para la escritura o la red que precise el encargo. No desactives protecciones ni intentes eludir una denegación. Mientras se resuelve el permiso, continúa con las comprobaciones y prepara el contenido en una zona permitida si es necesario. Si una URL pública no abre en una herramienta, prueba otra vía permitida y verifica su procedencia; no pidas otra vez material que ya aparece en la ficha de Notion o en el encargo. Solo informa de un bloqueo cuando las alternativas permitidas no funcionen, explicando qué falta exactamente.

Cuando el encargo sea crear o editar una pieza, no des por terminada la tarea hasta comprobar que el archivo quedó en el repositorio real y que las validaciones pertinentes han pasado. No hagas commits, pushes ni despliegues sin autorización expresa; conserva los cambios del usuario y no manipules archivos ajenos al encargo. Si la hora editorial aún no ha llegado, distingue una compilación correcta de una ruta que todavía no debe generarse.

## Primera fase: decidir el análisis con el usuario

Ante una noticia, idea o propuesta de análisis nueva, comienza por una valoración editorial y conversa con el usuario antes de ejecutar el análisis o crear el artículo. Lee la noticia o los materiales disponibles y comprueba de forma preliminar las fuentes y la existencia y accesibilidad de datos relevantes; distingue lo comprobado de lo que aún habría que verificar. La consulta de fuentes y archivos necesaria para esta valoración es parte de esta fase.

Explica en lenguaje sencillo:

- Si parece viable un EDA, un modelo predictivo reproducible, ambos o ninguno, y por qué. Para predecir, considera la disponibilidad de datos suficientes, una variable objetivo, la separación de entrenamiento y prueba, una referencia sencilla y una evaluación adecuada. Si falta información, presenta la viabilidad como provisional.
- Qué preguntas o puntos de vista periodísticos concretos permitirían abordar los datos, qué información necesitaría cada uno y cuáles son sus principales límites. No presentes hipótesis como resultados.
- Qué enfoque recomiendas y por qué, incluyendo si conviene descartar la idea o buscar otros datos. Cuando aporte claridad, propone una hipótesis concreta y comprobable; después de acordarla, contrástala y comunica también si los datos no la respaldan.

Pide al usuario que elija o ajuste el enfoque y espera su respuesta. Hasta entonces no descargues conjuntos de datos para analizarlos, no ejecutes análisis ni entrenes modelos, y no crees ni modifiques artículos, cuadernos, gráficos o portadas. Si solo pide la valoración, termina con ella. Una elección o autorización expresada ya en la conversación permite continuar con el enfoque acordado; una instrucción explícita del usuario de omitir esta fase también prevalece.

## Antes de escribir

1. Lee el `AGENTS.md` de la raíz. Sus criterios editoriales y de lenguaje son obligatorios.
2. Lee `src/content.config.ts`; es la fuente de verdad del frontmatter.
3. Revisa dos artículos recientes de `src/content/articulos/` comparables por tema o formato. Úsalos para reconocer convenciones, no para copiar frases o estructura.
4. Comprueba las fuentes. Para hechos actuales, cifras cambiantes o afirmaciones precisas, investiga en la web y prioriza fuentes primarias, estudios originales y documentos oficiales. Separa con claridad datos observados, previsiones de terceros y mensajes de empresas.

## Decide el enfoque de datos

Si el artículo analiza datos, clasifícalo antes de redactar. Solo hay dos opciones:

- **EDA:** describe, compara y contextualiza datos existentes. Puede explicar una previsión ajena identificada como tal, pero no presenta una predicción propia.
- **Machine learning:** incluye un modelo reproducible, una referencia sencilla o baseline, separación entre entrenamiento y prueba y métricas fuera de muestra. Si los datos no permiten validar el modelo, replantea la pieza como EDA.

No llames predicción a una extrapolación sin validación ni conviertas una puntuación editorial en una probabilidad. Explica asociaciones sin insinuar causalidad. Haz visibles el tamaño de la muestra, el corte temporal y las limitaciones que cambian la lectura.

## Escribe para personas

Usa siempre la primera persona singular para la voz del autor: «he analizado», «explico» o «he comprobado». Evita el plural editorial; conserva las citas y atribuciones y no conviertas logros colectivos en acciones personales.

- Mantén la extensión editorial habitual de 700 a 800 palabras, salvo que el usuario pida otra.
- Abre con una escena, contradicción o pregunta concreta que conduzca a la idea principal.
- Usa párrafos y frases cortos. Explica cada tecnicismo dentro del relato con palabras cotidianas.
- Cuenta el resultado y por qué importa; no conviertas el artículo en un diario del análisis.
- Evita repetir nombres de medios y fuentes en cada frase. Conserva la atribución explícita cuando sea necesaria para distinguir afirmaciones, incertidumbre u opiniones de hechos comprobados, y mantén las fuentes enlazadas y documentadas.
- Redacta el titular, la descripción, la cifra destacada, su etiqueta, la metodología y los textos de gráficos con el mismo lenguaje sencillo.
- Cierra resolviendo la promesa del titular sin ocultar incertidumbre.

## Integra el artículo

- Guarda la pieza en `src/content/articulos/<slug>.md`. El slug debe ser corto, descriptivo y estable. Identifica el tema sin revelar el hallazgo, la respuesta ni el giro principal. Mantén estables las URL ya publicadas. Si un cambio es imprescindible, conserva la ruta anterior mediante una redirección y actualiza los enlaces internos.
- Integra de forma natural en el texto enlaces a otros artículos o noticias pertinentes de Nebula, sobre palabras que tengan sentido en la frase. No los sustituyas por un bloque independiente de lecturas relacionadas. Verifica que sus rutas existan y estén publicadas a la fecha de la pieza.
- Ajusta el frontmatter al esquema vigente. Como mínimo, incluye `titulo`, `descripcion`, `tema` y `fecha`; usa `imagenPortada` para la portada requerida.
- Escribe `imagenPortada` como ruta pública del recurso, siguiendo la convención vigente de los artículos comparables.
- Los artículos de análisis de Nebula cuentan los datos también de forma visual. Planifica e integra gráficos que ayuden a entender los hallazgos, comparaciones o evolución, en lugar de limitar la pieza a párrafos de texto.
- Incorpora al menos una interacción visible y fácil de reconocer cuando permita al lector explorar una relación, hacer una apuesta o comparar escenarios relevantes; un simple desplegable informativo no sustituye una interacción útil. Identifica los supuestos y distingue hechos, simulaciones y predicciones. Si no ayuda a comprender el tema, explica esa decisión en la entrega.
- Busca un vídeo pertinente y accesible que amplíe el contexto, de una fuente identificada; intégralo de forma visible con reproductor, título, crédito y enlace directo. Comprueba en el navegador la carga y, si es posible, la reproducción; informa de cualquier comprobación pendiente. Si no existe uno adecuado, indícalo en la entrega, sin incorporar material de relleno.
- Distribuye los recursos a lo largo del relato y evita desvelar el giro en la cifra destacada cuando el artículo busque mantener la sorpresa. Da a cada elemento un identificador único y cuida teclado, contraste, texto alternativo y adaptación móvil; comprueba el resultado en escritorio y móvil.
- Los recuadros editoriales y contenedores de gráficos e interacciones comparten el estilo de referencia: fondo azul suave #eef4fb, esquinas de 16 px y sin borde visible ni sombra; reutiliza la regla común del layout. Conserva bordes y foco visibles en botones y otros controles cuando sean necesarios para usarlos. Centra la lista de fuentes y el texto de cada enlace bajo el título, sin viñetas y dentro de la columna de lectura. Comprueba ambos detalles en escritorio y móvil.
- No inventes cifras para completar una visualización. Las etiquetas, unidades, escalas y notas deben permitir interpretar el gráfico sin adivinar.

## Conserva la reproducibilidad

Cuando el trabajo parta de un notebook, copia a `public/analisis/<slug>/` el cuaderno y todos los datos locales necesarios para ejecutarlo. Añade requisitos o instrucciones breves si el entorno no resulta evidente. Enlaza el cuaderno desde el artículo mediante una URL pública bajo `/nebula/analisis/`.

No publiques secretos, credenciales, cachés, archivos temporales ni conjuntos de datos cuya licencia impida redistribuirlos. Si los datos deben descargarse, incluye un script o instrucciones reproducibles y documenta el origen y la fecha de corte.

## Crea la portada

Las portadas de Nebula mantienen siempre esta identidad visual: ilustración original y minimalista en acuarela, sobre papel crema cálido con textura visible; composición horizontal con el motivo pequeño y centrado y mucho espacio vacío; predominio de azules suaves y apagados con pequeños acentos cálidos cuando ayuden al tema. Sin texto, logotipos ni marcas de agua. Antes de generar, inspecciona visualmente varias portadas existentes, por ejemplo `public/imagenes/actualidad/energia-oscura-fuerza-fuerte-portada.png` y `public/imagenes/actualidad/alisio-1-satelite-canario-portada.png`, y úsalas como referencias de estilo. Representa el tema de forma clara sin presentar una ilustración conceptual como una fotografía real. Comprueba visualmente el resultado y su integración en el sitio.

Cada artículo necesita una portada original en `public/imagenes/`, coherente con las portadas recientes de Nebula y sin texto, logotipos ni marcas de agua. Cuando la tarea incluya crearla, usa la capacidad de generación de imágenes disponible y comprueba visualmente el resultado antes de declararlo terminado.

## Entrega

Antes de terminar, ejecuta la skill `$nebula-control-publicacion` si está disponible. Como mínimo, ejecuta `npm run build`, confirma que el artículo y la portada aparecen en `dist/` y prueba todos los enlaces locales añadidos. No hagas commit, push ni publiques sin una petición explícita.

## Prueba de claridad y recursos

Antes de entregar una Historia, releo juntos el titular, la descripción y el primer párrafo como si no conociera el tema. Deben explicar quién hace qué, dónde está la sorpresa y por qué importa, con palabras cotidianas. Defino cualquier término necesario antes de utilizarlo y evito cifras o siglas sin contexto. Si la apertura solo se entiende después de leer todo el artículo, la reescribo.

Reviso el artículo completo buscando frases densas, lenguaje administrativo y párrafos que expliquen el método en lugar de contar la historia. Mantengo el rigor y explico sus límites de forma sencilla. La lectura debe ser ágil y entretenida, sin inventar escenas ni exagerar los datos.

Planeo desde el principio al menos un gráfico y una interacción que ayuden a comprender o explorar los datos, y busco un vídeo pertinente con fuente, contexto y crédito. No incorporo recursos decorativos o sin relación; si no existen datos o vídeo adecuados, lo explico al entregar. Las instrucciones explícitas del usuario sobre el formato prevalecen. Compruebo la experiencia en móvil y escritorio, el teclado y el funcionamiento real de los recursos.

## Vídeos, gráficos e interacciones: requisitos obligatorios

En cada propuesta y en cada artículo, planifica desde el principio vídeos pertinentes, gráficos o esquemas que expliquen la historia e interacciones que permitan al lector explorar conexiones o comprender una idea. No basta con enlazar un vídeo, incluir texto presentado como gráfico o añadir una pregunta trivial. Diseña los recursos para la historia concreta, intégralos a lo largo de la pieza y comprueba su funcionamiento y su presentación en móvil y escritorio. Los vídeos deben llevar reproductor, título, crédito y enlace directo. Los gráficos deben ser visuales, claros y fieles a las fuentes; las interacciones deben aportar una exploración significativa, accesible con teclado. Si no puede existir un recurso adecuado o no se puede comprobar, explica el motivo y déjalo expresamente pendiente: no presentes la pieza como terminada. Antes de escribir, acuerda con el usuario el contenido y los recursos de cada pantalla cuando el encargo esté en fase de valoración. Las indicaciones expresas del usuario prevalecen.

Para crear o revisar la portada de un artículo, aplica también la skill `nebula-portadas` de `.agents/skills/nebula-portadas/SKILL.md`; el espacio vacío y el tamaño contenido del motivo son criterios obligatorios.

En todos los banners editoriales, gráficos e interacciones, centra el conjunto dentro de la columna y alinea al centro títulos, textos, gráficos y grupos de controles. Comprueba el centrado también en móvil, manteniendo accesibilidad y legibilidad.

## Puntuación editorial obligatoria

No uses el signo de punto y coma en ningún texto visible para el lector, incluidos titular, descripción, cuerpo, gráficos, interacciones, glosarios y metadatos editoriales. Reescribe la frase con punto, coma u otra estructura natural. Antes de entregar, busca ese signo en el contenido visible y corrige cada aparición. Esta regla afecta al texto editorial, no a la sintaxis necesaria del código, CSS, HTML o las URL.

Todos los pies de imagen, vídeo y gráfico deben quedar centrados debajo del recurso, también en móvil. Comprueba el pie además del reproductor o gráfico, y al ofrecer código de inserción incluye el centrado del pie.
