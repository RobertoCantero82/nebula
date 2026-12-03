from datetime import date
import unittest
from editorial import incorporar

ENTRADA = {'titulo': 'Ejemplo', 'fecha': '2026-12-03', 'tipo': 'serie',
           'plataforma': 'Disney+', 'fuente': 'https://example.com/fuente'}

class TestEditorial(unittest.TestCase):
    def test_incorpora_y_evitar_duplicados(self):
        informe = {'estado': {'fuentes': {}}, 'informe': {}, 'semana': {}}
        nuevo = incorporar(informe, [ENTRADA], date(2026, 12, 3))
        doble = incorporar(nuevo, [ENTRADA], date(2026, 12, 3))
        self.assertEqual(len(doble['estado']['fuentes']['Disney+']['registros']), 1)
        tarjeta = next(t for t in nuevo['semana']['plataformas'] if t['plataforma'] == 'Disney+')
        self.assertEqual(tarjeta['serie']['titulo'], 'Ejemplo')
        self.assertEqual(informe['estado']['fuentes'], {})

    def test_rechaza_pendiente(self):
        informe = {'estado': {'fuentes': {}}, 'informe': {}, 'semana': {}}
        with self.assertRaises(ValueError):
            incorporar(informe, [dict(ENTRADA, requiere_revision=True)], date(2026, 12, 3))

    def test_rechaza_fecha_invalida(self):
        informe = {'estado': {'fuentes': {}}, 'informe': {}, 'semana': {}}
        with self.assertRaises(ValueError):
            incorporar(informe, [dict(ENTRADA, fecha='2026-02-31')], date(2026, 12, 3))
