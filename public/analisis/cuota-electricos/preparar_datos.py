import csv, io, zipfile, requests
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent
WIDTHS = [8,1,8,30,22,1,21,2,1,5,6,6,6,3,2,2,2,2,24,2,2,1,8,5,8,1]
CUTS = [sum(WIDTHS[:i]) for i in range(len(WIDTHS)+1)]
def get(period):
    year, month = period
    url = f'https://www.dgt.es/microdatos/salida/{year}/{month}/vehiculos/matriculaciones/export_mensual_mat_{year}{month:02}.zip'
    r = requests.get(url, timeout=90); r.raise_for_status()
    z=zipfile.ZipFile(io.BytesIO(r.content)); names=[n for n in z.namelist() if n.lower().endswith('.txt')]
    if len(names)!=1: raise ValueError(url)
    total=bev=0
    with z.open(names[0]) as f:
        next(f)
        for line in f:
            if len(line)<CUTS[26]: raise ValueError('Registro incompleto')
            if line[CUTS[7]:CUTS[8]].strip()!=b'40' or line[CUTS[25]:CUTS[26]].strip()!=b'N': continue
            total+=1
            if line[CUTS[8]:CUTS[9]].strip()==b'2': bev+=1
    print(year, month, total, bev, flush=True)
    return [f'{year}-{month:02}',total,bev,url]
if __name__=='__main__':
    periods=[(y,m) for y in range(2023,2027) for m in range(1,13) if (y,m)<=(2026,10)]
    with ThreadPoolExecutor(max_workers=5) as pool: rows=list(pool.map(get,periods))
    with (ROOT/'serie_mensual.csv').open('w',encoding='utf-8',newline='') as f:
        w=csv.writer(f); w.writerow(['mes','turismos_nuevos','electricos_puros','fuente']); w.writerows(rows)
