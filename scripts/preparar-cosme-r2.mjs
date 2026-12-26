import { readFile, writeFile, mkdir, readdir, stat, unlink } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { join, resolve, extname } from 'node:path';
import sharp from 'sharp';

const corte = '2026-12-26'; // Los enlaces anteriores se conservan.
const origen = 'https://media.diarionebula.es';
const endpoint = 'https://f57e8cbef1d557a04141dc09352a13a4.r2.cloudflarestorage.com';
const bucket = 'nebula-media';
const pruebas = process.argv.includes('--prueba');
const prefijo = pruebas ? 'pruebas/integracion-cosme/' : 'cosme/';
const temp = process.env.RUNNER_TEMP;
if (!temp) throw new Error('Ejecutar en GitHub Actions o indicar RUNNER_TEMP');
const plan = join(temp, 'cosme-r2-plan.json');
const manifest = 'public/cosme/tiras.json';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const originalValido = (t) => /^\d{4}-\d{2}-\d{2}$/.test(t.fecha)
  && t.fecha > corte && typeof t.imagen === 'string'
  && t.imagen.startsWith('/imagenes/cosme/' + t.fecha + '.')
  && ['/imagenes/cosme/' + t.fecha + '.png', '/imagenes/cosme/' + t.fecha + '.jpg', '/imagenes/cosme/' + t.fecha + '.jpeg', '/imagenes/cosme/' + t.fecha + '.webp'].includes(t.imagen);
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
async function preparar() {
  const tiras = JSON.parse(await readFile(manifest, 'utf8'));
  const nuevas = tiras.filter(originalValido);
  const retirar = [];
  if (nuevas.length === 0) { await writeFile(plan, JSON.stringify(retirar)); console.log('No hay tiras nuevas que migrar.'); return; }
  if (!process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) throw new Error('Faltan las claves R2.');
  await mkdir(join(temp, 'cosme-r2'), { recursive: true });
  const lista = JSON.parse(aws(['list-objects-v2','--prefix',prefijo]).stdout);
  const existentes = new Set((lista.Contents || []).filter(x=>x.Size>0).map(x=>x.Key));
  for (const tira of nuevas) {
    const original = tira.imagen;
    const fuente = 'public' + original;
    const bytes = await readFile(fuente);
    const meta = await sharp(bytes).metadata();
    if (!meta.width || !meta.height || meta.pages > 1) throw new Error('Imagen Cosme inválida: ' + original);
    const hashFuente = sha(bytes);
    // El hash y la receta hacen que una corrección nunca sobrescriba una imagen ya publicada.
    const base = prefijo + tira.fecha + '-q90-v1-' + hashFuente;
    const extension = extname(original).toLowerCase();
    const posibles = [...new Set([base+'.webp', base+extension])];
    let key = posibles.find(k=>existentes.has(k) && existentes.has(k+'.verificado.json'));
    if (!key) {
      let optimizada = extension === '.webp' ? bytes : await sharp(bytes).webp({quality:90}).toBuffer();
      let formato = '.webp';
      if (optimizada.length >= bytes.length && extension !== '.webp') { optimizada=bytes; formato=extension; }
      const salida = await sharp(optimizada).metadata();
      if (salida.width !== meta.width || salida.height !== meta.height) throw new Error('Dimensiones modificadas: ' + original);
      key=base+formato;
      const digest = sha(optimizada);
      const archivo=join(temp,'cosme-r2',tira.fecha+formato);
      await writeFile(archivo, optimizada);
      const tipo = formato==='.webp'?'image/webp':formato==='.png'?'image/png':'image/jpeg';
      // Escritura condicional, jamás sobreescritura. Una carrera solo se acepta si los bytes coinciden.
      const r = aws(['put-object','--key',key,'--body',archivo,'--content-type',tipo,'--cache-control','public, max-age=31536000, immutable','--if-none-match','*'], {permitirFallo:true});
      if(r.status !== 0) {
        const ver=join(temp,'cosme-r2',tira.fecha+'.existente');
        aws(['get-object','--key',key,ver]);
        if(sha(await readFile(ver))!==digest) throw new Error('Colisión R2: '+key);
      }
      await comprobarPublica(origen+'/'+key,digest);
      const recibo=join(temp,'cosme-r2',tira.fecha+'.json');
      await writeFile(recibo,JSON.stringify({fuente:hashFuente,sha256:digest,bytes:optimizada.length,ancho:meta.width,alto:meta.height}));
      // Solo después de comprobar la descarga pública se marca como verificada.
      const rr=aws(['put-object','--key',key+'.verificado.json','--body',recibo,'--content-type','application/json','--if-none-match','*'], {permitirFallo:true});
      if(rr.status !== 0) {
        const ver=join(temp,'cosme-r2',tira.fecha+'.recibo-existente');
        aws(['get-object','--key',key+'.verificado.json',ver]);
        if(sha(await readFile(ver))!==sha(await readFile(recibo))) throw new Error('Recibo R2 no coincide: '+key);
      }
      existentes.add(key); existentes.add(key+'.verificado.json');
      console.log(original, bytes.length, '->', optimizada.length, 'bytes;', origen+'/'+key);
    } else console.log('Ya verificada; reutilizo', origen+'/'+key);
    tira.imagen=origen+'/'+key;
    tira.ancho=meta.width; tira.alto=meta.height;
    retirar.push(original);
  }
  // Solo cambia la copia de trabajo CI; los originales siguen en el repositorio.
  await writeFile(manifest, JSON.stringify(tiras,null,2)+'\n');
  await writeFile(plan, JSON.stringify(retirar));
}
async function archivos(dir) {
  const salida=[];
  for(const d of await readdir(dir,{withFileTypes:true})) {
    const f=join(dir,d.name);
    if(d.isDirectory()) salida.push(...await archivos(f));
    else if(d.isFile()) salida.push(f);
  }
  return salida;
}
async function limpiar() {
  const candidatos=JSON.parse(await readFile(plan,'utf8'));
  if (!candidatos.length) return;
  const textos=(await archivos('dist')).filter(f=>/\.(?:html?|js|mjs|css|json|xml|svg|txt|md|map|rss|csv|ts|yml|yaml)$/i.test(f));
  const referidas=new Set();
  for(const f of textos) {
    const contenido=await readFile(f,'utf8');
    for(const ruta of candidatos) if(contenido.includes(ruta.slice(1))) referidas.add(ruta);
  }
  for(const ruta of candidatos) {
    if(!/^\/imagenes\/cosme\/\d{4}-\d{2}-\d{2}\.(png|jpe?g|webp)$/.test(ruta) || ruta.match(/\d{4}-\d{2}-\d{2}/)?.[0]<=corte) throw new Error('Ruta no permitida: '+ruta);
    if(referidas.has(ruta)) { console.log('Se conserva copia local porque hay otro enlace:',ruta); continue; }
    const f=resolve('dist', ruta.slice(1));
    if((await stat(f)).isFile()) { await unlink(f); console.log('Retirada solo del sitio generado:',ruta); }
  }
}
if(process.argv.includes('--limpiar')) await limpiar();
else await preparar();
