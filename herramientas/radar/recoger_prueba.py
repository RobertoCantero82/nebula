"""Recogida parcial desde fichas y notas indicadas; no publica la web."""
import copy
from datetime import datetime, timezone
from urllib.parse import urlparse
from urllib.request import Request, urlopen
from urllib.robotparser import RobotFileParser
from urllib.error import URLError
from apple import extraer_ficha
from movistar import extraer
from netflix import extraer as extraer_netflix
from max import extraer as extraer_max
from radar_validacion import validar_registros
from descubrir_movistar import descubrir as descubrir_movistar
from zoneinfo import ZoneInfo

UA = 'NebulaRadar/0.1 (+https://diarionebula.es/)'
BASES = {'Apple TV+': 'https://www.apple.com', 'Movistar Plus+': 'https://www.movistarplus.es', 'Netflix': 'https://about.netflix.com', 'HBO Max': 'https://press-spain.max.com'}

def descargar(url):
    origen = urlparse(url)
    if origen.scheme != 'https' or origen.hostname not in ('www.apple.com', 'www.movistarplus.es', 'about.netflix.com', 'press-spain.max.com'):
        raise ValueError('Origen no permitido')
    with urlopen(Request(url, headers={'User-Agent': UA}), timeout=20) as respuesta:
        final = urlparse(respuesta.geturl())
        if final.scheme != 'https' or final.hostname != origen.hostname:
            raise ValueError('Redirección a otro origen')
        contenido = respuesta.read(3000001)
        if len(contenido) > 3000000:
            raise ValueError('Respuesta demasiado grande')
        return contenido.decode(respuesta.headers.get_content_charset() or 'utf-8', errors='strict')

def permitido(base, url, fetch):
    robots = RobotFileParser()
    robots.parse(fetch(base + '/robots.txt').splitlines())
    return robots.can_fetch(UA, url)

def recoger(previo, config, fetch=descargar, permiso=permitido):
    if not isinstance(previo, dict) or not isinstance(previo.get('fuentes'), dict):
        raise ValueError('Estado previo inválido')
    nuevo = copy.deepcopy(previo)
    informe = {}
    for plataforma, fichas in config.items():
        try:
            if plataforma not in BASES or not isinstance(fichas, list) or not fichas:
                raise ValueError('Configuración de fuente inválida')
            encontrados = []
            pendientes = list(fichas)
            for ficha in pendientes:
                url, tipo = ficha['url'], ficha['tipo']
                origen, base = urlparse(url), urlparse(BASES[plataforma])
                if origen.scheme != 'https' or origen.hostname != base.hostname:
                    raise ValueError('Fuente ajena a la plataforma')
                if not permiso(BASES[plataforma], url, fetch):
                    raise ValueError('Acceso restringido en robots.txt')
                html = fetch(url)
                if plataforma == 'Movistar Plus+' and tipo == 'indice':
                    notas = descubrir_movistar(html, datetime.now(ZoneInfo('Europe/Madrid')).date())
                    if not notas:
                        raise ValueError('No se han encontrado notas mensuales de Movistar')
                    pendientes.extend(notas)
                    continue
                if plataforma == 'Apple TV+':
                    encontrados.append(extraer_ficha(html, url, tipo))
                elif plataforma == 'Netflix':
                    if tipo != 'desconocido':
                        raise ValueError('Tipo de Netflix pendiente de comprobar')
                    encontrados.extend(extraer_netflix(html, tipo))
                elif plataforma == 'HBO Max':
                    if tipo != 'agenda':
                        raise ValueError('Tipo de agenda de Max inválido')
                    encontrados.extend(extraer_max(html, url, ficha['mes'], ficha['anio']))
                else:
                    encontrados.extend(extraer(html, url, tipo, ficha['mes'], ficha['anio']))
            validar_registros(encontrados)
            candidatos = [x for x in encontrados if not x.get('requiere_revision')]
            revision = [x for x in encontrados if x.get('requiere_revision')]
            if not candidatos and not revision:
                raise ValueError('Sin registros reconocidos')
            nuevo['fuentes'][plataforma] = {'registros': candidatos, 'revision': revision,
                'cobertura': 'parcial_sin_verificar', 'actualizado': datetime.now(timezone.utc).isoformat()}
            informe[plataforma] = {'estado':'parcial', 'candidatos':len(candidatos), 'revision':len(revision)}
        except (ValueError, KeyError, TypeError, UnicodeError, LookupError, URLError, OSError) as exc:
            informe[plataforma] = {'estado':'error', 'motivo':str(exc), 'conservado':plataforma in nuevo['fuentes']}
    return nuevo, informe
