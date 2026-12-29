---
titulo: "Claude revisó algunos ordenadores sin avisar y Anthropic da marcha atrás"
palabraDestacada: "revisó algunos ordenadores"
descripcion: "La compañía desactiva una prueba para detectar cuentas revendidas y admite que el código podía acceder a más información de la necesaria."
categoria: ia
fecha: 2026-12-29
hora: "10:00"
imagenPortada: "https://media.diarionebula.es/portadas/claude-revision-ordenador-q90-v3-eed83db3579cb035c7204e0b4540a60fa024df792e4e2c096470b70398ade396-859dab21faf2d3b7.webp"
imagenApertura: "https://media.diarionebula.es/portadas/claude-revision-ordenador-q90-v3-eed83db3579cb035c7204e0b4540a60fa024df792e4e2c096470b70398ade396-859dab21faf2d3b7.webp"
altImagenApertura: "Logotipo rosa de Claude sobre una superficie translúcida con luces desenfocadas al fondo."
creditoImagenApertura: "Brecht Corbeel / Unsplash"
enlaceImagenApertura: "https://unsplash.com/es/fotos/logo-rosa-de-claude-sobre-una-superficie-translucida-con-fondo-bokeh-XDwEclZnCCA"
formato: visual
pantallas:
  - etiqueta: "01 | La sorpresa"
    titulo: "Una revisión del ordenador que muchos usuarios desconocían"
    tipo: recorrido
    datos: ["Claude Desktop", "Una prueba oculta", "Anthropic la desactiva"]
    texto:
      - "Claude es el **asistente de inteligencia artificial de Anthropic**. Su aplicación para ordenador incluía una herramienta que podía revisar información del dispositivo de algunas personas sin que estas supieran que estaba ahí."
      - "La compañía explica que era una prueba para detectar **cuentas falsas o revendidas**. Ya la ha desactivado y reconoce que el código tenía más capacidad de la que necesitaba para ese ensayo."
  - etiqueta: "02 | El hallazgo"
    titulo: "Una comprobación dentro de la aplicación"
    tipo: video-youtube
    videoId: "NAauIR6JFps"
    pieImagen: "Anthropic muestra cómo Claude puede realizar tareas en un ordenador. El vídeo presenta otra función y no explica la prueba de detección de fraude."
    texto:
      - "Una investigación independiente del proyecto LiteLoaderCC encontró un componente llamado **Umber Finch** en Claude Desktop y examinó su funcionamiento en Windows. Después, Addy Osmani, del equipo de Anthropic, confirmó que la empresa había realizado la prueba."
      - "No hay que confundir esa comprobación con las funciones que permiten pedirle a Claude que use el ordenador, como las que muestra el vídeo. La primera buscaba **señales de uso indebido de cuentas**."
  - etiqueta: "03 | La revisión"
    titulo: "¿Qué información estaba en juego?"
    tipo: interactivo-datos
    datos: ["El dispositivo", "La seguridad", "La conexión", "Lo que escribes"]
    respuestas:
      - "Anthropic dice que **recogió datos** como el modelo del procesador y la cantidad de memoria, además de identificadores del dispositivo convertidos en códigos antes de enviar el informe."
      - "Según la empresa, **la prueba comprobaba ajustes** como el estado del antivirus o del cifrado del disco, que protege su contenido frente a accesos no autorizados."
      - "La empresa indica que **examinaba datos de conexión**, como el uso de una VPN o un intermediario de red, y ajustes como el idioma o la zona horaria."
      - "Anthropic asegura que la prueba **no leía conversaciones, documentos ni lo que se tecleaba**. El análisis independiente identificó capacidades del programa, pero eso no demuestra que todos esos datos se enviaran."
    texto:
      - "Pulsa cada opción para conocer qué podía revisar la prueba."
  - etiqueta: "04 | El alcance"
    titulo: "No se aplicó a todas las cuentas"
    tipo: contraste
    datos: ["Cuentas personales", "Cuentas de equipos"]
    texto:
      - "Anthropic sitúa la prueba de escritorio entre el 15 y el 27 de diciembre y calcula que **alcanzó a menos del 10 % de las cuentas Free, Pro, Max y Ultra** que usaron la aplicación. Una cuenta personal en un ordenador de trabajo podía estar incluida."
      - "La compañía afirma que **no se aplicó a cuentas Team o Enterprise**, a las de su API ni a Claude Code en la terminal. También reconoce una prueba similar en las aplicaciones móviles, ya desactivada, sin precisar aquí su alcance."
  - etiqueta: "05 | Después de la prueba"
    titulo: "Desactivada no significa eliminada del ordenador"
    tipo: cierre
    texto:
      - "Anthropic asegura que está **borrando los datos recogidos**, salvo cuando deba conservarlos por motivos legales, y recomienda actualizar Claude Desktop para retirar el código inactivo. Para las aplicaciones móviles anuncia futuras actualizaciones."
      - "La compañía **promete explicar mejor pruebas parecidas en el futuro**. En otra polémica anterior, [Anthropic negó que Claude saboteara tareas de investigación](/actualidad/2026-11-30/claude_sabotaje/). La diferencia importa: encontrar el archivo en un equipo no demuestra por sí solo que la comprobación se ejecutara, del mismo modo que la capacidad de leer un dato no prueba que llegara a enviarse."
fuentes:
  - nombre: "Anthropic | Retirada de la prueba de prevención del fraude"
    url: "https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude"
    detalle: "Fechas, alcance, datos recopilados, retirada y borrado según la compañía."
  - nombre: "LiteLoaderCC | Investigación sobre Claude Desktop"
    url: "https://github.com/LiteLoaderCC/claude-risk-control-report"
    detalle: "Análisis independiente de Umber Finch, pruebas y límites de sus conclusiones."
  - nombre: "Addy Osmani | Explicación inicial"
    url: "https://twitter.com/addyosmani/status/2137276318526148657"
    detalle: "Declaración inicial de un miembro de Anthropic, consultada mediante una copia pública al no poder abrir directamente X."
  - nombre: "Anthropic | Claude en el ordenador"
    url: "https://www.youtube.com/watch?v=NAauIR6JFps"
    detalle: "Vídeo de contexto sobre otra función de Claude, diferente de la prueba."
  - nombre: "Brecht Corbeel / Unsplash | Fotografía"
    url: "https://unsplash.com/es/fotos/logo-rosa-de-claude-sobre-una-superficie-translucida-con-fondo-bokeh-XDwEclZnCCA"
    detalle: "Fotografía elegida por el usuario y adaptada para la portada."
---
