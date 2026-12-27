import {readFile,writeFile,mkdir,copyFile,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {join,basename,extname,dirname} from 'node:path';
import yaml from 'js-yaml';
import sharp from 'sharp';
const exec=promisify(execFile), temp=process.env.RUNNER_TEMP;
if(!temp)throw new Error('Falta RUNNER_TEMP');
const dir=join(temp,'nebula-portadas-migracion');
const inv=join(dir,'inventario.json'), backup=join(dir,'respaldo');
const root='https://diarionebula.es', base='https://media.diarionebula.es';
const endpoint='https://f57e8cbef1d557a04141dc09352a13a4.r2.cloudflarestorage.com';
const bucket='nebula-media';
const sha=b=>createHash('sha256').update(b).digest('hex');
const digestGit=b=>createHash('sha1').update(Buffer.from('blob '+b.length+'\0')).update(b).digest('hex');
const formats=new Set(['.png','.jpg','.jpeg','.webp','.avif','.gif','.svg']);
const type={'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.gif':'image/gif','.svg':'image/svg+xml'};
const front=/^---\r?\n([\s\S]*?)\r?\n---(?=\r?\n|$)/;
const codePath=p=>p.split('/').map(encodeURIComponent).join('/');
const stems=p=>p.slice(0,-extname(p).length).toLowerCase();
const valid=p=>p.startsWith('public/imagenes/')&&!p.startsWith('public/imagenes/cosme/')&&formats.has(extname(p).toLowerCase());
async function tracked(...paths){return (await exec('git',['ls-files','-z',...paths],{maxBuffer:10e6})).stdout.split('\0').filter(Boolean);}
async function scan(){
  await mkdir(backup,{recursive:true});
  const all=(await tracked('public/imagenes')).filter(valid), set=new Set(all);
  const local=new Map(), remote=[], unresolved=[], unhandled=[];
  function add(p,src,field){if(!local.has(p))local.set(p,{path:p,refs:[]});const f=local.get(p);if(src)f.refs.push({file:src,field});}
  function resolve(s,field,file){
    if(typeof s!=='string'||!s.trim())return;
    if(s.startsWith(base+'/')){remote.push({file,field,url:s});return;}
    let v=s.trim();
    if(v.startsWith('url('))v=v.slice(4,-1).trim().replace(/^['"]|['"]$/g,'');
    if(!/^\/(?:imagenes|img|images)\//i.test(v)&&!/^https?:\/\//i.test(v)){
      if(field==='fondoPortada')return;
      unhandled.push({file,field,value:v});return;
    }
    let u;try{u=new URL(v,root);}catch{unresolved.push({file,field,value:v});return;}
    if(!['diarionebula.es','www.diarionebula.es','robertocantero82.github.io'].includes(u.hostname)){remote.push({file,field,url:v});return;}
    const p='public'+decodeURIComponent(u.pathname.replace(/^\/nebula(?=\/)/,''));
    if(!set.has(p)){unresolved.push({file,field,value:v,path:p});return;}
    add(p,file,field);
  }
  for(const file of (await tracked('src/content/actualidad','src/content/articulos')).filter(p=>p.endsWith('.md'))){
    const text=await readFile(file,'utf8'), m=text.match(front);
    if(!m)throw Error('Falta front matter: '+file);
    const f=yaml.load(m[1],{schema:yaml.JSON_SCHEMA});
    for(const field of ['imagenPortada','imagenApertura','fondoPortada'])if(f[field])resolve(f[field],field,file);
  }
  // Incluye portadas antiguas sin referencia directa: variantes y archivos llamados portada.
  const selected=new Set([...local.keys()].map(stems));
  for(const p of all)if(selected.has(stems(p))||/portada/i.test(basename(p)))add(p);
  console.log('PORTADAS_LOCAL',local.size,'CAMPOS_REMOTOS',remote.length,'SIN_RESOLVER',JSON.stringify(unresolved),'NO_URL',JSON.stringify(unhandled));
  const filas=[];
  for(const x of [...local.values()].sort((a,b)=>a.path.localeCompare(b.path))){
    const b=await readFile(x.path), h=sha(b), ext=extname(x.path).toLowerCase(), dst=join(backup,x.path);
    await mkdir(dirname(dst),{recursive:true});await copyFile(x.path,dst);
    if(sha(await readFile(dst))!==h)throw Error('Copia de respaldo incorrecta '+x.path);
    const meta=await sharp(b,{animated:true}).metadata().catch(()=>({}));
    filas.push({...x,ext,source_sha256:h,git_sha:digestGit(b),bytes:b.length,width:meta.width??null,height:meta.height??null});
  }
  if(unresolved.length)throw Error('Hay campos locales que no se han resuelto. Revisar antes de migrar.');
  await writeFile(inv,JSON.stringify({filas,remote,unhandled},null,2));
  await writeFile(join(backup,'inventario.json'),JSON.stringify({origen:process.env.GITHUB_SHA,filas},null,2));
  console.log('INVENTARIO_TOTAL',filas.length,filas.reduce((s,f)=>s+f.bytes,0));
}
async function aws(args){
  return exec('aws',['s3api',...args,'--endpoint-url',endpoint,'--bucket',bucket,'--no-cli-pager'],{timeout:90000,maxBuffer:4e6});
}
async function procesar(f){
  const b=await readFile(f.path);if(sha(b)!==f.source_sha256)throw Error('El original cambió '+f.path);
  let bytes=b,ext=f.ext,receta='original-v1',meta=await sharp(b,{animated:true}).metadata().catch(()=>({}));
  // Sin redimensionar. PNG: conservar todos los pixeles; JPEG: q90 si realmente reduce tamaño.
  if(b.length>200000&&meta.width&&meta.height&&(!meta.orientation||meta.orientation===1)&&(!meta.pages||meta.pages===1)&&['.png','.jpg','.jpeg'].includes(f.ext)){
    const png=f.ext==='.png';
    try{
      const opt=await sharp(b).keepMetadata().webp(png?{lossless:true}:{quality:90}).toBuffer();
      const m=await sharp(opt).metadata();
      let ok=opt.length<b.length&&m.width===meta.width&&m.height===meta.height;
      if(ok&&png){
        const a=await sharp(b).toColourspace('srgb').ensureAlpha().raw().toBuffer(), c=await sharp(opt).toColourspace('srgb').ensureAlpha().raw().toBuffer();
        ok=a.equals(c);
      }
      if(ok){bytes=opt;ext='.webp';receta=png?'lossless-v2':'q90-v2';}
    }catch(e){console.warn('Conservo original especial:',f.path,e.message);}
  }
  let slug=basename(f.path,extname(f.path)).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9_-]+/g,'-').toLowerCase().replace(/^-+|-+$/g,'')||'portada';
  const key='historico/portadas/'+slug+'-'+receta+'-'+f.source_sha256+ext;
  const url=base+'/'+key, hash=sha(bytes), work=join(dir,'opt',f.source_sha256+'-'+sha(Buffer.from(f.path)).slice(0,12)+ext);
  await mkdir(dirname(work),{recursive:true});await writeFile(work,bytes);
  try{await aws(['head-object','--key',key]);}
  catch{try{await aws(['put-object','--key',key,'--body',work,'--content-type',type[ext],'--cache-control','public, max-age=31536000, immutable','--if-none-match','*']);}catch(e){console.log('Comprobando objeto que pudo existir:',key);}}
  const downloaded=work+'.publica';
  await exec('curl',['-fsSL','--retry','3','--max-time','30',url,'-o',downloaded],{timeout:130000});
  if(sha(await readFile(downloaded))!==hash)throw Error('Destino distinto: '+url);
  const salida={...f,url,sha256:hash,optimized:bytes.length,recipe:receta,oldUrl:root+codePath(f.path.slice('public'.length))};
  console.log('MIGRADA_JSON '+JSON.stringify(salida));return salida;
}
async function upload(){
  const {filas}=JSON.parse(await readFile(inv,'utf8'));
  const resultado=[];
  for(let i=0;i<filas.length;i+=6)resultado.push(...await Promise.all(filas.slice(i,i+6).map(procesar)));
  await writeFile(join(dir,'mapa.json'),JSON.stringify(resultado,null,2));
  console.log('MIGRACION_TOTAL',resultado.length,resultado.reduce((s,f)=>s+f.bytes,0),resultado.reduce((s,f)=>s+f.optimized,0));
}
if(process.argv[2]==='inventario')await scan();
else if(process.argv[2]==='subir')await upload();
else throw Error('Modo inválido');
