import json
import subprocess
import sys
import tempfile
import unittest
from datetime import date
from pathlib import Path
from ejecutar_prueba import ejecutar


class TestEjecutar(unittest.TestCase):
    def test_fuente_fallida_conserva_datos_y_muestra_estado(self):
        registro = {'plataforma': 'Apple TV+', 'titulo': 'Serie anterior', 'tipo': 'serie',
                    'fecha': '2026-12-02', 'fuente': 'https://www.apple.com/'}
        previo = {'fuentes': {'Apple TV+': {'registros': [registro]}}}
        def simular(anterior, configuracion):
            return anterior, {'Apple TV+': {'estado': 'error', 'conservado': True}}
        resultado = ejecutar({'Apple TV+': [{}]}, previo, date(2026, 12, 2), simular)
        apple = next(x for x in resultado['semana']['plataformas'] if x['plataforma'] == 'Apple TV+')
        self.assertEqual(apple['serie']['titulo'], 'Serie anterior')
        self.assertEqual(resultado['informe']['Apple TV+']['estado'], 'error')

    def test_salida_no_sobrescribe_entrada(self):
        with tempfile.TemporaryDirectory() as carpeta:
            ruta = Path(carpeta) / 'config.json'
            ruta.write_text('{}', encoding='utf-8')
            proc = subprocess.run([sys.executable, 'ejecutar_prueba.py', '--config', str(ruta),
                                   '--salida', str(ruta)], capture_output=True)
            self.assertNotEqual(proc.returncode, 0)
            self.assertEqual(json.loads(ruta.read_text(encoding='utf-8')), {})


if __name__ == '__main__':
    unittest.main()
