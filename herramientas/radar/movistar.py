"""Extractor experimental de notas mensuales de Movistar Plus+."""
from datetime import date
from html.parser import HTMLParser
from urllib.parse import urlparse
import re

MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
DIAS = {'lunes': 0, 'martes': 1, 'miércoles': 2, 'jueves': 3, 'viernes': 4, 'sábado': 5, 'domingo': 6}

class Parrafos(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.nivel = 0
        self.partes = []
        self.textos = []

    def handle_starttag(self, tag, attrs):
        if tag == 'p':
            self.nivel += 1
            if self.nivel == 1:
                self.partes = []
        elif tag == 'br' and self.nivel:
            self.partes.append('\n')

    def handle_data(self, datos):
        if self.nivel:
            self.partes.append(datos)

    def handle_endtag(self, tag):
        if tag == 'p' and self.nivel:
            self.nivel -= 1
            if not self.nivel:
                self.textos.append(''.join(self.partes))

def extraer(html, url, tipo, mes, anio):
    origen = urlparse(url)
    if origen.scheme != 'https' or origen.hostname != 'www.movistarplus.es' or not origen.path.startswith('/comunicacion/notas-de-prensa/'):
        raise ValueError('Fuente no autorizada')
    if tipo not in ('pelicula', 'serie', 'documental') or mes not in range(1, 13):
        raise ValueError('Tipo o mes inválido')
    doc = Parrafos()
    doc.feed(html)
    patron = r'\b' + MESES[mes-1] + r'\s+(?:de\s+)?' + str(anio) + r'\b'
    if not re.search(patron, ' '.join(doc.textos), re.I):
        raise ValueError('La nota no confirma el mes y el año')
    resultados = []
    for parrafo in doc.textos:
        lineas = [' '.join(x.split()) for x in parrafo.splitlines() if x.strip()]
        if tipo == 'pelicula' and 'por orden de estreno' in parrafo.lower():
            for linea in lineas:
                m = re.fullmatch(r'(.+?)\.\s*Disponible a partir del\s+(\d{1,2})(?:\s+de\s+([a-záéíóú]+))?\.', linea, re.I)
                if m:
                    titulo, dia, nombre_mes = m.groups()
                    if nombre_mes and nombre_mes.lower() != MESES[mes-1]:
                        raise ValueError('Mes incompatible')
                    resultados.append({'titulo': titulo, 'fecha': date(anio, mes, int(dia)).isoformat(), 'tipo': tipo})
        elif tipo == 'serie' and 'estreno:' in parrafo.lower():
            for linea in lineas:
                m = re.match(r"^'([^']+)'\s*(?:T(\d+))?[^\n]*?Estreno:\s*(\d{1,2})\s+de\s+([a-záéíóú]+)\.", linea, re.I)
                if m:
                    titulo, temporada, dia, nombre_mes = m.groups()
                    if nombre_mes.lower() != MESES[mes-1]:
                        raise ValueError('Mes incompatible')
                    resultados.append({'titulo': titulo, 'fecha': date(anio, mes, int(dia)).isoformat(), 'tipo': tipo, 'temporada': int(temporada) if temporada else None})
        elif tipo == 'documental':
            for anterior, linea in zip(lineas, lineas[1:]):
                titulo = re.fullmatch(r"'([^']{2,150})'", anterior)
                fecha = re.match(r'^(?:Desde|Estreno) el (lunes|martes|miércoles|jueves|viernes|sábado|domingo) (\d{1,2}) de ([a-záéíóú]+)\b', linea, re.I)
                if not titulo or not fecha or fecha[3].lower() != MESES[mes-1]:
                    continue
                valor = date(anio, mes, int(fecha[2]))
                motivos = ['tipo por confirmar: la nota también incluye conciertos']
                if valor.weekday() != DIAS[fecha[1].lower()]:
                    motivos.append('día de la semana no coincide')
                resultados.append({'titulo': titulo[1], 'fecha': valor.isoformat(), 'tipo': 'desconocido', 'requiere_revision': True, 'motivo_revision': '; '.join(motivos)})
    if not resultados:
        raise ValueError('Sin estrenos reconocidos; nota o formato no verificado')
    for item in resultados:
        item.update({'plataforma': 'Movistar Plus+', 'fuente': url})
    return resultados
