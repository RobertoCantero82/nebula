---
titulo: "Claude encuentra una nueva forma de atacar la seguridad del futuro. Llevarla a la práctica es otra historia"
palabraDestacada: "seguridad del futuro"
descripcion: "Anthropic presenta un método matemático relacionado con dos herramientas de seguridad digital. Qué ha descubierto y por qué todavía no permite romperlas."
categoria: ia
fecha: 2026-12-01
hora: "09:00"
imagenPortada: "https://media.diarionebula.es/historico/portadas/claude_cifrado_poscuantico_portada-q90-v2-7251fe90a7e5476af9662f64b05867e4a2d2470a90ee3c7ac7a4072373f670d8.webp"
fondoPortada: "secreto"
mostrarCifraInterior: false
formato: visual
pantallas:
  - etiqueta: "01 | El hallazgo"
    titulo: "Claude ha encontrado una vía de ataque donde buscamos protección para el futuro."
    tipo: recorrido
    datos: ["Proteger nuestros datos", "Buscar puntos débiles", "Comprobar el alcance"]
    texto:
      - "**Anthropic, la empresa que desarrolla Claude, ha publicado cuatro trabajos matemáticos**. Según su documentación, los resultados los descubrió un modelo interno de investigación de esta inteligencia artificial."
      - "Uno describe un nuevo método para resolver problemas matemáticos relacionados con dos herramientas de seguridad digital. **Es un resultado teórico: no demuestra que Claude pueda entrar en tus cuentas o leer tus mensajes.**"
  - etiqueta: "02 | La seguridad del futuro"
    titulo: "¿Por qué necesitamos otras formas de proteger la información?"
    tipo: video-youtube
    videoId: "5kBHBCKoUTQ"
    pieImagen: "Vídeo elegido para acompañar la noticia. El hallazgo descrito es matemático y no un ataque práctico a los sistemas actuales."
    texto:
      - "**Cifrar consiste en transformar un mensaje para que solo pueda leerlo quien tenga la clave adecuada**, un dato que permite recuperar su contenido. Algunos sistemas actuales podrían volverse vulnerables ante futuros ordenadores cuánticos suficientemente potentes: máquinas que aprovechan propiedades de la física para resolver ciertos problemas de otra manera."
      - "Por eso se desarrolla la **criptografía poscuántica**: métodos pensados para resistir también esos ataques. Pueden funcionar en ordenadores normales. En 2024, el NIST, el organismo estadounidense que establece estándares técnicos, aprobó sus primeras normas para utilizarlos."
  - etiqueta: "03 | Cuatro conceptos claros"
    titulo: "Ocultar un mensaje y comprobar quién lo envía son tareas distintas."
    tipo: interactivo-datos
    datos: ["La clave compartida", "La firma digital", "Las retículas", "El papel de Claude"]
    respuestas:
      - "ML-KEM ayuda a dos equipos a establecer una clave secreta compartida a través de una red pública. Después, esa clave puede utilizarse para cifrar la comunicación. No es el nombre de una contraseña que tengas que memorizar."
      - "ML-DSA permite crear y comprobar firmas digitales. Sirven para verificar que unos datos proceden del poseedor de una clave y que no se han modificado. Firmar no oculta el contenido: esa es una función distinta."
      - "Ambos métodos se apoyan en retículas: conjuntos de puntos ordenados que pueden tener muchas dimensiones. Su seguridad depende de que ciertos problemas con esos puntos resulten extremadamente difíciles de resolver. El nuevo trabajo estudia cómo atacar algunos de esos problemas."
      - "Anthropic atribuye los descubrimientos a un modelo interno de Claude y publica comprobaciones matemáticas escritas con ayuda de IA en Lean 4, una herramienta que revisa los pasos de una demostración. Comprobar una demostración no equivale a ejecutar un ataque real."
    texto:
      - "**Pulsa cada opción** para entender qué protege cada herramienta, en qué se basa y qué aporta la inteligencia artificial."
  - etiqueta: "04 | Teoría y práctica"
    titulo: "Encontrar un método nuevo no significa poder utilizarlo."
    tipo: contraste
    datos: ["Una nueva vía matemática", "Un ataque todavía impracticable"]
    texto:
      - "El CIRG, un grupo de especialistas en criptografía que ha revisado los resultados, explica que **el método necesitaría muchísimos más cálculos que los mejores ataques conocidos**, que ya están fuera de nuestro alcance práctico. Además, exige computación cuántica a gran escala."
      - "Su ventaja aparece al imaginar que estos problemas crecen de una forma concreta: el esfuerzo para atacarlos aumentaría más despacio de lo que se creía. **Eso no lo convierte en un método más rápido para las versiones que se utilizan hoy.**"
  - etiqueta: "05 | Lo que cambia"
    titulo: "La tarea ahora es estudiar hasta dónde puede llegar esta vía."
    tipo: cierre
    texto:
      - "Los especialistas creen razonable que el método mejore, pero **todavía no saben si esas mejoras permitirán atacar los sistemas actuales con menos recursos**. Esa es la pregunta pendiente."
      - "El CIRG recomienda **seguir avanzando hacia la seguridad poscuántica** y preparar sistemas que permitan sustituir un método si aparece una debilidad. El hallazgo abre una línea de investigación; no demuestra que las protecciones actuales hayan dejado de funcionar."
fuentes:
  - nombre: "Anthropic | Cuatro trabajos sobre retículas y sus comprobaciones matemáticas"
    url: "https://github.com/anthropics/formal-math/tree/main/lattices"
    detalle: "Fuente primaria. La documentación atribuye los resultados a un modelo interno de Claude y explica el uso de Lean 4. Advierte de que los métodos no son prácticos para las versiones de ML-KEM y ML-DSA. La formalización también declara sus límites; no se ha ejecutado como parte de esta noticia."
  - nombre: "CIRG | Evaluación inicial de los resultados de Anthropic"
    url: "https://cirg.org/statements/1/"
    detalle: "30 de noviembre de 2026. Fuente primaria de los especialistas que revisaron los resultados: alcance teórico, coste del ataque, incertidumbres y recomendación de continuar la transición poscuántica. Es una evaluación inicial."
  - nombre: "NIST | Primeros estándares definitivos de criptografía poscuántica"
    url: "https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards"
    detalle: "13 de agosto de 2024. Fuente primaria para la finalidad de la criptografía poscuántica y las funciones de ML-KEM y ML-DSA."
  - nombre: "Xataka | Noticia de partida"
    url: "https://www.xataka.com/robotica-e-ia/anthropic-ha-desvelado-su-hallazgo-claude-ha-descubierto-ataque-teorico-fundamentos-dos-estandares-poscuanticos"
    detalle: "Actualizada el 1 de diciembre de 2026. La información técnica se ha contrastado con la documentación de Anthropic, el CIRG y el NIST."
  - nombre: "YouTube | Vídeo elegido para esta noticia"
    url: "https://www.youtube.com/watch?v=5kBHBCKoUTQ"
    detalle: "Vídeo facilitado por el editor e integrado en la segunda pantalla. No se ha podido verificar su reproducción ni consultar sus metadatos; no se utiliza como fuente de las afirmaciones del texto."
---
