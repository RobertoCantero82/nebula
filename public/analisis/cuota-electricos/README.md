# Cuota de turismos eléctricos en España

Serie mensual de enero de 2023 a octubre de 2026. Fuente: microdatos mensuales de matriculaciones de la DGT. Se cuentan registros con tipo 40 y estado nuevo N; entre ellos, se considera eléctrico puro el código de propulsión 2. El total incluye todas las tecnologías y puede contener categorías sin combustión, como hidrógeno. En noviembre ANFAC no entra en el entrenamiento por no disponer del fichero mensual DGT en la ruta habitual.

## Reproducir

Con Python 3, ejecutar `python modelo.py`; utiliza solo la biblioteca estándar y `serie_mensual.csv`, y genera la validación y resultados. El notebook `analisis.ipynb` ejecuta el mismo código desde esta carpeta. Para reconstruir la serie desde los ficheros oficiales, instalar `requests` y ejecutar `python preparar_datos.py` (descarga varios cientos de MB). Los datos oficiales se pueden revisar o corregir posteriormente.

La regresión se ajusta con los últimos 24 meses disponibles en cada origen. La prueba cubre noviembre de 2025 a octubre de 2026: para cada mes se predice con origen 12 meses antes. Referencia: la cuota del mismo mes un año antes. El cruce del 50 % es extrapolación lineal, no una predicción validada a ese horizonte; los vehículos sin combustión distintos del BEV pueden desplazar ligeramente el umbral exacto.
