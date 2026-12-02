import json
import tempfile
import unittest
from datetime import date
from pathlib import Path
from preparar_semana import preparar, guardar
from semana import periodo, etiqueta

class TestRadar(unittest.TestCase):
    def test_semana_cruza_meses(self):
        inicio, fin = periodo(date(2026, 12, 2))
        self.assertEqual(etiqueta(inicio, fin), 'Del 30 de noviembre al 6 de diciembre')

    def test_semana_cruza_anos(self):
        inicio, fin = periodo(date(2027, 1, 1))
        self.assertEqual(etiqueta(inicio, fin), 'Del 28 de diciembre de 2026 al 3 de enero de 2027')

    def test_fuente_parcial_y_registros_revision(self):
        registro = {'plataforma':'Apple TV+', 'titulo':'Serie', 'tipo':'serie', 'fecha':'2026-12-02', 'fuente':'https://www.apple.com/es/tv-pr/originals/bad-monkey/'}
        revision = dict(registro, titulo='Pendiente', tipo='pelicula', requiere_revision=True)
        datos = preparar({'fuentes': {'Apple TV+': {'registros': [registro, revision]}}}, date(2026, 12, 2))
        apple = next(p for p in datos['plataformas'] if p['plataforma']=='Apple TV+')
        netflix = next(p for p in datos['plataformas'] if p['plataforma']=='Netflix')
        self.assertEqual(len(datos['plataformas']), 9)
        self.assertEqual(apple['serie']['titulo'], 'Serie')
        self.assertIsNone(apple['pelicula'])
        self.assertEqual(apple['estado'], 'parcial')
        self.assertEqual(netflix['estado'], 'sin_datos')

    def test_datos_invalidos_conservan_archivo(self):
        with tempfile.TemporaryDirectory() as carpeta:
            destino = Path(carpeta)/'vista.json'
            destino.write_text('anterior', encoding='utf-8')
            with self.assertRaises(ValueError):
                guardar(destino, preparar({'fuentes': {'Netflix': {'registros': [{'titulo':'sin fecha'}]}}}, date(2026, 12, 2)))
            self.assertEqual(destino.read_text(encoding='utf-8'), 'anterior')

    def test_fuente_plataforma_incorrecta(self):
        registro = {'plataforma':'Apple TV+', 'titulo':'Serie', 'tipo':'serie', 'fecha':'2026-12-02', 'fuente':'https://www.apple.com/'}
        with self.assertRaises(ValueError):
            preparar({'fuentes': {'Netflix': {'registros': [registro]}}}, date(2026, 12, 2))

    def test_guardar_json(self):
        with tempfile.TemporaryDirectory() as carpeta:
            destino = Path(carpeta)/'vista.json'
            guardar(destino, preparar({'fuentes': {}}, date(2026, 12, 2)))
            self.assertEqual(json.loads(destino.read_text(encoding='utf-8'))['inicio'], '2026-11-30')

if __name__ == '__main__':
    unittest.main()
