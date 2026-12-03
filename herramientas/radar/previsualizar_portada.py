"""Prepara una portada temporal; se usa solo en la copia de comprobación."""
import argparse
import json
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from preparar_semana import preparar, guardar

raiz = Path(__file__).resolve().parents[2]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--informe', required=True)
args = parser.parse_args()
informe = json.loads(Path(args.informe).read_text(encoding='utf-8'))
if any(x.get('estado') == 'error' for x in informe['informe'].values()):
    raise SystemExit('Hay fuentes con errores; no se prepara la vista')
semana = preparar(informe['estado'], datetime.now(ZoneInfo('Europe/Madrid')).date())
pagina = raiz / 'src/pages/index.astro'
texto = pagina.read_text(encoding='utf-8')
importacion_radar = "import RadarEstrenos from '../components/RadarEstrenos.astro';"
componente = '<RadarEstrenos />'
if texto.count(importacion_radar) == 1 and texto.count(componente) == 1:
    pass
elif importacion_radar not in texto and componente not in texto:
    importacion = "import CloudflareAnalytics from '../components/CloudflareAnalytics.astro';"
    inicio = '  <section class="radar-estrenos contenedor"'
    fin = '<TrabajaConmigoBanner/>'
    if texto.count(importacion) != 1 or texto.count(inicio) != 1 or texto.count(fin) != 1:
        raise SystemExit('La portada ha cambiado; se necesita revisión manual')
    primero, ultimo = texto.index(inicio), texto.index(fin)
    if primero >= ultimo:
        raise SystemExit('Orden inesperado en la portada')
    texto = texto[:primero] + '  <RadarEstrenos />\n' + texto[ultimo:]
    texto = texto.replace(importacion, importacion + "\n" + importacion_radar, 1)
    pagina.write_text(texto, encoding='utf-8')
else:
    raise SystemExit('La integración del radar es ambigua; requiere revisión')
guardar(raiz / 'src/data/radar-semana.json', semana)
print('Portada temporal preparada:', semana['titulo_semana'])
