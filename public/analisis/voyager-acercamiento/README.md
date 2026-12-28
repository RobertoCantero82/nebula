# Voyager 1: un viaje, dos distancias

Categoría: EDA (análisis exploratorio de datos). Corte: 16 de noviembre de 2026 a las 00:00 UTC.

## Resultado

En las efemérides geométricas de NASA/JPL Horizons, la separación Tierra–Voyager 1 disminuye durante unos 93,5 días de 2026 (20 de enero–24 de abril). Se reduce 40,7 millones de kilómetros mientras la distancia al Sol aumenta 136,4 millones. La explicación se comprueba separando las contribuciones de velocidad de la Tierra y la sonda sobre la línea que las une.

## Reproducción

Python 3.10 o posterior; ejecución comprobada con Python 3.12. Solo biblioteca estándar: sin instalaciones ni acceso a internet para reproducir los archivos conservados.

1. Abre una terminal en esta carpeta.
2. Ejecuta: python ejecutar_notebook.py
3. Consulta analisis_voyager_acercamiento.ipynb, su versión HTML y resultados/resumen.json.

También puedes abrir el notebook en Jupyter y ejecutar todas las celdas, con esta carpeta como directorio de trabajo. Para consultar de nuevo la fuente, usa python descargar_datos.py; al actualizar Horizons sus soluciones podrían cambiar. Los cuatro JSON originales permiten reproducir esta versión concreta. analisis.py contiene los mismos cálculos, separados de la descarga.

## Datos y calidad

- 17.969 instantes diarios para cada referencia, del 06-09-1977 al 16-11-2026.
- 7.657 instantes horarios de 2026.
- Consulta independiente de la Tierra respecto al Sol para comprobar posiciones y velocidades.
- Sin filas duplicadas, fechas desalineadas, huecos diarios ni valores no finitos.
- Reconstrucción del movimiento relativo comprobada; diferencia con la derivada numérica inferior a 0,002 km/s.
- Diferencia entre límites diarios y horarios: unos 3,1 y 1,0 minutos.
- 36 años completos 1990–2025 con acercamiento, entre 93 y 94 muestreos diarios negativos por año.

## Limitaciones

Son efemérides calculadas, no mediciones diarias independientes. Horizons describe 1977–1980 como una reconstrucción aproximada por tramos; desde 1981 emplea un ajuste de 2022 sobre seguimiento de 1981–1992 prolongado mediante cálculo orbital. No publico una incertidumbre de distancia que la fuente no ofrece. Las fechas interpoladas y los segundos que aparecen en el JSON son precisión de cálculo, no exactitud física demostrada. Redondeo los resultados editoriales.

Uso distancias geométricas simultáneas entre centros de cuerpos, sin correcciones por tiempo de viaje de la luz. Distancia/c sirve como equivalencia aproximada, no como medida real del retardo de una comunicación. 2026 no es un año completo y se presenta separado de la comparación histórica. No produzco predicciones propias ni una fecha de fin de misión.

## Entrega para la web

El paquete contiene una carpeta nebula con el artículo en src/content/articulos, la portada en public/imagenes y las copias públicas reproducibles en public/analisis/voyager-acercamiento. Copia su contenido sobre tu carpeta local de la web. La carpeta _repos_nebula/voyager-acercamiento contiene el proyecto analítico. Ningún archivo se ha colocado en las carpetas finales porque esta sesión no tiene permiso de escritura en ellas.

El artículo tiene 713 palabras editoriales, sin contar metadatos, código, controles y fuentes. Incluye gráfico SVG generado mediante código, selector de fechas, tabla alternativa, foco visible y funcionamiento sin JavaScript. La portada es una ilustración editorial generada con IA; no representa escalas o posiciones reales.

La URL del post de LinkedIn corresponde a la ruta prevista tras tu publicación; todavía no se ha publicado esta entrega. NASA y NASA Jet Propulsion Laboratory tienen páginas verificadas en LinkedIn; los enlaces no crean etiquetas automáticas.

## Validación web

Compilación correcta en una copia aislada del sitio (69 páginas). Interacción comprobada en Chromium sin errores JavaScript, cambio de fecha por teclado, foco visible y sin desbordamiento horizontal en 320 y 390 píxeles. Los resultados de la comprobación se conservan en resultados/verificacion_web.json. No se modifica ni publica la web original.

## Descargar los archivos conservados en Cloudflare

Si trabajas con una copia del repositorio o descargas el cuaderno por separado, guarda estos archivos en sus rutas originales relativas a esta carpeta antes de ejecutar el análisis. Son copias byte a byte de los archivos que se publicaron; no es una nueva consulta a las fuentes.

- [`datos/comparacion_diaria.csv`](https://media.diarionebula.es/analisis/voyager-acercamiento/datos/1ba34c28bab6330afc7bca8474fc6367974b46557e80f3b7a87aa9d55d96183a/comparacion_diaria.csv) (2.130.694 bytes, SHA-256 `1ba34c28bab6330afc7bca8474fc6367974b46557e80f3b7a87aa9d55d96183a`).
- [`datos/voyager_sol_diario.csv`](https://media.diarionebula.es/analisis/voyager-acercamiento/datos/543017733f3fd594c75a717e0790a73de55ce6f03cd1db6813275f8584dfe030/voyager_sol_diario.csv) (3.699.798 bytes, SHA-256 `543017733f3fd594c75a717e0790a73de55ce6f03cd1db6813275f8584dfe030`).
- [`datos/voyager_tierra_2026_horario.csv`](https://media.diarionebula.es/analisis/voyager-acercamiento/datos/de7bca950e06ed894f1d6d33cfdb37fb0c5d6047d0d590a1de5101540a0d8607/voyager_tierra_2026_horario.csv) (1.652.916 bytes, SHA-256 `de7bca950e06ed894f1d6d33cfdb37fb0c5d6047d0d590a1de5101540a0d8607`).
- [`datos/voyager_tierra_diario.csv`](https://media.diarionebula.es/analisis/voyager-acercamiento/datos/f10be50f74d290ca90c56758a8c45079155298f077505f9f33a943286a85be43/voyager_tierra_diario.csv) (3.691.687 bytes, SHA-256 `f10be50f74d290ca90c56758a8c45079155298f077505f9f33a943286a85be43`).
- [`fuentes/horizons_sol.json`](https://media.diarionebula.es/analisis/voyager-acercamiento/fuentes/052a653aeeb990451f760b586fa712bcda26ca82fe294fc432a1550f6a206022/horizons_sol.json) (6.208.307 bytes, SHA-256 `052a653aeeb990451f760b586fa712bcda26ca82fe294fc432a1550f6a206022`).
- [`fuentes/horizons_tierra_2026_horario.json`](https://media.diarionebula.es/analisis/voyager-acercamiento/fuentes/0e12f3821a618a2ad29c478c3982aa73ae57ce20a333fda5c6a5848f757f5fd6/horizons_tierra_2026_horario.json) (2.650.665 bytes, SHA-256 `0e12f3821a618a2ad29c478c3982aa73ae57ce20a333fda5c6a5848f757f5fd6`).
- [`fuentes/horizons_tierra.json`](https://media.diarionebula.es/analisis/voyager-acercamiento/fuentes/7f5c2c48d7e17ae7469ddf86affd896ea53fb064c03c0e840b10111b7023ad80/horizons_tierra.json) (6.208.307 bytes, SHA-256 `7f5c2c48d7e17ae7469ddf86affd896ea53fb064c03c0e840b10111b7023ad80`).
