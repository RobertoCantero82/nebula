---
titulo: "¿Más de la mitad de las muertes en la alta velocidad mundial ocurrieron en España? Depende de una frontera"
descripcion: "La misma cuenta sitúa a España entre el 34,8 % y el 72,8 % según qué entendamos por accidente de alta velocidad."
tema: "SOCIEDAD"
categoriaClub: extra
fecha: 2026-11-05
imagenPortada: "https://media.diarionebula.es/historico/portadas/accidentes_alta_velocidad_portada-q90-v2-a49fa0f7ae1421cfabf9952bc186a5edb26af3caff67495c0f97f1f1a4344f9f.webp"
cifraDestacada: "47,6 %"
etiquetaCifra: "con el criterio más amplio"
textoContinuo: "El análisis de 15 accidentes desmiente la cifra más repetida: España no concentra más de la mitad de las muertes"
metodologia: "EDA documental de 15 accidentes mortales con trenes de alta velocidad implicados, publicados por Verificat y contrastados con informes oficiales y fuentes enlazadas. Comparo cuatro criterios de inclusión y pruebo por separado el efecto de Angrois. No existe un registro mundial único y los datos de Adamuz y Urda siguen sujetos a revisión."
---

**[Una división puede estar bien hecha y dar una respuesta engañosa.](/articulos/algoritmos-prision-michigan/)** En los últimos días, varias voces han asegurado que España concentra más de la mitad, incluso siete de cada diez, de las muertes ocurridas en accidentes de alta velocidad en todo el mundo. La afirmación parece fácil de comprobar: contamos, sumamos y dividimos. Pero antes hay que responder algo bastante menos sencillo. ¿Qué es exactamente un accidente de alta velocidad?

La pregunta merece cuidado. Detrás de cada fila de este análisis hay personas fallecidas, familias y accidentes con circunstancias distintas. Esto no es una clasificación de países ni permite repartir culpas. Es una comprobación de una cifra que ha entrado en el debate público.

[Alberto Núñez Feijóo](https://www.mediasetinfinity.es/programas-tv/el-programa-de-ana-rosa/2026/top-videos/feijoo-entrevista-completa-radiografia-problemas-espana-40_020481296/player/) habló de más del 70 % de las defunciones mundiales. Gabriel Rufián dijo que siete de cada diez personas fallecidas en la alta velocidad murieron en España. Una [verificación posterior](https://www.verificat.cat/es/dato-70-por-ciento-muertes-alta-velocidad-mundo-espana/) encontró **195 muertes en España y 410 en el mundo** desde 1964.

La división da **47,6 %**. Es una proporción enorme, muy cerca de la mitad, pero no la supera.

<figure class="grafico-escenarios-av">
  <figcaption><strong>Una misma afirmación produce cuatro porcentajes</strong><br>Parte de los fallecidos contabilizados que corresponde a España, según el criterio elegido.</figcaption>
  <div class="escenarios-av" role="img" aria-label="España representa el 47,6 por ciento con el criterio amplio, el 54,3 por ciento en nueve siniestros principales, el 70,1 por ciento desde el año 2000 y el 72,8 por ciento solo en líneas de alta velocidad en servicio comercial">
    <div><span>Criterio amplio</span><i><b style="width:59.5%"></b><em style="left:62.5%"></em></i><strong>47,6 %</strong></div>
    <div><span>Nueve grandes siniestros</span><i><b style="width:67.9%"></b><em style="left:62.5%"></em></i><strong>54,3 %</strong></div>
    <div><span>Desde el año 2000</span><i><b style="width:87.6%"></b><em style="left:62.5%"></em></i><strong>70,1 %</strong></div>
    <div><span>Solo líneas AV en servicio</span><i><b style="width:91%"></b><em style="left:62.5%"></em></i><strong>72,8 %</strong></div>
  </div>
  <p class="grafico-nota">La marca vertical señala el 50 %. La escala llega al 80 % para que las cuatro barras sean comparables.</p>
</figure>

## Cuatro cuentas correctas para cuatro preguntas distintas

El recuento amplio incluye quince accidentes en los que estuvo implicado un tren de alta velocidad. Algunos sucedieron en vías convencionales, otros durante pruebas y uno fue un incendio provocado dentro de un tren japonés. También incorpora Angrois, el accidente de 2013 en el que murieron 80 personas.

El Alvia de Angrois podía circular a 250 kilómetros por hora y la Agencia Ferroviaria Europea lo describió como tren de alta velocidad. Sin embargo, descarriló en una curva limitada a 80, después de abandonar el tramo de altas prestaciones. Incluirlo es defendible. Excluirlo también, si la pregunta se limita a accidentes ocurridos dentro de líneas de alta velocidad.

**Elige una definición y observa cómo cambia la respuesta.**

<section class="criterios-av" id="criterios-av" aria-labelledby="criterios-av-titulo">
  <h3 id="criterios-av-titulo">¿Qué debe contar como alta velocidad?</h3>
  <div class="criterios-av__botones" role="group" aria-label="Criterio de inclusión">
    <button type="button" data-criterio="amplio" aria-pressed="true">Cualquier tren AV</button>
    <button type="button" data-criterio="principales" aria-pressed="false">Nueve grandes siniestros</button>
    <button type="button" data-criterio="desde2000" aria-pressed="false">Desde el año 2000</button>
    <button type="button" data-criterio="linea" aria-pressed="false">Solo líneas AV en servicio</button>
  </div>
  <div class="criterios-av__resultado" aria-live="polite">
    <strong id="criterios-av-porcentaje">47,6 %</strong>
    <span>de los fallecidos contabilizados murieron en España</span>
    <i><b id="criterios-av-barra" style="width:47.6%"></b></i>
  </div>
  <p id="criterios-av-lectura">195 de 410 fallecidos. Incluye trenes de alta velocidad en vías convencionales, pruebas y Angrois.</p>
  <small>Son fallecidos, no todas las víctimas. Los heridos no están publicados de forma homogénea para todos los casos.</small>
</section>

La selección de nueve grandes siniestros utilizada por [*El País*](https://elpais.com/internacional/2026-11-01/espana-concentra-el-54-de-las-victimas-mortales-en-los-accidentes-de-la-historia-de-la-alta-velocidad.html) deja el porcentaje en **54,3 %**. Si empezamos a contar en el año 2000, alcanza el **70,1 %**. Y si exigimos que el accidente suceda en una línea de alta velocidad abierta al servicio comercial, España suma 115 de 158 fallecidos: **72,8 %**. Este último criterio deja fuera Angrois, pero también muchos accidentes extranjeros ocurridos en vías normales.

Ninguna calculadora está fallando. **Ha cambiado el denominador**, la cantidad total con la que comparo España.

## Angrois mueve casi trece puntos

El caso gallego demuestra la fragilidad del titular. Si retiro únicamente Angrois del recuento amplio, España pasa de 195 a 115 fallecidos. El total mundial baja de 410 a 330 y el porcentaje español cae al **34,8 %**.

No es una razón para borrar aquel accidente. Es una [prueba de sensibilidad](/articulos/colegios-oscuridad-horario-verano/): permite medir cuánto depende la conclusión de una sola decisión discutible. Si una frase cambia de verdadera a falsa al mover una fila, necesita explicar esa fila.

También hay otro problema. «Víctimas» puede significar fallecidos y heridos. Las declaraciones y los cálculos publicados comparan muertes. No existe una cifra mundial homogénea de heridos para los mismos quince casos, así que llamar víctimas a ese resultado ensancha lo que realmente puedo saber.

## Una suma histórica no mide el riesgo de viajar

Los cinco accidentes más graves concentran el **89,3 %** de todas las muertes del recuento amplio. Dos años con tragedias excepcionales pueden transformar el porcentaje de un país sin decirnos cuántos viajes se realizaron de forma segura entre medias.

Para comparar la seguridad de las redes harían falta tasas por viajeros-kilómetro: algo parecido a contar incidentes no solo por país, sino por cada millón de kilómetros recorridos por sus pasajeros. La Agencia Ferroviaria Europea utiliza esa clase de medidas en sus [informes de seguridad](https://www.era.europa.eu/system/files/2024-06/Report%20on%20Railway%20Safety%20and%20Interoperability%20in%20the%20EU%202024.pdf), pero no existe una serie mundial equivalente y separada para toda la alta velocidad.

Así que la respuesta honesta tiene dos partes. **España carga con una proporción extraordinariamente alta de las muertes contabilizadas.** Pero «más de la mitad» no es una verdad universal: resulta falso con el criterio amplio, verdadero con otras selecciones y alcanza el 70 % cuando se cambia el periodo o la definición.

La cifra no solo cuenta accidentes. También cuenta dónde decidimos colocar la frontera.

<figure class="grafico-concentracion-av">
  <figcaption><strong>Cinco accidentes concentran nueve de cada diez muertes del recuento</strong><br>Distribución de los 410 fallecidos incluidos en el criterio amplio.</figcaption>
  <div class="concentracion-av__barra" role="img" aria-label="Los cinco accidentes con más fallecidos concentran el 89,3 por ciento y los otros diez accidentes el 10,7 por ciento">
    <span style="width:89.3%"><b>89,3 %</b></span><i style="width:10.7%"><b>10,7 %</b></i>
  </div>
  <div class="concentracion-av__leyenda"><span><i></i>Cinco accidentes más mortales</span><span><i></i>Otros diez</span></div>
  <p class="grafico-nota">La concentración explica por qué uno o dos siniestros pueden transformar el porcentaje de un país sin medir el riesgo de cada viaje.</p>
</figure>

## Fuentes y análisis

- [Definición europea de servicios de alta velocidad](https://www.era.europa.eu/era-railway-terminology-collection/highspeedpassengerservices/term/sera_eu_transport).
- [Verificat: origen y comprobación de la afirmación](https://www.verificat.cat/es/dato-70-por-ciento-muertes-alta-velocidad-mundo-espana/).
- [Cronología contrastada de accidentes e informes](https://trainsnews.com/rail-accidents).
- [Notebook ejecutado](/analisis/accidentes-alta-velocidad/analisis_accidentes_alta_velocidad.ipynb), [datos utilizados](/analisis/accidentes-alta-velocidad/accidentes_alta_velocidad.csv), [resultados por criterio](/analisis/accidentes-alta-velocidad/resumen_escenarios.csv) y [guía de reproducción](/analisis/accidentes-alta-velocidad/README.md).

<style>
.criterios-av{margin:2rem 0;padding:clamp(1rem,4vw,1.6rem);border:1px solid #c7d3f4;border-radius:16px;background:#f5f7fd;color:#24304a}.criterios-av h3{margin-top:0}.criterios-av__botones{display:flex;gap:.6rem;flex-wrap:wrap}.criterios-av__botones button{font:inherit;padding:.62rem .9rem;border:1px solid #446ddf;border-radius:999px;background:#fff;color:#274ba9;cursor:pointer}.criterios-av__botones button[aria-pressed="true"]{background:#446ddf;color:#fff}.criterios-av__botones button:focus-visible{outline:3px solid #c58a2b;outline-offset:3px}.criterios-av__resultado{display:grid;grid-template-columns:auto 1fr;gap:.25rem .8rem;align-items:baseline;margin:1.5rem 0 .9rem}.criterios-av__resultado strong{font-size:clamp(2rem,8vw,3.5rem);color:#3157bd}.criterios-av__resultado span{line-height:1.35}.criterios-av__resultado i{grid-column:1/-1;display:block;overflow:hidden;height:14px;border-radius:10px;background:#dfe5f5}.criterios-av__resultado b{display:block;height:100%;border-radius:inherit;background:#446ddf;transition:width .35s ease}.criterios-av p{margin:.8rem 0}.criterios-av small{display:block;line-height:1.45;color:#596477}@media(prefers-reduced-motion:reduce){.criterios-av__resultado b{transition:none}}
.grafico-escenarios-av,.grafico-concentracion-av{margin:2.2rem 0;padding:clamp(1.1rem,4vw,1.7rem);border:1px solid #c7d3f4;border-radius:18px;background:#f5f7fd;box-shadow:0 8px 24px rgba(40,66,125,.06)}.grafico-escenarios-av figcaption,.grafico-concentracion-av figcaption{margin-bottom:1.25rem;line-height:1.5}.escenarios-av{display:grid;gap:1rem}.escenarios-av>div{display:grid;grid-template-columns:minmax(155px,220px) 1fr 64px;gap:.8rem;align-items:center}.escenarios-av span{font-size:.86em}.escenarios-av>div>i{position:relative;display:block;height:16px;border-radius:10px;background:#e1e6f1}.escenarios-av>div>i b{display:block;height:100%;border-radius:inherit;background:#446ddf}.escenarios-av>div>i em{position:absolute;top:-4px;bottom:-4px;width:2px;background:#c58a2b}.escenarios-av>div>strong{font-size:.9em;color:#3157bd;white-space:nowrap}.grafico-nota{margin:1rem 0 0;font-size:.78em;line-height:1.45;color:#596477}.concentracion-av__barra{display:flex;overflow:hidden;height:48px;border-radius:12px;background:#e1e6f1}.concentracion-av__barra span,.concentracion-av__barra>i{display:flex;align-items:center;justify-content:center;font-style:normal}.concentracion-av__barra span{background:#446ddf;color:#fff}.concentracion-av__barra>i{background:#cfd5df;color:#354052}.concentracion-av__barra b{font-size:.82em}.concentracion-av__leyenda{display:flex;gap:1.2rem;flex-wrap:wrap;margin-top:.8rem;font-size:.8em;color:#596477}.concentracion-av__leyenda span{display:flex;align-items:center;gap:.35rem}.concentracion-av__leyenda i{display:inline-block;width:.7rem;height:.7rem;border-radius:50%;background:#446ddf}.concentracion-av__leyenda span:last-child i{background:#cfd5df}@media(max-width:620px){.grafico-escenarios-av,.grafico-concentracion-av{border-radius:14px}.escenarios-av>div{grid-template-columns:1fr auto;gap:.35rem .8rem}.escenarios-av>div>i{grid-column:1/-1;grid-row:2}.concentracion-av__barra>i b{display:none}}
</style>

<script>
document.addEventListener('DOMContentLoaded',()=>{
 const datos={amplio:{p:47.6,n:'195 de 410 fallecidos. Incluye trenes de alta velocidad en vías convencionales, pruebas y Angrois.'},principales:{p:54.3,n:'195 de 359 fallecidos en la selección de nueve grandes siniestros.'},desde2000:{p:70.1,n:'195 de 278 fallecidos al limitar el criterio amplio a accidentes desde el año 2000.'},linea:{p:72.8,n:'115 de 158 fallecidos. Excluye Angrois, pruebas y accidentes en vías convencionales.'}};
 const bloque=document.getElementById('criterios-av');if(!bloque)return;
 const actualizar=clave=>{const d=datos[clave];bloque.querySelectorAll('[data-criterio]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.criterio===clave)));document.getElementById('criterios-av-porcentaje').textContent=d.p.toFixed(1).replace('.',',')+' %';document.getElementById('criterios-av-barra').style.width=d.p+'%';document.getElementById('criterios-av-lectura').textContent=d.n;};
 bloque.querySelectorAll('[data-criterio]').forEach(b=>b.addEventListener('click',()=>actualizar(b.dataset.criterio)));actualizar('amplio');
});
</script>
