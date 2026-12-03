"""Localiza notas mensuales de Movistar sin inventar sus direcciones."""
from datetime import date
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit

MESES = ('enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre')
BASE = 'https://www.movistarplus.es/comunicacion/notas-de-prensa/'


class Enlaces(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.actual = None
        self.enlaces = []

    def handle_starttag(self, tag, attrs):
        if tag == 'a' and self.actual is None:
            self.actual = [dict(attrs).get('href', ''), []]

    def handle_data(self, datos):
        if self.actual is not None:
            self.actual[1].append(datos)

    def handle_endtag(self, tag):
        if tag == 'a' and self.actual is not None:
            self.enlaces.append((self.actual[0], ' '.join(''.join(self.actual[1]).split())))
            self.actual = None


def descubrir(html, hoy):
    if not isinstance(hoy, date):
        raise ValueError('Fecha inválida')
    parser = Enlaces()
    parser.feed(html)
    proximos = [(hoy.year, hoy.month)]
    if hoy.day >= 24:
        proximos.append((hoy.year + (hoy.month == 12), hoy.month % 12 + 1))
    encontrados = {}
    for href, titulo in parser.enlaces:
        url = urljoin(BASE, href)
        partes = urlsplit(url)
        if partes.scheme != 'https' or partes.hostname != 'www.movistarplus.es' or not partes.path.startswith('/comunicacion/notas-de-prensa/'):
            continue
        texto = titulo.casefold()
        if 'estreno' not in texto:
            continue
        tipo = 'pelicula' if 'cine' in texto else 'serie' if 'series internacionales' in texto else None
        if not tipo:
            continue
        for anio, mes in proximos:
            if MESES[mes - 1] not in texto:
                continue
            # Si se menciona un año, debe coincidir con el periodo seleccionado.
            import re
            anios = re.findall(r'\b20\d{2}\b', texto)
            if anios and str(anio) not in anios:
                continue
            encontrados.setdefault((anio, mes, tipo), {'url': url, 'tipo': tipo, 'mes': mes, 'anio': anio})
    return list(encontrados.values())
