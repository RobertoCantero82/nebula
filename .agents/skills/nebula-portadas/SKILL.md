---
name: nebula-portadas
description: Crear o revisar portadas de artículos de Nebula y comprobar que respetan la identidad visual minimalista. Para noticias de Actualidad, aplicar sus reglas específicas de imagen real y derechos.
---

# Portadas de Nebula

Para crear o revisar la portada de un artículo, comienza por leer AGENTS.md y observar visualmente varias portadas de referencia, por ejemplo `public/imagenes/actualidad/energia-oscura-fuerza-fuerte-portada.png` y `public/imagenes/actualidad/alisio-1-satelite-canario-portada.png`.

La identidad de los artículos es una ilustración original en acuarela delicada sobre papel crema cálido con textura visible. Usa un formato horizontal, azules suaves y apagados, y pequeños acentos cálidos cuando sean útiles. La escena debe ser pequeña, compacta y centrada o ligeramente desplazada, con mucho papel vacío alrededor: el espacio negativo es esencial, no un fondo que haya que rellenar. Resume la idea con pocos elementos reconocibles y una composición simple. Evita primeros planos, escenas que llenen el lienzo, múltiples filas de objetos, fondos panorámicos detallados y elementos pegados a los bordes. No incluyas texto, logotipos ni marcas de agua.

Adapta el motivo a la petición del usuario sin perder el tamaño contenido de la escena. Antes de integrar la imagen, inspecciónala visualmente y compárala con las referencias en tamaño relativo del motivo, espacio vacío, textura y paleta. Si está recargada o llena el encuadre, vuelve a generarla o corrígela antes de entregarla. Usa la herramienta de generación de imágenes disponible y guarda la portada final en `public/imagenes/`, con un nombre descriptivo y la ruta declarada en `imagenPortada`. Comprueba su integración en el sitio y ejecuta la compilación cuando forme parte de un cambio de la web. No publiques ni despliegues sin petición explícita.

Las noticias de Actualidad tienen una regla diferente: usan imágenes reales pertinentes con derechos comprobados y crédito enlazado, conforme a AGENTS.md y a `nebula-actualidad`. No sustituyas esas imágenes por acuarelas, salvo instrucción expresa del usuario.
