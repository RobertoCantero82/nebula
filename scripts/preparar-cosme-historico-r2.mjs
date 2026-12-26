import { readFile,writeFile,stat,unlink,readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { join } from 'node:path';
const exec=promisify(execFile);
const temp=process.env.RUNNER_TEMP;
if(!temp)throw new Error('Falta RUNNER_TEMP');
const plan=join(temp,'cosme-historico-plan.json');
const {filas}=JSON.parse(await readFile(new URL('./cosme-historico-r2.json',import.meta.url),'utf8'));
const manifest='public/cosme/tiras.json';
const sa=b=>createHash('sha256').update(b).digest('hex');
const ruta=f=>'/imagenes/cosme/'+f.fecha+'.png';
function valida(f) {
 return /^\d{4}-\d{2}-\d{2}$/.test(f.fecha) && f.fecha<='2026-12-24'
  && f.original==='https://diarionebula.es'+ruta(f)
  && new RegExp('^https://media\\.diarionebula\\.es/historico/cosme/'+f.fecha+'-q90-v1-[0-9a-f]{64}\\.webp$').test(f.remota);
}
async function comprobar(url) {
 const {stdout}=await exec('curl',['-sS','-I','--max-time','12','-o','/dev/null','-w','%{http_code}\t%{redirect_url}\t%{content_type}',url],{timeout:15000});
 return stdout.split('\t');
}
async function preparar(){
 const tiras=JSON.parse(await readFile(manifest,'utf8'));
 const cambios=[];
 async function una(f) {
  if(!valida(f))throw new Error('Ruta histórica incorrecta');
  const entrada=tiras.find(t=>t.fecha===f.fecha&&t.imagen===ruta(f));
  if(!entrada)return;
  try {
   const bytes=await readFile('public'+ruta(f));
   const hash=f.remota.match(/([0-9a-f]{64})\.webp$/)[1];
   if(sa(bytes)!==hash)throw new Error('El original ha cambiado');
   const [origen,destino]=await Promise.all([comprobar(f.original),comprobar(f.remota)]);
   if(origen[0]!=='301'||origen[1]!==f.remota||destino[0]!=='200'||!destino[2].startsWith('image/webp'))throw new Error('Redirección o imagen no confirmada');
   entrada.imagen=f.remota;entrada.ancho=f.ancho;entrada.alto=f.alto;
   cambios.push({ruta:ruta(f),remota:f.remota,bytes:f.bytes,fecha:f.fecha});
   console.log('Histórica verificada:',f.fecha);
  } catch(e) { console.warn('Conservo original',f.fecha,e.message); }
 }
 // Comprobación en paralelo limitada; si una ruta falla, se publica su PNG original.
 for(let i=0;i<filas.length;i+=6)await Promise.all(filas.slice(i,i+6).map(una));
 await writeFile(manifest,JSON.stringify(tiras,null,2)+'\n');
 await writeFile(plan,JSON.stringify(cambios));
 console.log('Rutas históricas confirmadas:',cambios.length,'de',filas.length);
}
async function archivos(dir) {
 let s=[];for(const e of await readdir(dir,{withFileTypes:true})){const f=join(dir,e.name);if(e.isDirectory())s.push(...await archivos(f));else if(e.isFile())s.push(f)}return s;
}
async function limpiar(){
 const cambios=JSON.parse(await readFile(plan,'utf8'));
 const generadas=JSON.parse(await readFile('dist/cosme/tiras.json','utf8'));
 const textos=(await archivos('dist')).filter(f=>/\.(?:html?|js|mjs|css|json|xml|svg|txt|md|map|rss|csv|ts|yml|yaml)$/i.test(f));
 const refs=new Set();
 for(const f of textos){const s=await readFile(f,'utf8');for(const c of cambios)if(s.includes(c.ruta.slice(1)))refs.add(c.ruta)}
 let retirados=0;
 for(const c of cambios){
  const f=filas.find(f=>ruta(f)===c.ruta&&f.fecha===c.fecha&&f.remota===c.remota);
  if(!f||!valida(f))throw new Error('Ruta no permitida');
  if(!generadas.some(t=>t.fecha===f.fecha&&t.imagen===f.remota)||refs.has(c.ruta)){console.log('Conservo copia local:',c.ruta);continue;}
  const path='dist'+c.ruta;
  if((await stat(path)).isFile()){await unlink(path);retirados+=c.bytes;console.log('Retirada solo del sitio generado:',c.ruta);}
 }
 console.log('Espacio retirado de la publicación:',retirados,'bytes. Los originales siguen en el repositorio.');
}
if(process.argv.includes('--limpiar'))await limpiar();
else await preparar();
