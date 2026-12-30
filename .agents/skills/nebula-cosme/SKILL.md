---
name: nebula-cosme
description: Proponer ideas de actualidad para Cosme, crear o editar su tira de tres viñetas e incorporarla al archivo de Nebula. Usar también para ideas inspiradas en Modo fácil.
---

# Cosme contra la actualidad

Adapta el alcance a lo que pida el usuario: ideas, creación, cambios o integración. Lee las instrucciones del proyecto y revisa `public/cosme/tiras.json`, `src/components/Cosme.astro` y varias tiras recientes para conservar el formato y evitar repetir chistes.

## Acceso al repositorio y continuidad del trabajo

En el PC de Roberto, el repositorio de trabajo de Nebula es `C:\Users\rober\OneDrive\Documentos\proyectos_datos\nebula`. La carpeta de un proyecto de ChatGPT puede ser distinta: no es otra copia de la web. Al comenzar una tarea que implique archivos de Nebula, comprueba el directorio real con `git -C "<ruta>" rev-parse --show-toplevel` y `git -C "<ruta>" status --short` antes de editar. Lee los AGENTS.md aplicables y utiliza la ruta real como directorio de trabajo en cada comando (workdir o equivalente). Si se trabaja en otro ordenador o checkout, verifica que corresponda a RobertoCantero82/nebula y utiliza ese checkout autorizado; no crees uno nuevo por defecto.

Si la sesión inicia fuera del repositorio o un comando está limitado por permisos, no des por imposible el trabajo: utiliza las herramientas de autorización puntual disponibles para la escritura o la red que precise el encargo. No desactives protecciones ni intentes eludir una denegación. Mientras se resuelve el permiso, continúa con las comprobaciones y prepara el contenido en una zona permitida si es necesario. Si una URL pública no abre en una herramienta, prueba otra vía permitida y verifica su procedencia; no pidas otra vez material que ya aparece en la ficha de Notion o en el encargo. Solo informa de un bloqueo cuando las alternativas permitidas no funcionen, explicando qué falta exactamente.

Cuando el encargo sea crear o editar una pieza, no des por terminada la tarea hasta comprobar que el archivo quedó en el repositorio real y que las validaciones pertinentes han pasado. No hagas commits, pushes ni despliegues sin autorización expresa; conserva los cambios del usuario y no manipules archivos ajenos al encargo. Si la hora editorial aún no ha llegado, distingue una compilación correcta de una ruta que todavía no debe generarse.

## Ideas del día

- Comprueba la fecha editorial en la zona horaria del usuario y consulta las piezas del día en `src/content/actualidad/`, incluida la guía con `categoria: hazlo-facil`. Si no existe una guía de ese día, identifica la más reciente e indica su fecha sin presentarla como noticia de hoy.
- Busca y verifica noticias recientes en fuentes fiables, dando prioridad a las originales. Distingue la fecha de publicación de la del hecho y no inventes actualidad. Relaciona cada propuesta con una noticia o pieza identificable.
- Por defecto, ofrece tres ideas distintas con fuente o ruta de la pieza, premisa, guion visual de tres momentos y remate. Incluye al menos una inspirada en Modo fácil cuando exista; recomienda una. Si el usuario pide elegir, espera su elección antes de crear la imagen. Si autoriza elegir y continuar, hazlo sin pausa.
- El humor debe ser claro, visual y cotidiano, con un giro final reconocible y fiel al hecho que lo inspira. Evita convertir una guía práctica en una noticia nueva o exagerar sus afirmaciones.

## Crea e integra la tira

- Antes de incorporar cualquier imagen al sitio o modificar el JSON, muestra al usuario la tira generada y espera su aprobación expresa. Guarda las propuestas en una ubicación de trabajo fuera de los recursos del sitio. Tras la aprobación, integra la imagen aprobada y realiza las comprobaciones; si solicita cambios, presenta la nueva versión y espera de nuevo su aprobación.

- La referencia visual principal y obligatoria es la primera tira, `public/imagenes/cosme/2026-11-23.png`: consúltala y proporciónala como imagen de referencia al generar. Mantén su paleta, textura, trazo y composición de viñeta. Todas las personas, animales, objetos, fondos y demás elementos deben compartir la estética de animación clásica de Cuphead.
- Cosme debe conservar siempre el aspecto de esa primera tira: pelo, gafas, rasgos faciales, bigote, perilla y proporciones reconocibles. Pueden variar sus expresiones, postura y vestuario según la historia, sin alterar su identidad. Comprueba su consistencia en los tres paneles.
- Cuenta el chiste visualmente y evita el texto siempre que sea posible; no dependas de carteles, diálogos ni rótulos para que se entienda. Incluye a otros personajes solo cuando la historia lo requiera.
- Usa la herramienta de generación de imágenes disponible y proporciona referencias existentes. Produce una sola imagen horizontal con tres paneles del mismo ancho, separados claramente y en orden de lectura, para que el recorte móvil funcione. Examina el resultado y corrige fallos visibles de continuidad, anatomía o comprensión.
- Guarda la imagen en `public/imagenes/cosme/`, normalmente como `AAAA-MM-DD.png`, y registra sus dimensiones reales. Antes de reemplazar una tira o registro de la misma fecha, comprueba el encargo y conserva las demás entregas.
- Añade o actualiza la entrada correspondiente en `public/cosme/tiras.json` conforme al formato existente: `fecha`, `imagen`, `ancho`, `alto` y `vinetas`, con exactamente tres descripciones alternativas claras de lo que sucede visualmente. Respeta cualquier campo de publicación y comportamiento que admita el componente.

## Comprueba

Verifica que el JSON se lea, que la fecha y la ruta sean correctas, que las dimensiones coincidan con el archivo y que haya tres descripciones. Comprueba visualmente la tira completa y el recorte de cada tercio para móvil. Ejecuta `npm run build` y confirma que la imagen y el JSON están incluidos en `dist/`. Informa de los archivos cambiados, las fuentes y cualquier comprobación que no se haya podido realizar. No hagas commit, push ni publiques salvo petición expresa.
