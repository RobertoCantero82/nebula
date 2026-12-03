"""Añade registros revisados manualmente a un informe de prueba existente."""
import copy
import json
import sys
from datetime import datetime, timezone
from pathlib import Path
from radar_validacion import validar_registros
from preparar_semana import guardar, preparar


def incorporar(informe, entradas, hoy):
    validar_registros(entradas)
    nuevo = copy.deepcopy(informe)
    fuentes = nuevo['estado']['fuentes']
    for entrada in entradas:
        if entrada.get('requiere_revision'):
            raise ValueError('Un registro editorial no puede estar pendiente de revisión')
        plataforma = entrada['plataforma']
        fuente = fuentes.setdefault(plataforma, {'registros': [], 'revision': [], 'cobertura': 'parcial_sin_verificar'})
        registros = fuente['registros']
        clave = (entrada['titulo'].strip().casefold(), entrada['fecha'], entrada.get('temporada'))
        if any((r['titulo'].strip().casefold(), r['fecha'], r.get('temporada')) == clave for r in registros):
            continue
        registros.append(copy.deepcopy(entrada))
        fuente['actualizado'] = datetime.now(timezone.utc).isoformat()
        validar_registros(registros)
    nuevo['semana'] = preparar(nuevo['estado'], hoy)
    return nuevo


def main():
    if len(sys.argv) != 4:
        raise SystemExit('Uso: editorial.py informe.json entradas.json salida.json')
    informe, entradas, salida = map(Path, sys.argv[1:])
    if salida.resolve() in (informe.resolve(), entradas.resolve()):
        raise ValueError('La salida debe ser distinta de los archivos de entrada')
    from zoneinfo import ZoneInfo
    hoy = datetime.now(ZoneInfo('Europe/Madrid')).date()
    resultado = incorporar(json.loads(informe.read_text(encoding='utf-8')),
                            json.loads(entradas.read_text(encoding='utf-8')), hoy)
    guardar(salida, resultado)
    print('Entradas editoriales incorporadas en una vista de prueba.')


if __name__ == '__main__':
    main()
