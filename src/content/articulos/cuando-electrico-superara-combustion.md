---
titulo: "¿Cuándo se venderán más coches eléctricos que de combustión en España?"
descripcion: "Mi sencillo modelo de machine learning dibuja el posible cruce entre eléctricos y coches con motor de combustión. La fecha depende de una tendencia que puede cambiar."
tema: "TECNOLOGÍA"
categoriaClub: tecnologia
fecha: 2026-12-07T15:00:00+01:00
imagenPortada: "https://media.diarionebula.es/historico/portadas/cuota-electricos-portada-q90-v2-5d422d0f98f04cd0703beccc39ab6af52ca57d146e4ffc10c2cad0ef1ac45485.webp"
cifraDestacada: "1 de cada 5"
etiquetaCifra: "coches nuevos ya es eléctrico puro"
metodologia: "Machine learning: regresión lineal sobre la cuota mensual de turismos eléctricos puros en los microdatos de la DGT de enero de 2023 a octubre de 2026. Para cada uno de los 12 meses de prueba, de noviembre de 2025 a octubre de 2026, se entrena con los 24 meses anteriores al origen y se predice a 12 meses. Se compara con repetir la cuota del mismo mes un año antes. El cruce del 50 % prolonga la línea nueve años, mucho más allá del horizonte evaluado. El informe de ANFAC de noviembre se cita por separado."
---

De cada cien coches nuevos matriculados en España en noviembre, **18 eran eléctricos puros**. Los otros 82 llevaban, en su inmensa mayoría, un motor de combustión. Entre ellos están los de gasolina y diésel, pero también los híbridos, incluso los que se enchufan.

La distancia todavía es grande. Sin embargo, hace un año los eléctricos puros no llegaban a diez de cada cien. ¿Cuánto tendría que seguir creciendo su cuota para que hubiera más eléctricos nuevos que coches con motor de combustión?

He construido un modelo sencillo con los datos mensuales de la DGT. Si prolongo en línea recta el ritmo de los últimos dos años, puedo dibujar un posible momento de cruce. Pero hay una letra pequeña decisiva: **no he comprobado que el modelo pueda acertar a nueve años vista**. La fecha es un escenario basado en una tendencia, no una cita cerrada en el calendario.

## El salto de noviembre

Según el [informe de ANFAC](https://anfac.com/wp-content/uploads/2026/12/NP-Matriculaciones-vehiculos-electrificados-y-de-bajas-emisiones-Noviembre-2026-COMPLETA.pdf#page=9), en noviembre de 2026 se matricularon **18.641 turismos eléctricos puros**, frente a 9.319 en el mismo mes del año anterior. Su cuota pasó del 9,9 % al 18 %.

El informe también cuenta 14.253 híbridos enchufables y 45.556 híbridos no enchufables. Ambos utilizan un motor de combustión, por lo que aquí los colocamos en el mismo lado de la comparación que gasolina, diésel y gas. Los coches de autonomía extendida también quedan en ese grupo.

<figure class="elec-video"><div><iframe src="https://www.youtube-nocookie.com/embed/DH0bUwH5qxk" title="¿Qué coche eléctrico comprar? Vídeo de Todos Eléctricos" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><figcaption>El canal <a href="https://www.youtube.com/watch?v=DH0bUwH5qxk">Todos Eléctricos</a> compara varios coches eléctricos y explica qué tener en cuenta antes de elegir.</figcaption></figure>

Hablamos de **matriculaciones nuevas**, no de todos los coches que circulan. Aunque un día la mitad de los coches nuevos fuera eléctrica, seguirían circulando durante años millones de vehículos comprados antes.

## Dibujar una línea y ponerla a prueba

Para mirar más allá de un mes he reunido **46 meses de registros de la DGT**, desde enero de 2023 hasta octubre de 2026. En cada mes cuento cuántos turismos nuevos son eléctricos puros y qué parte representan del total. El último dato de esa serie es **17,25 %** en octubre de 2026.

<figure class="elec-grafico">
<figcaption><strong>El eléctrico gana terreno, pero no avanza en línea recta</strong><br>Porcentaje de turismos nuevos que son eléctricos puros, de enero de 2023 a octubre de 2026.</figcaption>
<svg viewBox="0 0 720 280" role="img" aria-label="La cuota mensual de eléctricos puros pasa del 5,3 % en enero de 2023 al 17,2 % en octubre de 2026, con subidas y bajadas entre medias.">
<g class="elec-grid"><path d="M60 240H690 M60 190H690 M60 140H690 M60 90H690 M60 40H690"/><text x="52" y="245">0 %</text><text x="52" y="195">5 %</text><text x="52" y="145">10 %</text><text x="52" y="95">15 %</text><text x="52" y="45">20 %</text></g>
<polyline points="60.0,186.9 74.0,190.7 88.0,192.5 102.0,190.5 116.0,189.7 130.0,180.9 144.0,194.9 158.0,172.1 172.0,178.5 186.0,171.1 200.0,158.8 214.0,165.1 228.0,188.0 242.0,191.2 256.0,194.0 270.0,196.2 284.0,191.9 298.0,184.8 312.0,192.4 326.0,187.4 340.0,152.7 354.0,181.4 368.0,168.7 382.0,154.3 396.0,168.5 410.0,170.7 424.0,168.2 438.0,168.9 452.0,159.0 466.0,144.2 480.0,149.9 494.0,123.3 508.0,118.9 522.0,144.6 536.0,139.1 550.0,129.9 564.0,149.6 578.0,147.2 592.0,147.5 606.0,146.7 620.0,130.4 634.0,127.3 648.0,132.0 662.0,101.8 676.0,50.5 690.0,67.5" fill="none" stroke="#365dce" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<g class="elec-eje"><text x="60" y="265">2023</text><text x="228" y="265">2024</text><text x="396" y="265">2025</text><text x="564" y="265">2026</text></g>
</svg><p class="elec-nota">Fuente: microdatos mensuales de la DGT. Cada punto representa un mes. Las oscilaciones incluyen variaciones estacionales.</p></figure>

El fichero mensual de noviembre de la DGT no estaba disponible en la ruta habitual al preparar este trabajo. Por eso uso el dato de ANFAC para contar lo ocurrido ese mes, pero no lo mezclo con la serie que alimenta el modelo. Las cifras de ambas fuentes pueden diferir por sus cortes y criterios.

El modelo ajusta una línea a los **24 meses anteriores** y la prolonga. Para comprobar si esa idea tiene alguna utilidad, he repetido el ejercicio con doce meses cuyo resultado ya conocemos: de noviembre de 2025 a octubre de 2026. En cada caso, el modelo se situó un año antes y trató de adivinar la cuota que llegaría doce meses después.

También competía contra una apuesta más sencilla: decir que la cuota sería igual a la del mismo mes del año anterior. Esa referencia sirve para saber si ajustar una línea añade algo frente a mirar atrás.

El modelo se equivocó, de media, **2,92 puntos porcentuales**. La referencia falló **3,08 puntos**. Es una mejora pequeña: por ejemplo, confundir un 15 % con un 18 % supone tres puntos de error. Con solo doce pruebas y un mercado que cambia rápido, no sería serio convertir esa ventaja en una garantía.

## La fecha que sale de la calculadora

Al entrenar de nuevo con la información disponible hasta octubre de 2026, el modelo estima una cuota del **17,9 % para octubre de 2027**. Su línea alcanza el 50 % en torno a **enero de 2036**. Ese es el momento aproximado en que los eléctricos puros podrían superar a los coches con motor de combustión, siempre que ambos grupos sigan abarcando casi todo el mercado.

<section class="elec-explora" aria-labelledby="elec-explora-titulo">
<p class="elec-kicker">PRUEBA TUS PROPIAS CIFRAS</p>
<h3 id="elec-explora-titulo">¿Qué pasa si cambia la velocidad?</h3>
<p>Partimos del 17,25 % observado en octubre de 2026. Elige cuánto sube la cuota cada año y mira cuándo superaría el 50 %.</p>
<label for="elec-ritmo"><strong>Subida anual: <output id="elec-ritmo-valor" for="elec-ritmo">3,5 puntos</output></strong></label>
<input id="elec-ritmo" type="range" min="0" max="10" step="0.5" value="3.5">
<div class="elec-extremos"><span>0 puntos</span><span>10 puntos</span></div>
<p class="elec-respuesta" id="elec-resultado" aria-live="polite">Con ese ritmo, superaría el 50 % durante 2036.</p>
<p class="elec-nota">Es una cuenta hipotética desde el último dato, no el modelo del artículo ni una previsión. Supone una subida constante y que las tecnologías sin combustión distintas del eléctrico de batería son residuales.</p>
</section>

El 50 % es una aproximación: podrían matricularse tecnologías sin motor de combustión distintas del eléctrico de batería, como vehículos de hidrógeno. Si crecieran, habría que calcular el cruce entre ambos grupos de forma directa.

Además, la prueba solo llega **a doce meses**. El cruce proyectado está a más de nueve años. Haber fallado unos tres puntos a un año no me dice cuánto fallará la línea al final de ese recorrido. Ni siquiera sé si mantendrá su dirección: ayudas, precios, puntos de recarga, oferta y decisiones de los compradores pueden cambiarla.

También importa desde dónde trazamos la línea. Dos años recogen el impulso reciente, pero no incluyen todas las sacudidas que puede vivir el mercado. Un mes especialmente fuerte puede empujar la estimación hacia delante. Una ralentización sostenida puede retrasarla.

La respuesta, por tanto, tiene dos partes. **La tendencia reciente dibuja un cruce en 2036. Los datos disponibles no permiten tomar ese año como una predicción fiable.** El crecimiento del eléctrico ya se puede observar. La fecha en que alcanzará al conjunto de los coches con combustión sigue abierta.

Puedes consultar la [serie, el código y los resultados](/analisis/cuota-electricos/README.md) y ejecutar el [cuaderno reproducible](/analisis/cuota-electricos/analisis.ipynb). Los datos proceden de los [microdatos mensuales de la DGT](https://www.dgt.es/menusecundario/dgt-en-cifras/dgt-en-cifras-resultados/dgt-en-cifras-detalle/Microdatos-de-Matriculaciones-de-Vehiculos-mensual/).



<style>
.elec-grafico,.elec-explora{margin:2rem 0;padding:1.35rem;border:1px solid #d5def2;border-radius:16px;background:#f6f8fe;color:#172a50}.elec-grafico figcaption,.elec-video figcaption{line-height:1.5}.elec-grafico svg{display:block;width:100%;height:auto;margin:1rem 0}.elec-grid path{stroke:#dbe3f0;stroke-width:1;fill:none}.elec-grid text{text-anchor:end}.elec-grafico svg text{font:24px system-ui,sans-serif;fill:#536075}.elec-eje text{text-anchor:middle}.elec-nota{font-size:.85rem;line-height:1.5;color:#4d5b73}.elec-kicker{font-size:.75rem;font-weight:700;letter-spacing:.06em;color:#365dce}.elec-explora h3{margin:.4rem 0}.elec-explora label{display:block;margin:1.1rem 0 .4rem}.elec-explora input{width:100%;accent-color:#365dce}.elec-explora input:focus-visible{outline:3px solid #a76d3c;outline-offset:4px}.elec-extremos{display:flex;justify-content:space-between;font-size:.8rem;color:#4d5b73}.elec-respuesta{font-size:1.15rem;font-weight:700}.elec-video{margin:2rem 0}.elec-video div{position:relative;aspect-ratio:16/9}.elec-video iframe{position:absolute;width:100%;height:100%;border:0;border-radius:14px}.elec-video figcaption{font-size:.85rem;color:#4d5b73;margin-top:.5rem}
</style>
<script>
document.addEventListener('DOMContentLoaded',()=>{const control=document.getElementById('elec-ritmo');const valor=document.getElementById('elec-ritmo-valor');const salida=document.getElementById('elec-resultado');if(!control||!valor||!salida)return;function actualizar(){const ritmo=Number(control.value);valor.textContent=ritmo.toLocaleString('es-ES',{maximumFractionDigits:1})+(ritmo===1?' punto':' puntos');if(ritmo===0){salida.textContent='Sin crecimiento, la cuota no supera el 50 %.';return;}const meses=Math.floor((50-17.24537037037037)*12/ritmo)+1;const fecha=new Date(Date.UTC(2026,9+meses,1));salida.textContent='Con ese ritmo, superaría el 50 % en '+fecha.toLocaleDateString('es-ES',{month:'long',year:'numeric',timeZone:'UTC'})+'.';}control.addEventListener('input',actualizar);actualizar();});
</script>

