from html.parser import HTMLParser
from datetime import datetime
from urllib.parse import urlparse
import re

class Cards(HTMLParser):
 def __init__(self): super().__init__(convert_charrefs=True); self.anchor=None; self.capture=None; self.depth=0; self.text=[]; self.items=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=="a" and "netflix.com/watch/" in a.get("href",""):
   self.anchor={"url":a["href"],"title":"","date":""}; self.depth=1; return
  if self.anchor is None: return
  if tag not in {"img","br","input","meta","link","hr","source","wbr","area","embed","param","track"}: self.depth+=1
  if tag=="p" and "__TitleText" in a.get("class",""): self.capture="title"; self.text=[]
  elif tag=="p" and "__DateText" in a.get("class",""): self.capture="date"; self.text=[]
 def handle_data(self,data):
  if self.capture: self.text.append(data)
 def handle_endtag(self,tag):
  if self.anchor is None:return
  if self.capture and tag=="p": self.anchor[self.capture]=" ".join("".join(self.text).split()); self.capture=None
  self.depth-=1
  if tag=="a" and self.depth<=0: self.items.append(self.anchor); self.anchor=None

def extraer(html, tipo="desconocido"):
 if tipo not in {"serie","pelicula","desconocido"}: raise ValueError("Tipo inválido")
 parser=Cards(); parser.feed(html); out=[]
 for card in parser.items:
  if not card["title"] or not re.fullmatch(r"\d{1,2}/\d{1,2}/\d{4}",card["date"]): raise ValueError("Formato de tarjeta desconocido")
  fecha=datetime.strptime(card["date"],"%d/%m/%Y").date().isoformat()
  u=urlparse(card["url"])
  if u.scheme!="https" or u.hostname not in {"www.netflix.com","netflix.com"}: raise ValueError("Enlace inválido")
  out.append({"titulo":card["title"],"fecha":fecha,"tipo":tipo,"plataforma":"Netflix","fuente":"https://about.netflix.com/es_es/new-to-watch","enlace":card["url"]})
 if not out: raise ValueError("Sin tarjetas: la página puede haber cambiado o requerir JavaScript")
 return out
