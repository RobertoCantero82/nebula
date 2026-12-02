"""Lee una ficha pública española de Apple TV Press; no descarga páginas."""
from datetime import date
from html.parser import HTMLParser
from urllib.parse import urlparse
import re

MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

class Titulares(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.etiqueta = None
        self.partes = []
        self.h1 = []
        self.h2 = []

    def handle_starttag(self, tag, attrs):
        if tag in ('h1', 'h2') and self.etiqueta is None:
            self.etiqueta, self.partes = tag, []

    def handle_data(self, datos):
        if self.etiqueta:
            self.partes.append(datos)

    def handle_endtag(self, tag):
        if tag == self.etiqueta:
            getattr(self, tag).append(' '.join(''.join(self.partes).split()))
            self.etiqueta = None

def extraer_ficha(html, url, tipo):
    u = urlparse(url)
    if u.scheme != 'https' or u.hostname != 'www.apple.com' or not re.fullmatch(r'/es/tv-pr/originals/[^/]+/', u.path) or u.query or u.fragment:
        raise ValueError('Ficha española de Apple no válida')
    if tipo not in ('serie', 'pelicula'):
        raise ValueError('Formato no verificado')
    p = Titulares()
    p.feed(html)
    if len(p.h1) != 1 or not p.h1[0]:
        raise ValueError('Título ausente o ambiguo')
    patron = r'^Fecha de estreno(?:\s*\(Temporada\s+(\d+)\))?:\s*(\d{1,2})\s+de\s+([a-záéíóú]+)\s+de\s+(\d{4})$'
    fechas = [m for h in p.h2 if (m := re.fullmatch(patron, h, re.I))]
    if len(fechas) != 1:
        raise ValueError('Fecha ausente o ambigua')
    temporada, dia, nombre_mes, anio = fechas[0].groups()
    if nombre_mes.lower() not in MESES:
        raise ValueError('Mes no reconocido')
    fecha = date(int(anio), MESES.index(nombre_mes.lower()) + 1, int(dia)).isoformat()
    return {'plataforma': 'Apple TV+', 'titulo': p.h1[0], 'fecha': fecha, 'tipo': tipo,
            'temporada': int(temporada) if temporada else None, 'fuente': url,
            'cobertura': 'parcial_sin_verificar', 'requiere_revision': tipo == 'pelicula',
            'motivo_revision': 'Apple agrupa especiales en películas; comprobar formato' if tipo == 'pelicula' else None}
