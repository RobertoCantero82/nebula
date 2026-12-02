"""Prepara una vista semanal sin dar por completas las fuentes parciales."""
from datetime import date, timedelta

PLATAFORMAS = ('Netflix', 'Prime Video', 'Disney+', 'HBO Max', 'Movistar Plus+', 'Apple TV+', 'SkyShowtime', 'Filmin', 'Crunchyroll')
MESES = ('enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre')

def periodo(dia):
    inicio = dia - timedelta(days=dia.weekday())
    return inicio, inicio + timedelta(days=6)

def etiqueta(inicio, fin):
    if inicio.year != fin.year:
        return f'Del {inicio.day} de {MESES[inicio.month-1]} de {inicio.year} al {fin.day} de {MESES[fin.month-1]} de {fin.year}'
    if inicio.month != fin.month:
        return f'Del {inicio.day} de {MESES[inicio.month-1]} al {fin.day} de {MESES[fin.month-1]}'
    return f'Del {inicio.day} al {fin.day} de {MESES[fin.month-1]}'

def vista(datos, hoy):
    inicio, fin = periodo(hoy)
    fuentes = datos.get('fuentes', {})
    tarjetas = []
    for plataforma in PLATAFORMAS:
        fuente = fuentes.get(plataforma)
        entradas = []
        if fuente:
            for item in fuente.get('registros', []):
                try:
                    fecha = date.fromisoformat(item['fecha'])
                    if item.get('plataforma') == plataforma and not item.get('requiere_revision') and inicio <= fecha <= fin:
                        entradas.append(item)
                except (KeyError, TypeError, ValueError):
                    continue
        entradas.sort(key=lambda x: (x['fecha'], x.get('titulo', '').casefold()))
        tarjetas.append({'plataforma': plataforma,
                         'estado': 'parcial' if fuente else 'sin_datos',
                         'serie': next((x for x in entradas if x.get('tipo') == 'serie'), None),
                         'pelicula': next((x for x in entradas if x.get('tipo') == 'pelicula'), None),
                         'estrenos': entradas})
    return {'inicio': inicio.isoformat(), 'fin': fin.isoformat(), 'titulo_semana': etiqueta(inicio, fin), 'plataformas': tarjetas}
