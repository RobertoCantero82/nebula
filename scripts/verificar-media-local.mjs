import { readFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify,parseArgs } from 'node:util';
import { fileURLToPath,pathToFileURL } from 'node:url';
import { resolve,extname } from 'node:path';
import yaml from 'js-yaml';
const exec=promisify(execFile), root=fileURLToPath(new URL('../',import.meta.url));
const imagenes=new Set(['.png','.jpg','.jpeg','.webp','.avif','.gif','.svg','.ico']);
const campos=['imagenPortada','imagenApertura'];
const front=/^---\r?\n([\s\S]*?)\r?\n---(?=\r?\n|$)/;
export function esRemota(url,{cosme=false}={}){
 if(typeof url!=='string')return false;
 let u;try{u=new URL(url);}catch{return false;}
 if(u.protocol!=='https:'||u.host!=='media.diarionebula.es'||u.username||u.password||u.search||u.hash)return false;
 return (cosme?['/cosme/','/historico/cosme/']:['/portadas/','/historico/portadas/','/imagenes/']).some(p=>u.pathname.startsWith(p));
}
const parse=text=>text?yaml.load(text.match(front)?.[1]??'',{schema:yaml.JSON_SCHEMA})??{}:{};
async function git(args){return (await exec('git',args,{cwd:root,maxBuffer:40*1024*1024})).stdout;}
async function anterior(p){try{return await git(['show','HEAD:'+p]);}catch{return '';}}
async function contenido(p,staged){return staged?git(['show',':'+p]):readFile(resolve(root,p),'utf8');}
async function comprobar(url){
 const r=await fetch(url,{method:'HEAD',signal:AbortSignal.timeout(12000),redirect:'error'});
 if(!r.ok||!r.headers.get('content-type')?.toLowerCase().startsWith('image/'))throw Error('Imagen no accesible: '+url);
}
async function verificar(staged){
 const tracked=(await git(staged?['diff','--cached','--name-only','-z','--diff-filter=ACMR']:['diff','HEAD','--name-only','-z','--diff-filter=ACMR'])).split('\0').filter(Boolean);
 const others=staged?[]:(await git(['ls-files','--others','--exclude-standard','-z'])).split('\0').filter(Boolean);
 const files=[...new Set([...tracked,...others])], errors=[], verify=new Set();
 for(const file of files){
  if(file.startsWith('public/imagenes/')&&imagenes.has(extname(file).toLowerCase()))errors.push('Archivo de imagen en Git: '+file+'. Sube la imagen antes de añadirla al repositorio.');
  if(/^src\/content\/(?:actualidad|articulos)\/.+\.md$/.test(file)){
   const next=parse(await contenido(file,staged)),prev=parse(await anterior(file));
   for(const c of campos){if(!next[c]||next[c]===prev[c])continue;if(!esRemota(next[c]))errors.push(file+' '+c+': usa una URL verificada de media.diarionebula.es (no una imagen local o de un tercero).');else verify.add(next[c]);}
  }else if(file==='public/cosme/tiras.json'){
   const next=JSON.parse(await contenido(file,staged)),prevText=await anterior(file),prev=new Map((prevText?JSON.parse(prevText):[]).map(t=>[t.fecha,t.imagen]));
   for(const t of next){if(prev.get(t.fecha)===t.imagen)continue;if(!esRemota(t.imagen,{cosme:true}))errors.push('Cosme '+t.fecha+': usa una URL verificada de media.diarionebula.es/cosme/.');else verify.add(t.imagen);}
  }
 }
 if(errors.length)throw Error(errors.join('\n'));
 for(const url of verify)await comprobar(url);
 console.log('Media verificada: '+verify.size+' URL nuevas o modificadas, sin archivos de imagen añadidos a Git.');
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){try{const {values}=parseArgs({options:{staged:{type:'boolean'}},strict:true});await verificar(!!values.staged);}catch(e){console.error('No publicar:\n'+e.message);process.exitCode=1;}}
