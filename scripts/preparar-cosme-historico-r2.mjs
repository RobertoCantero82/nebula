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
const espera=ms=>new Promise(r=>setTimeout(r,ms));
function valida(f) {
 return /^\d{4}-\d{2}-\d{2}$/.test(f.fecha) && f.fecha<='2026-12-24'
  && f.original==='https://diarionebula.es'+ruta(f)
  && new RegExp('^https://media\\.diarionebula\\.es/historico/cosme/'+f.fecha+'-q90-v1-[0-9a-f]{64}\\.webp$').test(f.remota)
  && /^[0-9a-f]{64}$/.test(f.sha256)
  && Number.isInteger(f.optimizada)&&f.optimizada>0&&Number.isInteger(f.ancho)&&f.ancho>0&&Number.isInteger(f.alto)&&f.alto>0;
}
async function comprobar(url) {
 const {stdout}=await exec('curl',['-sS','-I','--max-time','12','-o','/dev/null','-w','%{http_code}\t%{redirect_url}\t%{content_type}\t%header{content-length}',url],{timeout:15000});
 return stdout.split('\t');
}
async function comprobarContenido(f){
 const {stdout}=await exec('curl',['-fsSL','--max-time','20',f.remota],{encoding:'buffer',timeout:23000,maxBuffer:8*1024*1024});
 if(stdout.length!==f.optimizada||sa(stdout)!==f.sha256)throw Error('El contenido WebP no coincide con la copia verificada');
}
async function verificar(f) {
 let error;
 for(let i=0;i<3;i++){
  try {
   const [origen,destino]=await Promise.all([comprobar(f.original),comprobar(f.remota)]);
   if(origen[0]!=='301'||origen[1]!==f.remota)throw Error('La redirección histórica no coincide');
   if(destino[0]!=='200'||!destino[2].startsWith('image/webp'))throw Error('El WebP histórico no está disponible');
   if(destino[3]&&Number(destino[3])!==f.optimizada)throw Error('Longitud del WebP histórico inesperada');
   if(!destino[3]||process.argv.includes('--verificar-contenido'))await comprobarContenido(f);
   return;
  }catch(e){error=e;if(i<2)await espera(600*(i+1));}
 }
 throw new Error('R2 histórico de Cosme no disponible o no verificado: '+f.fecha+'. No publicar. '+error.message);
}
async function preparar(){
 const tiras=JSON.parse(await readFile(manifest,'utf8'));
 const cambios=[];
 // El manifest versionado utiliza las URLs remotas. Un fallo detiene la publicación;
 // jamás se devuelve una ruta local que se haya retirado de Git.
 if(filas.length!==23||new Set(filas.map(f=>f.fecha)).size!==filas.length)throw Error('Inventario histórico incompleto');
 async function una(f){
  if(!valida(f))throw Error('Ruta histórica incorrecta');
  const matches=tiras.filter(t=>t.fecha===f.fecha);
  if(matches.length!==1||matches[0].imagen!==f.remota||matches[0].ancho!==f.ancho||matches[0].alto!==f.alto)throw Error('Manifest histórico no coincide: '+f.fecha);
  // Si alguien recupera un PNG de la copia de seguridad, comprobarlo; no es necesario para publicar.
  try{
   const bytes=await readFile('public'+ruta(f));const hash=f.remota.match(/([0-9a-f]{64})\.webp$/)[1];
   if(sa(bytes)!==hash)throw Error('El original restaurado no coincide: '+f.fecha);
  }catch(e){if(e.code!=='ENOENT')throw e;}
  await verificar(f);
  cambios.push({ruta:ruta(f),remota:f.remota,bytes:f.bytes,fecha:f.fecha});
  console.log('Histórica verificada:',f.fecha);
 }
 for(let i=0;i<filas.length;i+=6)await Promise.all(filas.slice(i,i+6).map(una));
 await writeFile(plan,JSON.stringify(cambios));
 console.log('Rutas históricas confirmadas:',cambios.length,'de',filas.length);
}
async function archivos(dir) {
 let s=[];for(const e of await readdir(dir,{withFileTypes:true})){const f=join(dir,e.name);if(e.isDirectory())s.push(...await archivos(f));else if(e.isFile())s.push(f)}return s;
}
async function limpiar(){
 const cambios=JSON.parse(await readFile(plan,'utf8'));
 if(cambios.length!==filas.length)throw Error('Plan histórico incompleto');
 const generadas=JSON.parse(await readFile('dist/cosme/tiras.json','utf8'));
 const textos=(await archivos('dist')).filter(f=>/\.(?:html?|js|mjs|css|json|xml|svg|txt|md|map|rss|csv|ts|yml|yaml)$/i.test(f));
 const refs=new Set();
 for(const f of textos){const s=await readFile(f,'utf8');for(const c of cambios)if(s.includes(c.ruta.slice(1)))refs.add(c.ruta)}
 if(refs.size)throw Error('Quedan referencias históricas locales en la web: '+[...refs].join(', '));
 let retirados=0;
 for(const c of cambios){
  const f=filas.find(f=>ruta(f)===c.ruta&&f.fecha===c.fecha&&f.remota===c.remota);
  if(!f||!valida(f))throw Error('Ruta no permitida');
  if(!generadas.some(t=>t.fecha===f.fecha&&t.imagen===f.remota&&t.ancho===f.ancho&&t.alto===f.alto))throw Error('Manifest generado incorrecto: '+f.fecha);
  const path='dist'+c.ruta;
  try{const s=await stat(path);if(!s.isFile())throw Error('Ruta de salida inesperada: '+path);await unlink(path);retirados+=s.size;}
  catch(e){if(e.code!=='ENOENT')throw e;}
 }
 console.log('23 tiras históricas remotas verificadas; duplicados residuales retirados de dist:',retirados,'bytes.');
}
if(process.argv.includes('--limpiar'))await limpiar();
else await preparar();
