import unittest
from max import extraer

URL = 'https://press-spain.max.com/post/avance-de-estrenos-de-diciembre-4'
HTML = '''<h1>Avance de estrenos de DICIEMBRE</h1><div class="padding-top-10">
<h2>SERIES</h2><p><span>5 de diciembre</span></p>
<p><strong>ASÍ ES FLORIDA, TÍO. Nueva temporada</strong></p><p>Una sinopsis.</p>
<h2>DOCUMENTALES</h2><p>2 de diciembre</p><p><strong>BAJO ASEDIO. Nuevo documental original</strong></p>
<h2>PELÍCULAS</h2><p>4 de diciembre</p><p><strong>MOTHER MARY</strong></p>
<p>Sinopsis de la película.</p><p>15 de diciembre</p><p>Los juegos del hambre</p>
<p>Los juegos del hambre: En llamas</p></div><h2>Últimas noticias</h2>'''

class TestMax(unittest.TestCase):
    def test_tipos_fechas_y_revision(self):
        registros = extraer(HTML, URL, 12, 2026)
        self.assertEqual([(r['titulo'], r['fecha'], r['tipo']) for r in registros], [
            ('ASÍ ES FLORIDA, TÍO', '2026-12-05', 'serie'),
            ('BAJO ASEDIO', '2026-12-02', 'documental'),
            ('MOTHER MARY', '2026-12-04', 'pelicula'),
            ('Los juegos del hambre', '2026-12-15', 'pelicula'),
            ('Los juegos del hambre: En llamas', '2026-12-15', 'pelicula')])
        self.assertTrue(all(r['requiere_revision'] for r in registros))

    def test_rechaza_mes_y_dominio(self):
        with self.assertRaises(ValueError):
            extraer(HTML, URL, 11, 2026)
        with self.assertRaises(ValueError):
            extraer(HTML, 'https://example.com/post/a', 12, 2026)

    def test_rechaza_fecha_invalida(self):
        with self.assertRaises(ValueError):
            extraer(HTML.replace('5 de diciembre', '35 de diciembre'), URL, 12, 2026)

if __name__ == '__main__':
    unittest.main()
