from pathlib import Path
import json, re, xml.etree.ElementTree as ET
from html.parser import HTMLParser
from urllib.parse import urlparse

root = Path('dist')
class Head(HTMLParser):
    def __init__(self):
        super().__init__(); self.titles = 0; self.canonical = []; self.jsonld = []; self._json = False; self.buffer = ''; self.in_head = False
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'head': self.in_head = True
        if tag == 'title' and self.in_head: self.titles += 1
        if tag == 'link' and a.get('rel') == 'canonical': self.canonical.append(a.get('href'))
        if tag == 'script' and a.get('type') == 'application/ld+json': self._json = True; self.buffer = ''
    def handle_data(self, data):
        if self._json: self.buffer += data
    def handle_endtag(self, tag):
        if tag == 'head': self.in_head = False
        if tag == 'script' and self._json: self.jsonld.append(json.loads(self.buffer)); self._json = False

sitemap = ET.parse(root / 'sitemap.xml')
urls = [e.text for e in sitemap.findall('.//{*}loc')]
assert len(urls) == len(set(urls))
for url in urls:
    path = urlparse(url).path.strip('/')
    html = root / path / 'index.html'
    assert html.is_file(), f'Falta {url}'
    parser = Head(); parser.feed(html.read_text(encoding='utf-8'))
    assert parser.titles == 1 and parser.canonical == [url], f'Metadatos incorrectos: {url}'
    if path.startswith(('articulos/', 'actualidad/')):
        assert len(parser.jsonld) == 1, f'JSON-LD ausente o duplicado: {url}'
        data = parser.jsonld[0]
        assert data['@type'] in ('Article', 'NewsArticle') and data.get('datePublished') and data.get('author') and data.get('headline')
        assert '<time ' in html.read_text(encoding='utf-8'), f'Fecha no visible: {url}'
index = json.loads((root / 'indice-busqueda.json').read_text(encoding='utf-8'))
for item in index:
    assert (root / item['ruta'].strip('/') / 'index.html').is_file(), item['ruta']
assert 'indice-busqueda-nebula' not in (root / 'index.html').read_text(encoding='utf-8')
assert 'noindex' in (root / 'club-101/gestionar/index.html').read_text(encoding='utf-8')
print(f'Verificadas {len(urls)} URL del sitemap y {len(index)} entradas de búsqueda.')
