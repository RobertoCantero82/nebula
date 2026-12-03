import unittest
from datetime import date
from descubrir_movistar import descubrir


class TestDescubrir(unittest.TestCase):
    def test_notas_del_mes_y_host_permitido(self):
        html = '''<a href="/comunicacion/notas-de-prensa/cine/">Estrenos de cine en diciembre 2026</a>
        <a href="https://otro.example/comunicacion/notas-de-prensa/falsa">Estrenos de cine en diciembre 2026</a>
        <a href="/comunicacion/notas-de-prensa/series/">Diciembre 2026: estrenos de series internacionales</a>
        <a href="/comunicacion/notas-de-prensa/anterior/">Estrenos de cine en diciembre 2025</a>'''
        resultados = descubrir(html, date(2026, 12, 3))
        self.assertEqual({x['tipo'] for x in resultados}, {'pelicula', 'serie'})
        self.assertTrue(all(x['mes'] == 12 and x['anio'] == 2026 for x in resultados))
        self.assertTrue(all(x['url'].startswith('https://www.movistarplus.es/') for x in resultados))

    def test_siguiente_mes_y_cambio_de_ano(self):
        html = '<a href="/comunicacion/notas-de-prensa/enero/">Estrenos de cine en enero 2027</a>'
        self.assertEqual(descubrir(html, date(2026, 12, 20)), [])
        self.assertEqual(descubrir(html, date(2026, 12, 28))[0]['anio'], 2027)


if __name__ == '__main__':
    unittest.main()
