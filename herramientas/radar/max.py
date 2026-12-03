"""Lector experimental de agendas mensuales de prensa de HBO Max España."""
from datetime import date
from html.parser import HTMLParser
import re
from urllib.parse import urlparse

MESES = ('enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
         'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre')
SECCIONES = {'series': 'serie', 'películas': 'pelicula', 'documentales': 'documental'}

class Agenda(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.div_depth = 0
        self.root_depth = None
        self.bloque = None
        self.partes = []
        self.elementos = []
        self.h1 = []
        self.en_h1 = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'div':
            self.div_depth += 1
            if self.root_depth is None and 'padding-top-10' in attrs.get('class', '').split():
                self.root_depth = self.div_depth
        if tag == 'h1':
            self.en_h1 = True
        if self.root_depth is not None and tag in ('p', 'h2') and self.bloque is None:
            self.bloque, self.partes = tag, []

    def handle_data(self, datos):
        if self.en_h1:
            self.h1.append(datos)
        if self.bloque:
            self.partes.append(datos)

    def handle_endtag(self, tag):
        if tag == 'h1':
            self.en_h1 = False
        if tag == self.bloque:
            texto = ' '.join(''.join(self.partes).split())
            if texto:
                self.elementos.append((tag, texto))
            self.bloque = None
        if tag == 'div':
            if self.div_depth == self.root_depth:
                self.root_depth = None
            self.div_depth -= 1

def extraer(html, url, mes, anio):
    origen = urlparse(url)
    if origen.scheme != 'https' or origen.hostname != 'press-spain.max.com' or not origen.path.startswith('/post/'):
        raise ValueError('Fuente no autorizada')
    if not isinstance(mes, int) or mes not in range(1, 13) or not isinstance(anio, int):
        raise ValueError('Mes o año inválido')
    doc = Agenda()
    doc.feed(html)
    titulo = ' '.join(''.join(doc.h1).split()).casefold()
    if 'estrenos' not in titulo or MESES[mes - 1] not in titulo:
        raise ValueError('La cabecera no confirma el mes de estrenos')
    tipo = fecha = None
    esperando = False
    lista_peliculas = False
    encontrados = []
    for tag, texto in doc.elementos:
        if tag == 'h2':
            tipo = SECCIONES.get(texto.casefold())
            fecha = None
            esperando = False
            lista_peliculas = False
            continue
        if not tipo:
            continue
        coincidencia = re.fullmatch(r'(\d{1,2})\s+de\s+([a-záéíóú]+)', texto, re.I)
        if coincidencia:
            if coincidencia[2].casefold() != MESES[mes - 1]:
                raise ValueError('La fecha no coincide con el mes configurado')
            fecha = date(anio, mes, int(coincidencia[1])).isoformat()
            esperando = True
            lista_peliculas = False
            continue
        posible_titulo = (lista_peliculas and len(texto) <= 100
                          and len(texto.split()) <= 12
                          and not re.search(r'[.!?;]$', texto))
        if esperando or posible_titulo:
            if len(texto) > 160:
                raise ValueError('Título inesperadamente largo')
            titulo = re.sub(r'\.\s+(?:Nueva?|Nuevo)\s+(?:serie|temporada|documental)\b.*$', '', texto, flags=re.I).strip()
            encontrados.append({'titulo': titulo, 'fecha': fecha, 'tipo': tipo,
                'plataforma': 'HBO Max', 'fuente': url, 'requiere_revision': True,
                'motivo_revision': 'Año, título y posible agrupación pendientes de revisión editorial'})
            lista_peliculas = tipo == 'pelicula'
            esperando = False
        else:
            # Una sinopsis interrumpe la lista hasta encontrar otra fecha.
            lista_peliculas = False
    if not encontrados:
        raise ValueError('Sin estrenos reconocidos; nota o formato no verificado')
    return encontrados
