import csv, json, statistics, math
from pathlib import Path
P=Path(__file__).resolve().parent
rows=list(csv.DictReader((P/'serie_mensual.csv').open(encoding='utf-8')))
q=[100*int(r['electricos_puros'])/int(r['turismos_nuevos']) for r in rows]
def linear_forecast(series,h,window=24):
    z=series[-window:]; xm=(len(z)-1)/2; ym=statistics.mean(z)
    slope=sum((i-xm)*(y-ym) for i,y in enumerate(z))/sum((i-xm)**2 for i in range(len(z)))
    return max(0,min(100,ym+slope*(len(z)-1+h-xm)))
def ref(series,h): return series[-12+(h-1)%12]
test=[]
for i in range(34,len(q)):
    origin=i-12; train=q[:origin+1]; pred=linear_forecast(train,12); baseline=ref(train,12)
    test.append({'mes':rows[i]['mes'],'real':q[i],'modelo':pred,'referencia':baseline})
for key in ('modelo','referencia'):
    print(key,'MAE',statistics.mean(abs(a[key]-a['real']) for a in test))
slope_forecasts=[linear_forecast(q,h) for h in range(1,121)]
cross=next((i+1 for i,v in enumerate(slope_forecasts) if v>50),None)
print('ultimo',rows[-1]['mes'],q[-1],'en12',slope_forecasts[11],'cruce_meses',cross, 'tests',len(test))
with (P/'validacion.csv').open('w',newline='',encoding='utf-8') as f:
 w=csv.DictWriter(f,fieldnames=test[0]);w.writeheader();w.writerows(test)
(P/'resultados.json').write_text(json.dumps({'ultimo_mes':rows[-1]['mes'],'cuota_ultimo':q[-1],'pronostico_12_meses':slope_forecasts[11],'meses_hasta_50':cross,'mae_modelo':statistics.mean(abs(a['modelo']-a['real']) for a in test),'mae_referencia':statistics.mean(abs(a['referencia']-a['real']) for a in test),'test':len(test)},indent=2),encoding='utf-8')
