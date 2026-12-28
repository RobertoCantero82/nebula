---
titulo: "Una IA mejora las resonancias cerebrales, pero aún tiene una prueba pendiente"
palabraDestacada: "mejora las resonancias cerebrales"
descripcion: "Un equipo liderado desde la UPV ha desarrollado CAHAL para facilitar el análisis de imágenes de baja resolución y reducir el riesgo de alterar lo que muestran."
categoria: ia
fecha: 2026-12-28
hora: "09:00"
imagenPortada: "https://media.diarionebula.es/portadas/cahal-resonancias-cerebrales-q90-v3-f1448b1c03af749b2e80adb3923006a48295d088466f2980c9b068dffa5592f4-69a5ace601bb3c19.webp"
imagenApertura: "https://media.diarionebula.es/portadas/cahal-resonancias-cerebrales-q90-v3-f1448b1c03af749b2e80adb3923006a48295d088466f2980c9b068dffa5592f4-69a5ace601bb3c19.webp"
altImagenApertura: "Representación de un cerebro con líneas azules luminosas sobre un fondo oscuro."
creditoImagenApertura: "Shubham Dhage / Unsplash"
enlaceImagenApertura: "https://unsplash.com/photos/a-brain-displayed-with-glowing-blue-lines-2sz-3NrmZYU"
formato: visual
pantallas:
  - etiqueta: "01 | El problema"
    titulo: "Una imagen más nítida no siempre cuenta la verdad"
    tipo: recorrido
    datos: ["Una resonancia", "Menos detalle", "Una ayuda con IA"]
    texto:
      - "Una resonancia magnética hace **imágenes del interior del cerebro**. A veces esas imágenes no son lo bastante claras y cuesta distinguir sus partes. Eso también dificulta el trabajo de los programas que las analizan."
      - "Un equipo internacional liderado desde la Universitat Politècnica de València ha desarrollado **CAHAL**, una herramienta de inteligencia artificial que intenta **mejorar esas imágenes** conservando la información original."
  - etiqueta: "02 | La prueba"
    titulo: "Una mejora que se puede medir"
    tipo: video-youtube
    videoId: "THoHGjh1KCI"
    pieImagen: "El Hospital Ramón y Cajal explica el papel de la resonancia magnética en el diagnóstico de la esclerosis múltiple. El vídeo aporta contexto y no trata el estudio de CAHAL."
    texto:
      - "En un trabajo publicado en la revista científica *Medical Image Analysis*, **los investigadores evaluaron CAHAL con resonancias** cuya resolución habían reducido artificialmente. Después utilizaron las imágenes en un sistema automático que distingue entre personas sin deterioro cognitivo y pacientes con alzhéimer."
      - "Para comprobarlo, **los investigadores usaron una escala que va de 0 a 1**: cuanto más se acerca a 1, mejor distingue el programa entre los dos grupos. En esta prueba, el resultado pasó de 0,66 a 0,93 después de mejorar las imágenes. Con las imágenes originales, más detalladas, fue de 0,96. Esto no significa que el programa acierte el 93 % de los diagnósticos."
  - etiqueta: "03 | Cuatro claves"
    titulo: "¿Qué intenta conservar la herramienta?"
    tipo: interactivo-datos
    datos: ["Los detalles", "La forma", "El hipocampo", "Las lesiones"]
    respuestas:
      - "CAHAL procesa **imágenes con poca resolución** para ayudar a distinguir mejor estructuras que después otros programas necesitan medir."
      - "El **objetivo** es que la mejora respete la anatomía del paciente. Una imagen más nítida puede ser engañosa si cambia las formas reales."
      - "Esta zona del cerebro es relevante para estudiar el **alzhéimer**. En las pruebas de la versión preliminar, CAHAL conservó mejor su volumen que uno de los métodos generativos comparados."
      - "En pruebas sobre imágenes relacionadas con la **esclerosis múltiple**, el trabajo examinó si el procesamiento conservaba lesiones en lugar de borrarlas o inventar otras."
    texto:
      - "Pulsa cada opción para conocer las claves de la investigación."
  - etiqueta: "04 | El contexto"
    titulo: "La nitidez también puede engañar"
    tipo: contraste
    datos: ["El riesgo de inventar", "Otro reto con imágenes"]
    texto:
      - "Algunas herramientas de IA pueden **añadir detalles** que no existen o **cambiar la forma de partes del cerebro**. Aunque la imagen parezca más clara, esos cambios podrían llevar a hacer mediciones equivocadas."
      - "En otra investigación del mismo grupo de la UPV, los autores exploran **cómo generar distintos tipos de resonancia**. Son herramientas para tareas diferentes, pero comparten un reto: comprobar que la imagen procesada conserva la información necesaria para su uso."
  - etiqueta: "05 | El matiz"
    titulo: "Todavía falta comprobarlo en más condiciones"
    tipo: cierre
    texto:
      - "Los resultados son prometedores, pero **CAHAL no diagnostica por sí sola el alzhéimer**. En la prueba descrita, mejoró las imágenes que se entregaron a otro sistema de análisis."
      - "Además, los autores señalan en la versión preliminar una limitación importante: las evaluaciones cuantitativas emplearon imágenes degradadas de forma artificial. Antes de llevar el método a la práctica clínica necesitan comprobarlo con **pares de imágenes clínicas reales** de distinta resolución y en otro centro."
fuentes:
  - nombre: "Medical Image Analysis | Estudio de CAHAL"
    url: "https://doi.org/10.1016/j.media.2026.104406"
    detalle: "Estudio publicado sobre el método y su evaluación."
  - nombre: "Morell-Ortega y colaboradores | Versión preliminar de CAHAL"
    url: "https://arxiv.org/html/2604.18781"
    detalle: "Versión preliminar con detalles de las cifras y limitaciones, que puede diferir de la versión publicada."
  - nombre: "UPV | Otra investigación sobre resonancias"
    url: "https://www.upv.es/noticias-upv/noticia-15530-mejora-la-expl-es.html"
    detalle: "Contexto sobre otra línea de trabajo del equipo."
  - nombre: "Hospital Ramón y Cajal | Resonancia magnética y esclerosis múltiple"
    url: "https://www.youtube.com/watch?v=THoHGjh1KCI"
    detalle: "Vídeo sobre el uso de la resonancia magnética en el diagnóstico de la esclerosis múltiple."
  - nombre: "Unsplash | Imagen de Shubham Dhage"
    url: "https://unsplash.com/photos/a-brain-displayed-with-glowing-blue-lines-2sz-3NrmZYU"
    detalle: "Imagen de portada y apertura."
---
