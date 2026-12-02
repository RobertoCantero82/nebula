from datetime import date
from urllib.parse import urlparse

PLATAFORMAS = {'Netflix', 'Prime Video', 'Disney+', 'HBO Max', 'Movistar Plus+', 'Apple TV+', 'SkyShowtime', 'Filmin', 'Crunchyroll'}
TIPOS = {'pelicula', 'serie', 'documental', 'desconocido'}

def validar_registros(registros):
    if not isinstance(registros, list):
        raise ValueError('La lista de estrenos no es válida')
    vistos = set()
    for r in registros:
        if not isinstance(r, dict) or not isinstance(r.get('titulo'), str) or not r['titulo'].strip():
            raise ValueError('Título inválido')
        if r.get('plataforma') not in PLATAFORMAS or r.get('tipo') not in TIPOS:
            raise ValueError('Plataforma o tipo inválido')
        try:
            fecha = date.fromisoformat(r['fecha'])
        except (ValueError, TypeError, KeyError):
            raise ValueError('Fecha inválida')
        if fecha.isoformat() != r['fecha']:
            raise ValueError('Fecha inválida')
        fuente = urlparse(r.get('fuente', ''))
        if fuente.scheme != 'https' or not fuente.netloc:
            raise ValueError('Fuente inválida')
        clave = (r['plataforma'], r['titulo'].strip().casefold(), r['fecha'], r.get('temporada'))
        if clave in vistos:
            raise ValueError('Estreno duplicado')
        vistos.add(clave)
    return registros
