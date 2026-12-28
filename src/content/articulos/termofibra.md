---
titulo: "El calor de los routers podría servir para calentar miles de viviendas"
palabraDestacada: "calor de los routers"
descripcion: "La fibra llega a millones de hogares. Sus routers también desprenden calor: ¿cuánto sumarían juntos?"
tema: "TECNOLOGÍA"
categoriaClub: ciencia
fecha: 2026-12-28
hora: "17:00"
imagenPortada: "https://media.diarionebula.es/portadas/termofibra-original-v1-6d1cdd0e9cd23a9ee098138974c2426091e573c27ec8614b718c036d656b21b5-6d1cdd0e9cd23a9e.avif"
cifraDestacada: "79.920 viviendas"
etiquetaCifra: "equivalentes en un cálculo teórico"
metodologia: "EDA de escenarios a partir de 18,5 millones de líneas FTTH de la CNMC en septiembre de 2026. Consumo, recuperación y demanda son supuestos, no mediciones ni una predicción."
---
En España hay millones de aparatos que trabajan día y noche, consumen electricidad y desprenden calor. No están en grandes instalaciones industriales. Están en nuestras casas, junto al televisor, detrás de una estantería o en ese rincón donde alguien decidió que el wifi funcionaba mejor.

Son los **routers de fibra**. Uno solo no parece gran cosa, pero ¿qué pasaría si reuniéramos el calor de todos? He hecho la cuenta y la respuesta abre la puerta a una idea: **TermoFibra**, una red que llevaría esa energía de unos edificios a otros.

Antes de dibujar tuberías por todo el país, quiero saber cuánto calor podrían reunir todos esos aparatos y a cuántas viviendas equivaldría.

## Una calefacción con contraseña

Un router necesita electricidad para procesar información y mantener sus conexiones. Al funcionar, sus componentes se calientan y esa energía acaba, en gran parte, como **calor en el entorno**. No hace falta que el aparato parezca un radiador: está encendido durante muchas horas.

La [CNMC](https://cnmc.es/prensa/datos-septiembre-telecomunicaciones-20261113) contabilizó unos **18,5 millones de líneas de fibra hasta el hogar** en septiembre de 2026. La cifra se refiere a líneas, no a routers contados uno por uno. Para hacer el ejercicio, supongo un aparato por línea y un consumo constante de diez vatios. No es una medición: los modelos y sus consumos varían.

Diez vatios parecen pocos. Multiplicados por 18,5 millones dan **185 megavatios** de potencia. La potencia indica el ritmo al que se consume energía. Para saber cuánta se acumula, también hay que contar el tiempo: como al llenar un cubo, importan el caudal y los minutos que el grifo permanece abierto.

Con ese ritmo constante durante 365 días, el consumo sumaría **1.620,6 gigavatios hora**. Si elegimos 120 días de calefacción, serían **532,8 gigavatios hora**. El gráfico compara ambos periodos y añade un tercer supuesto: recuperar el 60 % del calor durante esos cuatro meses.

<figure class="tf-grafico"><figcaption><strong>El calor calculado cambia según el periodo y la recuperación</strong><br>Gigavatios hora, con 18,5 millones de routers supuestos de 10 W.</figcaption><div><span>365 días, total teórico</span><i style="width:100%"></i><b>1.620,6</b></div><div><span>120 días, total teórico</span><i style="width:32.88%"></i><b>532,8</b></div><div><span>120 días, 60 % recuperado</span><i style="width:19.73%"></i><b>319,68</b></div><small>Las dos últimas barras se refieren al mismo periodo; no deben sumarse. La recuperación no está medida.</small></figure>

La barra corta representa **319,68 gigavatios hora**. Si una vivienda necesitara 4.000 kilovatios hora durante esos 120 días, la división daría **79.920 viviendas equivalentes**. La demanda y la recuperación son supuestos elegidos para la cuenta, no mediciones. La cifra tampoco significa que haya hogares abastecidos ni demuestra un ahorro real.

## TermoFibra entra en casa

La propuesta conectaría edificios mediante una red que recoja el calor y lo lleve hasta los radiadores. Sería algo más complicado que cambiar la contraseña del wifi.

<figure class="tf-esquema" aria-labelledby="tf-esquema-titulo">
  <figcaption id="tf-esquema-titulo"><strong>Del router al radiador: el recorrido de TermoFibra</strong><br>Un esquema de la red propuesta.</figcaption>
  <svg class="tf-mapa" viewBox="0 0 760 340" role="img" aria-labelledby="tf-svg-titulo tf-svg-desc">
    <title id="tf-svg-titulo">Un posible recorrido del calor entre edificios</title>
    <desc id="tf-svg-desc">Varios routers en un edificio ceden calor a una red de tuberías, que lo transportaría hasta un radiador de otro edificio.</desc>
    <defs>
      <linearGradient id="tf-fondo" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#142644"/><stop offset="1" stop-color="#233b61"/></linearGradient>
      <linearGradient id="tf-calor" x1="0" x2="1"><stop stop-color="#e79558"/><stop offset="1" stop-color="#ffc17d"/></linearGradient>
      <pattern id="tf-cuadricula" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#b6c8ed" stroke-opacity=".08"/></pattern>
      <marker id="tf-flecha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L9 5L1 9" fill="none" stroke="#ffbe7b" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></marker>
    </defs>
    <rect width="760" height="340" rx="13" fill="url(#tf-fondo)"/><rect width="760" height="340" rx="13" fill="url(#tf-cuadricula)"/>
    <path d="M38 275H722" stroke="#9eb4d5" stroke-opacity=".38" stroke-width="2"/>
    <!-- edificio de origen -->
    <path d="M74 275V82L156 48L238 82V275" fill="#dce7f7" fill-opacity=".09" stroke="#acc1e0" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M93 105H219M93 155H219M93 205H219" stroke="#acc1e0" stroke-opacity=".42" stroke-width="1.5"/>
    <g fill="#dce8f8" fill-opacity=".12" stroke="#b9c9e2" stroke-opacity=".65" stroke-width="1.5"><rect x="99" y="116" width="47" height="29" rx="2"/><rect x="165" y="116" width="47" height="29" rx="2"/><rect x="99" y="166" width="47" height="29" rx="2"/><rect x="165" y="166" width="47" height="29" rx="2"/><rect x="99" y="216" width="47" height="29" rx="2"/><rect x="165" y="216" width="47" height="29" rx="2"/></g>
    <g fill="#e8f0fc" stroke="#b9cef0" stroke-width="1.5"><rect x="106" y="126" width="33" height="11" rx="3"/><rect x="172" y="176" width="33" height="11" rx="3"/><rect x="106" y="226" width="33" height="11" rx="3"/></g>
    <g fill="#eaa46c"><circle cx="111" cy="131.5" r="1.2"/><circle cx="177" cy="181.5" r="1.2"/><circle cx="111" cy="231.5" r="1.2"/></g>
    <!-- ramales de conexión y recorrido principal -->
    <g fill="none" stroke="#ec9b61" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M139 131H249V244H270"/><path d="M205 181H249"/><path d="M139 231H249"/></g>
    <path d="M270 244H490" fill="none" stroke="#b46f49" stroke-width="15" stroke-linecap="round"/><path d="M270 244H490" fill="none" stroke="url(#tf-calor)" stroke-width="8" stroke-linecap="round"/>
    <path d="M305 244H360M400 244H455" fill="none" stroke="#fff1dc" stroke-width="2" stroke-opacity=".85" marker-end="url(#tf-flecha)"/>
    <path d="M490 244H546V184H572" fill="none" stroke="#ec9b61" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- edificio de destino -->
    <path d="M526 275V80L610 47L694 80V275" fill="#dce7f7" fill-opacity=".09" stroke="#acc1e0" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M545 105H675M545 155H675M545 205H675" stroke="#acc1e0" stroke-opacity=".42" stroke-width="1.5"/>
    <g fill="#dce8f8" fill-opacity=".12" stroke="#b9c9e2" stroke-opacity=".65" stroke-width="1.5"><rect x="553" y="116" width="48" height="29" rx="2"/><rect x="621" y="116" width="48" height="29" rx="2"/><rect x="553" y="216" width="48" height="29" rx="2"/><rect x="621" y="216" width="48" height="29" rx="2"/></g>
    <rect x="575" y="167" width="72" height="39" rx="5" fill="#ffbf80" fill-opacity=".14" stroke="#f2bd8c" stroke-width="2"/>
    <g stroke="#ffd5ad" stroke-width="2.5" stroke-linecap="round"><path d="M586 175v23M598 175v23M610 175v23M622 175v23M634 175v23"/></g>
    <g fill="#ffcd9d" font-family="system-ui, sans-serif" font-size="13" font-weight="700" letter-spacing="1.2"><text x="276" y="220" style="font-size:13px;fill:#ffcd9d">RED DE TUBERÍAS</text></g>
    <g fill="#dfe9f8" font-family="system-ui, sans-serif" font-size="13" font-weight="600" letter-spacing="1"><text x="89" y="310" style="font-size:13px;fill:#dfe9f8">EDIFICIO DE ORIGEN</text><text x="545" y="310" style="font-size:13px;fill:#dfe9f8">EDIFICIO DE DESTINO</text></g>
  </svg>
  <div class="tf-etapas"><p><b>01</b><span><strong>Recogida</strong>El calor sale de los routers.</span></p><p><b>02</b><span><strong>Transporte</strong>La red conecta los edificios.</span></p><p><b>03</b><span><strong>Entrega</strong>El calor llega a un radiador.</span></p></div>
  <small>Representación conceptual de la propuesta; no muestra una instalación real.</small>
</figure>

Cada edificio aportaría su parte. Un vecino podría conectarse a una videollamada mientras otro recibe el equivalente térmico de su reunión de trabajo.

Si una serie se queda cargando, el radiador no tendría por qué ponerse nervioso. La tubería del portal serviría para mejorar la cobertura del invierno.

Habría que coordinar edificios y obras, y explicar un concepto nuevo en el recibo: «transporte de calor de router».

## Haz tus propias cuentas

La cifra cambia mucho según los valores elegidos. Mueve los controles para probar consumos de 5 a 20 vatios, distintos días y porcentajes de recuperación. Mantengo fijos los 18,5 millones de líneas y la demanda supuesta de **4.000 kWh por vivienda durante el periodo elegido**.

<section class="tf-sim" aria-labelledby="tf-titulo"><h3 id="tf-titulo">La calculadora de TermoFibra</h3><label for="tf-w">Consumo medio: <output id="tf-w-out">10 W</output></label><input id="tf-w" type="range" min="5" max="20" value="10" step="1"><label for="tf-r">Recuperación supuesta: <output id="tf-r-out">60 %</output></label><input id="tf-r" type="range" min="0" max="100" value="60" step="1"><label for="tf-d">Días de calefacción: <output id="tf-d-out">120 días</output></label><input id="tf-d" type="range" min="1" max="365" value="120" step="1"><p aria-live="polite">Calor teórico total: <strong id="tf-total">532,8 GWh</strong><br>Calor recuperado estimado: <strong id="tf-util">319,68 GWh</strong><br>Viviendas equivalentes: <strong id="tf-casas">79.920</strong></p><small>Equivalencia aritmética con 4.000 kWh por vivienda para el periodo elegido; no son viviendas realmente abastecidas.</small></section>

Si bajas la recuperación a cero, desaparece la energía recuperada. Al cambiar los días, mantengo fija la demanda por vivienda como referencia, aunque la demanda real dependería de la duración y otras condiciones.

Mover el control no demuestra que podamos conseguir ese porcentaje. La calculadora no instala tuberías ni paga la electricidad de las bombas.

## La letra pequeña de la gran obra

Hay otro detalle: **el calor ya se libera normalmente dentro de la vivienda** donde está el router. En una habitación que necesita calefacción puede contribuir a calentarla. Si lo sacamos para enviarlo a otra casa, la primera deja de recibir esa parte. Recuperarlo **no crea energía nueva**.

Además, se trata de pequeñas cantidades dispersas y a baja temperatura. Recogerlas y transportarlas supondría pérdidas; llevarlas hasta un radiador útil podría requerir equipos y electricidad adicionales. Sin un balance completo de costes y energía, no puedo afirmar que exista ahorro. Una red nacional así sería **impracticable**.

Si ya estabas pensando cómo explicarle al presidente de tu comunidad que hay que levantar el portal para conectar el wifi al radiador, puedes cancelar la reunión. **TermoFibra no existe**. Hoy es 28 de diciembre y acabas de llegar al final de mi especial del **Día de los Inocentes**.

La cifra de la CNMC es real y las cuentas también, aunque el consumo, la recuperación y la demanda son supuestos. El proyecto es una broma. Así que guarda el presupuesto de las tuberías: de momento, la única calefacción que ha generado TermoFibra es la de tu cabeza intentando entender cómo funcionaba.

## Fuentes y cuaderno

He utilizado la [nota de la CNMC sobre septiembre de 2026](https://cnmc.es/prensa/datos-septiembre-telecomunicaciones-20261113). Los diez vatios, los 120 días, el 60 % y los 4.000 kWh son supuestos, no datos de la CNMC. El [cuaderno](/nebula/analisis/termofibra/analisis_termofibra.ipynb), los [escenarios](/nebula/analisis/termofibra/escenarios.csv) y el [README](/nebula/analisis/termofibra/README.md) recogen las operaciones y sus límites.

Fotografía de portada: [Jakub Żerdzicki / Unsplash](https://unsplash.com/es/fotos/un-grupo-de-palos-que-sobresalen-de-un-cuadrado-blanco-Wx6zqk5eUng).

<style>
.tf-grafico,.tf-esquema,.tf-sim{margin:2rem 0;padding:1.3rem;background:#f1f5ff;border-radius:14px;color:#17233c}.tf-grafico figcaption,.tf-esquema figcaption{margin-bottom:1rem}.tf-grafico div{display:grid;grid-template-columns:1fr auto;gap:.3rem;margin:1rem 0}.tf-grafico div span{grid-column:1/-1}.tf-grafico i{display:block;height:14px;background:#446ddf;border-radius:8px;max-width:100%}.tf-grafico small,.tf-esquema small,.tf-sim small{display:block;line-height:1.5}.tf-esquema svg{width:100%;height:auto}.tf-esquema text{font-size:19px;fill:#17233c}.tf-sim label{display:block;margin:1rem 0 .25rem}.tf-sim input{width:100%;accent-color:#446ddf}.tf-sim p{line-height:1.8}@media(max-width:480px){.tf-grafico,.tf-esquema,.tf-sim{padding:1rem}.tf-esquema text{font-size:21px}}

.tf-esquema{padding:clamp(1rem,3vw,1.7rem);background:#f1f5ff;text-align:left}
.tf-esquema figcaption{text-align:left;line-height:1.45;margin-bottom:1.2rem}
.tf-esquema .tf-mapa{display:block;width:100%;height:auto;border-radius:13px;margin:0}
.tf-etapas{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem;margin:1.1rem 0}
.tf-etapas p{display:flex;gap:.55rem;align-items:flex-start;margin:0;font:400 .83rem/1.45 system-ui,sans-serif;color:#4e5e78}
.tf-etapas p>b{color:#446ddf;font-size:.72rem;letter-spacing:.04em;padding-top:.12rem}
.tf-etapas p span{display:block}.tf-etapas p strong{display:block;color:#17233c;font-size:.86rem}
.tf-esquema small{font:400 .78rem/1.5 system-ui,sans-serif;color:#586782}
@media(max-width:520px){.tf-etapas{gap:.65rem;grid-template-columns:1fr}.tf-etapas p{align-items:baseline}.tf-etapas p span{display:flex;gap:.45rem;flex-wrap:wrap}.tf-etapas p strong{display:inline}.tf-esquema .tf-mapa text{font-size:15px!important;letter-spacing:.3px}}
</style>
<script>
document.addEventListener('DOMContentLoaded',()=>{const w=document.getElementById('tf-w'),r=document.getElementById('tf-r'),d=document.getElementById('tf-d');if(!w||!r||!d)return;const fmt=new Intl.NumberFormat('es-ES',{maximumFractionDigits:2});function actualizar(){const vatios=Number(w.value),recuperacion=Number(r.value),dias=Number(d.value),total=18500000*vatios*24*dias/1e9,util=total*recuperacion/100;document.getElementById('tf-w-out').textContent=vatios+' W';document.getElementById('tf-r-out').textContent=recuperacion+' %';document.getElementById('tf-d-out').textContent=dias+' días';document.getElementById('tf-total').textContent=fmt.format(total)+' GWh';document.getElementById('tf-util').textContent=fmt.format(util)+' GWh';document.getElementById('tf-casas').textContent=fmt.format(util*1e6/4000)}[w,r,d].forEach(x=>x.addEventListener('input',actualizar));actualizar()});
</script>
