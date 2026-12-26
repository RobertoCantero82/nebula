import { readFile, writeFile, mkdir, readdir, stat, unlink } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { join, resolve, extname } from 'node:path';
import sharp from 'sharp';

const { corte, rutas } = JSON.parse(await readFile(new URL('./portadas-historicas.json', import.meta.url), 'utf8'));
const historicas = new Set(rutas);
const origen = 'https://media.diarionebula.es';
const endpoint = 'https://f57e8cbef1d557a04141dc09352a13a4.r2.cloudflarestorage.com';
const bucket = 'nebula-media';
const pruebas = process.argv.includes('--prueba');
const prefijo = pruebas ? 'pruebas/integracion-portadas/' : 'portadas/';
const temp = process.env.RUNNER_TEMP;
if (!temp) throw new Error('Ejecutar en GitHub Actions o indicar RUNNER_TEMP');
const plan = join(temp, 'portadas-r2-plan.json');
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
function aws(args, { permitirFallo = false } = {}) {
  const r = spawnSync('aws', ['s3api', ...args, '--endpoint-url', endpoint, '--bucket', bucket, '--no-cli-pager'], {
    encoding: 'utf8', timeout: 90000, maxBuffer: 8 * 1024 * 1024
  });
  if (r.status !== 0 && !permitirFallo) throw new Error('R2: ' + (r.stderr || r.error?.message || 'operación fallida').trim());
  return r;
}
async function comprobarPublica(url, digest) {
  let error;
  for (let i=0; i<5; i++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(30000), cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const bytes = Buffer.from(await r.arrayBuffer());
      if (sha(bytes) !== digest) throw new Error('La imagen descargada no coincide');
      return;
    } catch (e) { error = e; await new Promise(r=>setTimeout(r, 1000*(i+1))); }
  }
  throw error;
}

const rutaValida = p => /^\/imagenes\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9][a-zA-Z0-9_.-]*\.(?:png|jpe?g|webp)$/i.test(p)
  && !p.startsWith('/imagenes/cosme/') && !historicas.has(p);
const frontera = /^---\r?\n([\s\S]*?)\r?\n---(?=\r?\n|$)/;
const campo = /^((?:imagenPortada|imagenApertura):[ \t]*)(["']?)(\/imagenes\/[a-zA-Z0-9_./-]+\.(?:png|jpe?g|webp))\2([ \t]*(?:#.*)?)$/gmi;
const fecha = /^fecha:[ \t]*["']?(\d{4}-\d{2}-\d{2})["']?[ \t]*(?:#.*)?$/m;
async function archivos(dir) {
  const salida=[];
  for(const d of await readdir(dir,{withFileTypes:true})) {
    const f=join(dir,d.name);
    if(d.isDirectory()) salida.push(...await archivos(f));
    else if(d.isFile()) salida.push(f);
  }
  return salida;
}
async function preparar() {
  const trabajos = [];
  const fuentes = new Set();
  for (const root of ['src/content/actualidad','src/content/articulos']) {
    for (const f of (await archivos(root)).filter(f=>f.endsWith('.md'))) {
      const texto=await readFile(f,'utf8');
      const front=texto.match(frontera);
      if(!front || !(front[1].match(fecha)?.[1]>corte)) continue;
      const rutas=[...front[1].matchAll(campo)].map(m=>m[3]).filter(rutaValida);
      if(!rutas.length) continue;
      trabajos.push({f,texto,front});
      rutas.forEach(p=>fuentes.add(p));
    }
  }
  const retirar = [];
  if(!fuentes.size) { await writeFile(plan,JSON.stringify(retirar));console.log('No hay nuevas portadas que migrar.');return; }
  if(!process.env.AWS_ACCESS_KEY_ID||!process.env.AWS_SECRET_ACCESS_KEY) throw new Error('Faltan las claves R2.');
  await mkdir(join(temp,'portadas-r2'),{recursive:true});
  const existentes = new Set((JSON.parse(aws(['list-objects-v2','--prefix',prefijo]).stdout).Contents||[]).filter(x=>x.Size>0).map(x=>x.Key));
  const cambios = new Map();
  for(const original of fuentes) {
    const bytes=await readFile('public'+original);
    const meta=await sharp(bytes).metadata();
    if(!meta.width||!meta.height||meta.pages>1) {console.log('Conservo original especial:',original);continue;}
    const ext=extname(original).toLowerCase();
    const fuente=sha(bytes);
    const receta=ext==='.png'?'lossless-v2':ext==='.webp'?'original-v1':'q90-v2';
    const slug=original.split('/').pop().replace(/\.[^.]+$/,'');
    const base=prefijo+slug+'-'+receta+'-'+fuente;
    const posibles=[...new Set([base+'.webp',base+ext])];
    let key=posibles.find(k=>existentes.has(k)&&existentes.has(k+'.verificado.json'));
    if(!key) {
      let optimizada=bytes, formato=ext;
      // PNG: conservar cada pixel de gráficos y capturas. JPG: calidad 90, nunca redimensionar.
      if(bytes.length>200000 && meta.width>=1200 && (!meta.orientation||meta.orientation===1) && ext!=='.webp') {
        const candidato = await sharp(bytes).keepMetadata().webp(ext==='.png'?{lossless:true}:{quality:90}).toBuffer();
        let valido=candidato.length<bytes.length;
        const salida=await sharp(candidato).metadata();
        valido=valido&&salida.width===meta.width&&salida.height===meta.height;
        if(valido&&ext==='.png') {
          const a=await sharp(bytes).toColourspace('srgb').ensureAlpha().raw().toBuffer();
          const b=await sharp(candidato).toColourspace('srgb').ensureAlpha().raw().toBuffer();
          valido=a.equals(b);
        }
        if(valido){optimizada=candidato;formato='.webp';}
      }
      key=base+formato;
      const digest=sha(optimizada);
      const archivo=join(temp,'portadas-r2',fuente+formato);
      await writeFile(archivo,optimizada);
      const tipo=formato==='.webp'?'image/webp':formato==='.png'?'image/png':'image/jpeg';
      const r=aws(['put-object','--key',key,'--body',archivo,'--content-type',tipo,'--cache-control','public, max-age=31536000, immutable','--if-none-match','*'],{permitirFallo:true});
      if(r.status!==0) {
        const ver=archivo+'.existente';
        aws(['get-object','--key',key,ver]);
        if(sha(await readFile(ver))!==digest)throw new Error('Colisión R2: '+key);
      }
      await comprobarPublica(origen+'/'+key,digest);
      const recibo=archivo+'.json';
      await writeFile(recibo,JSON.stringify({fuente,sha256:digest,bytes:optimizada.length,ancho:meta.width,alto:meta.height}));
      const rr=aws(['put-object','--key',key+'.verificado.json','--body',recibo,'--content-type','application/json','--if-none-match','*'],{permitirFallo:true});
      if(rr.status!==0) {
        const ver=recibo+'.existente';
        aws(['get-object','--key',key+'.verificado.json',ver]);
        if(sha(await readFile(ver))!==sha(await readFile(recibo)))throw new Error('Recibo no coincide: '+key);
      }
      existentes.add(key);existentes.add(key+'.verificado.json');
      console.log(original,bytes.length,'->',optimizada.length,'bytes;',origen+'/'+key);
    } else console.log('Ya verificada; reutilizo',origen+'/'+key);
    cambios.set(original,origen+'/'+key);retirar.push(original);
  }
  // No reescribir el cuerpo Markdown, títulos, créditos ni fechas. Solo los dos campos de portada.
  for(const {f,texto,front} of trabajos) {
    const nuevo=front[0].replace(campo,(m,prefijo,comilla,ruta,sufijo)=>cambios.has(ruta)?prefijo+JSON.stringify(cambios.get(ruta))+sufijo:m);
    await writeFile(f,nuevo+texto.slice(front[0].length));
  }
  await writeFile(plan,JSON.stringify(retirar));
}
async function limpiar() {
  const candidatos=JSON.parse(await readFile(plan,'utf8'));
  if(!candidatos.length)return;
  const textos=(await archivos('dist')).filter(f=>/\.(?:html?|js|mjs|css|json|xml|svg|txt|md|map|rss|csv|ts|yml|yaml)$/i.test(f));
  const refs=new Set();
  for(const f of textos) {
    const s=await readFile(f,'utf8');
    for(const ruta of candidatos) if(s.includes(ruta.slice(1)))refs.add(ruta);
  }
  for(const ruta of candidatos) {
    if(!rutaValida(ruta))throw new Error('Ruta protegida o no permitida: '+ruta);
    if(refs.has(ruta)){console.log('Se conserva copia local porque hay otro enlace:',ruta);continue;}
    const f=resolve('dist',ruta.slice(1));
    if((await stat(f)).isFile()){await unlink(f);console.log('Retirada solo del sitio generado:',ruta);}
  }
}
if(process.argv.includes('--limpiar'))await limpiar();
else await preparar();
