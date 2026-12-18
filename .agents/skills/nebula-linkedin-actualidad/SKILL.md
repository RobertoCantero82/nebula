---
name: nebula-linkedin-actualidad
description: Crear la portada y redactar el post conjunto de LinkedIn con las noticias de actualidad de Nebula, sus menciones y hashtags. Usar para el resumen del día; para promocionar un artículo individual, usar nebula-linkedin.
---

# Actualidad de Nebula en LinkedIn

Prepara un único post conjunto con las piezas de actualidad de la fecha solicitada. Si no se indica otra, utiliza la fecha editorial del día y busca las piezas en `src/content/actualidad/AAAA-MM-DD/`. Lee cada pieza completa antes de redactar. Incluye las cuatro noticias cuando estén disponibles; si el usuario selecciona otras o hay un número distinto, respeta la selección y ajusta el cierre al número real. No rellenes huecos con noticias inventadas ni cambies de fecha sin indicarlo.

## Portada conjunta

Crea una imagen original horizontal para acompañar el post, con proporción 1,91:1 y tamaño de referencia de 1200 × 627 píxeles. Comprueba las dimensiones del archivo final y adapta el encuadre si es necesario, conservando la composición y sin deformar la imagen. Representa las noticias mediante una sola escena imaginativa y coherente: relaciona sus protagonistas o símbolos mediante una acción o situación sencilla, sin dividir la imagen en viñetas ni convertirla en un collage de iconos. Deben reconocerse los temas sin sugerir como real una escena ficticia.

El estilo es una acuarela artesanal y delicada sobre papel crema cálido con textura visible, tonos suaves y azules apagados, con pequeños acentos cálidos. Busca una composición minimalista: agrupa las figuras y los objetos en una escena compacta, centrada o ligeramente desplazada, con mucho papel vacío alrededor. Evita primeros planos, fondos panorámicos cargados y elementos que se extiendan hasta los bordes. Sin texto, logotipos ni marcas de agua.

Antes de generar, inspecciona las tres imágenes de `assets/` como referencias de estilo y composición: un robot con un ave y una pantalla; un médico, un robot y una abeja; y un pequeño robot con un disco y una pantalla. Prioriza especialmente el espacio vacío y el tamaño contenido de la primera y la tercera, sin exigir que aparezcan sus personajes o motivos. Usa la herramienta de generación de imágenes disponible y comprueba visualmente que la portada reúne las noticias con claridad y conserva ese aire sencillo. Si ocupa demasiado el lienzo o resulta recargada, corrígela.

Entrega la imagen final directamente en el chat mediante la herramienta de generación de imágenes. Las imágenes de LinkedIn no se guardan en archivos locales ni en el repositorio y nunca se incorporan a Git o GitHub. La portada es para la publicación conjunta, no modifica las piezas de actualidad ni implica publicar.

## Formato

Sigue esta estructura, con párrafos separados y una viñeta breve por historia. Usa siempre el guion simple - como viñeta:

> Hoy en la actualidad de Nebula:
>
> - [Primera noticia, con contexto, detalle sugerente y mención pertinente.]
> - [Segunda noticia, con sus protagonistas o instituciones cuando corresponda.]
> - [Tercera noticia, explicada de forma clara y concreta.]
> - [Cuarta noticia, también cuando sea una guía práctica.]
>
> Las cuatro historias, en https://diarionebula.es/.
>
> #Tecnología #Ciencia #PeriodismoDigital #OpenToWork #BuscandoTrabajo #Periodista #Redactor #CienciaDeDatos

Adapta los hashtags temáticos a los asuntos reales del día, manteniendo los obligatorios del proyecto: `#OpenToWork`, `#BuscandoTrabajo`, `#Periodista`, `#Redactor` y `#CienciaDeDatos`. Usa solo unos pocos adicionales y evita emojis. Redacta en español coloquial, sencillo y periodístico; cada viñeta debe entenderse sin haber leído la pieza y despertar interés sin contarlo todo. No fuerces preguntas ni un tono promocional. Respeta las distinciones entre hechos, hipótesis, planes y afirmaciones atribuidas, así como las limitaciones de cada noticia.

## Menciones

Incluye siempre que sea posible menciones pertinentes de personas y organizaciones protagonistas en las viñetas: nombre de la persona y, cuando aporte contexto, su institución. Identifica y verifica sus perfiles; no fuerces menciones sin relación directa ni inventes cuentas. Comprueba los perfiles de LinkedIn antes de ofrecer enlaces; no inventes cuentas ni identificaciones. Entrega los nombres y los enlaces verificados de forma que el usuario pueda identificarlos, y aclara que debe seleccionarlos en el desplegable de LinkedIn para convertirlos en menciones reales. Si no puedes verificar algún perfil, omite su enlace o indica la incertidumbre.

Entrega una única versión lista para copiar dentro de un bloque de texto sin formato, para que los guiones iniciales sean caracteres visibles y se conserven al copiar; no uses una lista Markdown renderizada. Después, fuera del bloque, entrega una lista breve de perfiles para etiquetar cuando corresponda. Redactar el post no autoriza a publicarlo ni a modificar las noticias.
