"""Recoge fuentes configuradas y genera un informe semanal de prueba."""
import argparse
import json
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from preparar_semana import guardar, preparar
from recoger_prueba import recoger


def ejecutar(configuracion, previo, hoy, recolector=recoger):
    if not isinstance(configuracion, dict) or not configuracion:
        raise ValueError('La configuración debe contener fuentes')
    estado, informe = recolector(previo, configuracion)
    return {'aviso': 'Vista de prueba; cobertura parcial', 'estado': estado,
            'informe': informe, 'semana': preparar(estado, hoy)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--config', required=True, help='JSON con fuentes y URL')
    parser.add_argument('--previo', help='Informe anterior, si existe')
    parser.add_argument('--salida', required=True, help='Ruta del nuevo informe de prueba')
    args = parser.parse_args()
    config = Path(args.config).resolve()
    salida = Path(args.salida).resolve()
    previo = Path(args.previo).resolve() if args.previo else None
    if salida == config or salida == previo:
        parser.error('La salida debe ser distinta de los archivos de entrada')
    configuracion = json.loads(config.read_text(encoding='utf-8'))
    anterior = json.loads(previo.read_text(encoding='utf-8'))['estado'] if previo else {'fuentes': {}}
    resultado = ejecutar(configuracion, anterior, datetime.now(ZoneInfo('Europe/Madrid')).date())
    guardar(salida, resultado)
    print(json.dumps({'archivo': str(salida), 'fuentes': resultado['informe']}, ensure_ascii=False))
    if any(item.get('estado') == 'error' for item in resultado['informe'].values()):
        raise SystemExit(1)


if __name__ == '__main__':
    main()
