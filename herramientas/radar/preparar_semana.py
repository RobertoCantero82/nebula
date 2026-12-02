"""Genera un JSON de previsualización, sin desplegar ni actualizar fuentes."""
import argparse
import json
import os
import tempfile
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from semana import PLATAFORMAS, vista
from radar_validacion import validar_registros

def preparar(datos, hoy):
    if not isinstance(datos, dict) or not isinstance(datos.get('fuentes'), dict):
        raise ValueError('El archivo de fuentes no es válido')
    for nombre, fuente in datos['fuentes'].items():
        if nombre not in PLATAFORMAS or not isinstance(fuente, dict):
            raise ValueError('Fuente desconocida o inválida')
        registros = fuente.get('registros')
        if not isinstance(registros, list):
            raise ValueError('Faltan los registros de la fuente')
        validar_registros(registros)
        if any(r['plataforma'] != nombre for r in registros):
            raise ValueError('Registro asignado a otra plataforma')
    return vista(datos, hoy)

def guardar(destino, datos):
    destino = Path(destino)
    destino.parent.mkdir(parents=True, exist_ok=True)
    fd, temporal = tempfile.mkstemp(prefix='.radar-', suffix='.json', dir=destino.parent)
    try:
        with os.fdopen(fd, 'w', encoding='utf-8') as archivo:
            json.dump(datos, archivo, ensure_ascii=False, indent=2)
            archivo.write('\n')
            archivo.flush()
            os.fsync(archivo.fileno())
        os.replace(temporal, destino)
    finally:
        if os.path.exists(temporal):
            os.unlink(temporal)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--entrada', required=True)
    parser.add_argument('--salida', required=True)
    args = parser.parse_args()
    entrada, salida = Path(args.entrada).resolve(), Path(args.salida).resolve()
    if entrada == salida:
        raise ValueError('La entrada y la salida deben ser archivos distintos')
    datos = json.loads(entrada.read_text(encoding='utf-8'))
    resultado = preparar(datos, datetime.now(ZoneInfo('Europe/Madrid')).date())
    guardar(salida, resultado)
    print(f"Vista de prueba preparada: {resultado['titulo_semana']}")

if __name__ == '__main__':
    main()
