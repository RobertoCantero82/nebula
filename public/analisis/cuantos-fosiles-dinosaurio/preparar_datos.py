"""Preparo el EDA con la biblioteca estándar de Python, sin recalcular el Excel."""
from pathlib import Path
from zipfile import ZipFile
import xml.etree.ElementTree as E
import csv, json, re, hashlib, statistics

NS={'m':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
def leer_xlsx(path):
    with ZipFile(path) as z:
        strings=[''.join(t.itertext()) for t in E.fromstring(z.read('xl/sharedStrings.xml')).findall('m:si',NS)]
        rel={r.attrib['Id']:r.attrib['Target'].lstrip('/') for r in E.fromstring(z.read('xl/_rels/workbook.xml.rels'))}
        hojas={}
        for sh in E.fromstring(z.read('xl/workbook.xml')).findall('m:sheets/m:sheet',NS):
            target=rel[sh.attrib['{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id']]
            if not target.startswith('xl/'): target='xl/'+target
            rows=[]
            for row in E.fromstring(z.read(target)).findall('m:sheetData/m:row',NS):
                out={'fila_excel':int(row.attrib['r'])}
                for cell in row.findall('m:c',NS):
                    value=cell.find('m:v',NS)
                    text=value.text if value is not None else ''
                    if cell.attrib.get('t')=='s' and text: text=strings[int(text)]
                    if cell.attrib.get('t')=='inlineStr': text=''.join(cell.find('m:is',NS).itertext())
                    out[re.sub(r'\d','',cell.attrib['r'])]=text or ''
                rows.append(out)
            hojas[sh.attrib['name']]=rows
        return hojas

def guardar_csv(path,rows):
    with path.open('w',encoding='utf-8',newline='') as f:
        w=csv.DictWriter(f,fieldnames=list(rows[0])); w.writeheader(); w.writerows(rows)

def preparar(raiz):
    raiz=Path(raiz)
    fuente=raiz/'Theropod_Completeness_Datasheet.xlsx'
    hojas=leer_xlsx(fuente)
    especimenes=[]
    for row in hojas['SCM2']:
        if not row.get('D') or not row.get('AP') or row.get('I') in ['Max composite','Min composite','Average composite']: continue
        try: valor=float(row['AP'])
        except ValueError: continue
        especimenes.append({'taxon':row['D'].strip(),'ejemplar':row.get('H','').strip(),'tipo':row.get('I','').strip(),'scm_individual':valor,'partes_original':row.get('K',''),'referencias_original':row.get('G',''),'fila_scm2':row['fila_excel']})
    datos=[]
    for row in hojas['Summary']:
        if row.get('F') not in ['v','vg','i']: continue
        taxon=row['C'].strip()
        encontrados=[s for s in especimenes if s['taxon']==taxon]
        mejor=max(encontrados,key=lambda s:s['scm_individual']) if encontrados else None
        datos.append({'taxon':taxon,'genero':row.get('D','').strip(),'especie':row.get('E','').strip(),'estado_original':row['F'],'ejemplares_registrados':int(row['AD']),'scm2':float(row['G']),'mejor_individual':mejor['scm_individual'] if mejor else None,'ejemplar_mejor':mejor['ejemplar'] if mejor else '', 'partes_mejor_original':mejor['partes_original'] if mejor else '', 'fila_summary':row['fila_excel']})
    assert len(datos)==455 and len({d['taxon'] for d in datos})==455
    assert all(0<=d['scm2']<=100.000001 and d['ejemplares_registrados']>=1 for d in datos)
    # mantengo los cruces ausentes como nulos y no adivino equivalencias entre nombres
    # conservo la clasificación y los valores originales, incluidos posibles redondeos
    guardar_csv(raiz/'taxones.csv',datos)
    guardar_csv(raiz/'ejemplares.csv',especimenes)
    (raiz/'datos_web.json').write_text(json.dumps(datos,ensure_ascii=False),encoding='utf-8')
    manifiesto={'fuente':'Cashmore y Butler (2019), Dryad','doi_datos':'https://doi.org/10.5061/dryad.37c840g','doi_estudio':'https://doi.org/10.1111/pala.12436','corte_datos':'2018-12','consulta':'2026-11-30','archivo':fuente.name,'sha256':hashlib.sha256(fuente.read_bytes()).hexdigest(),'tamano_bytes':fuente.stat().st_size,'hojas':list(hojas),'formulas':'Leo los valores almacenados por los autores; no recalculo fórmulas ni sustituyo resultados ausentes por cero.','recuento':'Uso AD de Summary; no sumo filas de ejemplares. Algunas filas agrupan restos y el estudio deja de incorporar ejemplares al alcanzar SCM2=100. El número no es un censo exhaustivo de individuos actuales.','clasificacion':'Conservo v (especie válida), vg (género válido) e i (indeterminado) según el archivo de 2019. No actualizo su taxonomía.'}
    (raiz/'procedencia.json').write_text(json.dumps(manifiesto,ensure_ascii=False,indent=2),encoding='utf-8')
    return datos

def analizar(datos):
    def resumen(filas):
        valores=[d['scm2'] for d in filas]
        return {'n':len(filas),'un_ejemplar':sum(d['ejemplares_registrados']==1 for d in filas),'pct_un_ejemplar':100*sum(d['ejemplares_registrados']==1 for d in filas)/len(filas),'mediana_scm2':statistics.median(valores),'menos_10':sum(v<10 for v in valores),'menos_25':sum(v<25 for v in valores),'menos_50':sum(v<50 for v in valores)}
    grupos=[]
    for label,a,b in [('1',1,1),('2–5',2,5),('6–10',6,10),('11 o más',11,10**9)]:
        filas=[d for d in datos if a<=d['ejemplares_registrados']<=b]
        grupos.append({'grupo':label,**resumen(filas)})
    return {'todos':resumen(datos),'solo_v':resumen([d for d in datos if d['estado_original']=='v']),'grupos':grupos,'seleccion':[d for d in datos if d['taxon'] in ['Compsognathus longipes','Spinosaurus aegyptiacus','Tyrannosaurus rex','Velociraptor mongoliensis','Velociraptor osmolskae','Deinocheirus mirificus']]}

if __name__=='__main__':
    raiz=Path(__file__).resolve().parent
    datos=preparar(raiz)
    result=analizar(datos)
    (raiz/'resultados.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
    print(json.dumps(result,ensure_ascii=False,indent=2))
