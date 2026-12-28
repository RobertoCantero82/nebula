import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const { version, files } = JSON.parse(await readFile(new URL('./analisis-historicos-r2.json', import.meta.url), 'utf8'));
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
if (version !== 1 || !Array.isArray(files) || files.length === 0 || new Set(files.map(f => f.path)).size !== files.length) throw Error('Inventario de descargas inválido');

function validate(f) {
 const parts = f.path.split('/');
 const name = parts.at(-1);
 if (parts[0] !== 'analisis' || parts.length < 3 || parts.some(p => !/^[a-zA-Z0-9._-]+$/.test(p) || p === '.' || p === '..') ||
     !/^[0-9a-f]{64}$/.test(f.sha256) || !Number.isSafeInteger(f.bytes) || f.bytes <= 0 ||
     !['application/zip', 'application/octet-stream', 'application/json', 'text/csv'].includes(f.mime) ||
     f.old !== 'https://diarionebula.es/' + f.path || f.url !== 'https://media.diarionebula.es/' + parts.slice(0,-1).join('/') + '/' + f.sha256 + '/' + name)
  throw Error('Entrada de descarga inválida: ' + f.path);
 return name;
}

async function verify(f) {
 const name = validate(f);
 let error;
 for (let attempt = 0; attempt < 3; attempt++) {
  try {
   const [old, remote] = await Promise.all([f.old, f.url].map(url => fetch(url, { method:'HEAD', redirect:'manual', signal: AbortSignal.timeout(15000) })));
   if (old.status !== 301 || old.headers.get('location') !== f.url) throw Error('Redirección permanente incorrecta');
   if (!remote.ok || remote.status !== 200 || remote.headers.get('content-type')?.split(';')[0] !== f.mime || !remote.headers.get('content-disposition')?.includes('filename="' + name + '"')) throw Error('Descarga remota no disponible o cabeceras incorrectas');
   const length = remote.headers.get('content-length');
   if (length !== null && Number(length) !== f.bytes) throw Error('Longitud distinta');
   if (length === null || process.argv.includes('--verificar-contenido')) {
    const response = await fetch(f.url, {redirect:'error', signal:AbortSignal.timeout(180000)});
    if (!response.ok || !response.body) throw Error('No se pudo descargar');
    const hash=createHash('sha256'); let size=0;
    for await(const chunk of response.body) {size+=chunk.length; if(size>f.bytes)throw Error('Longitud excesiva');hash.update(chunk);}
    if(size !== f.bytes || hash.digest('hex') !== f.sha256) throw Error('SHA-256 o tamaño incorrecto');
   }
   console.log('Descarga histórica verificada:', f.path);
   return;
  } catch(e) {error=e; if(attempt < 2) await wait(800 * (attempt+1));}
 }
 throw Error('No publicar: ' + f.path + ': ' + error.message);
}

for(let i=0;i<files.length;i+=6) await Promise.all(files.slice(i,i+6).map(verify));
console.log('Descargas históricas verificadas:', files.length);
