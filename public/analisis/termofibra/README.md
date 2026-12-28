# TermoFibra: análisis de escenarios

Especial satírico del Día de los Inocentes. La fuente es la [CNMC, septiembre de 2026](https://cnmc.es/prensa/datos-septiembre-telecomunicaciones-20261113), que informa de unos 18,5 millones de líneas FTTH. El resto son supuestos y operaciones, no mediciones ni pronósticos.

## Reproducir

Abra `analisis_termofibra.ipynb` con Jupyter y un núcleo de Python 3; ejecute todas las celdas desde la carpeta que contiene el cuaderno. Solo utiliza bibliotecas estándar y escribe `escenarios.csv` en la carpeta actual. Cada fila usa una demanda fija supuesta de 4.000 kWh por vivienda en el periodo elegido. El archivo CSV es el resultado reproducible, no una muestra observada.

El caso central supone una línea por router, 10 W constantes, 120 días y una recuperación ficticia del 60 %. No se estiman pérdidas concretas, costes, electricidad auxiliar ni balance energético neto. El calor normalmente ya se libera en el edificio original; la propuesta es una ficción, no una recomendación.
