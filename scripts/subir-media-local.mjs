import { readFile,writeFile,mkdir,copyFile,realpath,stat } from 'node:fs/promises';
import { constants } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify,parseArgs } from 'node:util';
import { homedir } from 'node:os';
import { join,resolve,relative,isAbsolute,sep,basename,extname } from 'node:path';
import { fileURLToPath,pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { S3Client,PutObjectCommand } from '@aws-sdk/client-s3';
const exec=promisify(execFile);
const root=fileURLToPath(new URL('../',import.meta.url));
const publicBase='https://media.diarionebula.es';
const endpoint='https://f57e8cbef1d557a04141dc09352a13a4.r2.cloudflarestorage.com';
const bucket='nebula-media';
const formatos={'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.gif':'image/gif'};
const tipos=new Set(['foto','ilustracion','grafico','captura','original']);
const destinos=new Set(['portada','cosme','imagen']);
export const sha=b=>createHash('sha256').update(b).digest('hex');
const dentro=(base,file)=>{const r=relative(base,file);return r===''||(!r.startsWith('..'+sep)&&r!=='..'&&!isAbsolute(r));};
const slug=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9_-]+/g,'-').toLowerCase().replace(/^-+|-+$/g,'').slice(0,100)||'imagen';
const esperar=ms=>new Promise(r=>setTimeout(r,ms));
export async function optimizar(bytes,ext,tipo){
 if(!formatos[ext]||!tipos.has(tipo))throw Error('Formato o tipo de imagen no admitido');
 const meta=await sharp(bytes,{animated:true}).metadata();
 if(!meta.width||!meta.height)throw Error('Imagen sin dimensiones válidas');
 const original={bytes,ext,receta:'original-v1',ancho:meta.width,alto:meta.height};
 if(tipo==='original'||ext==='.webp'||ext==='.avif'||ext==='.gif'||meta.pages>1||meta.orientation>1)return original;
 const lossless=tipo==='grafico'||tipo==='captura';
 const result=await sharp(bytes).keepMetadata().webp(lossless?{lossless:true}:{quality:90}).toBuffer();
 const salida=await sharp(result).metadata();
 if(salida.width!==meta.width||salida.height!==meta.height)throw Error('La imagen optimizada ha cambiado de resolución');
 if(result.length>=bytes.length)return original;
 const a=await sharp(bytes).toColourspace('srgb').ensureAlpha().raw().toBuffer(),b=await sharp(result).toColourspace('srgb').ensureAlpha().raw().toBuffer();
 if(a.length!==b.length)throw Error('Los píxeles de la imagen optimizada no coinciden en tamaño');
 if(lossless&&!a.equals(b))return original;
 if(!lossless){let err=0;for(let i=0;i<a.length;i++){const d=a[i]-b[i];err+=d*d;}const psnr=err===0?100:10*Math.log10(255*255/(err/a.length));if(psnr<32)return original;}
 return {bytes:result,ext:'.webp',receta:lossless?'lossless-v3':'q90-v3',ancho:meta.width,alto:meta.height};
}
async function credenciales(){
 const id=process.env.R2_ACCESS_KEY_ID,key=process.env.R2_SECRET_ACCESS_KEY;
 if(id||key){if(!id||!key)throw Error('Falta una de las dos credenciales R2.');return {accessKeyId:id,secretAccessKey:key};}
 if(process.platform!=='win32')throw Error('Configura las credenciales R2 en el entorno de ejecución autorizado.');
 // Lee exclusivamente la credencial que Roberto guarda de forma deliberada en su perfil Windows.
 const comando="$ErrorActionPreference='Stop'; $p=Join-Path $env:USERPROFILE 'AppData\\Local\\Nebula\\R2-Credencial.xml'; if(!(Test-Path -LiteralPath $p)){$p=Join-Path $env:LOCALAPPDATA 'Nebula\\R2-Credencial.xml'}; if(!(Test-Path -LiteralPath $p)){throw 'Falta la credencial local'}; $c=Import-Clixml -LiteralPath $p; @{accessKeyId=$c.UserName;secretAccessKey=$c.GetNetworkCredential().Password}|ConvertTo-Json -Compress";
 let valor;
 try{const r=await exec('powershell.exe',['-NoProfile','-NonInteractive','-Command',comando],{windowsHide:true,timeout:10000});valor=JSON.parse(r.stdout.trim());}catch{throw Error('Falta configurar R2 en este ordenador o no se puede leer su credencial. Ejecuta npm run media:configurar; no pegues claves en el chat.');}
 if(!valor?.accessKeyId||!valor?.secretAccessKey)throw Error('La credencial local de R2 no es válida');
 return valor;
}
export function crearClave({destino,fecha,nombre,sourceHash,outputHash,receta,ext,prueba}){
 if(!destinos.has(destino))throw Error('Destino inválido');
 if(destino==='cosme'&&!/^\d{4}-\d{2}-\d{2}$/.test(fecha??''))throw Error('Para Cosme indica --fecha AAAA-MM-DD');
 const prefijo=prueba?'pruebas/integracion-local/':destino==='cosme'?'cosme/':destino==='portada'?'portadas/':'imagenes/';
 return prefijo+(destino==='cosme'?fecha:slug(nombre))+'-'+receta+'-'+sourceHash+'-'+outputHash.slice(0,16)+ext;
}
async function respaldo(ruta,bytes,ext,sourceHash,nombre){
 const folder=resolve(process.env.NEBULA_MEDIA_BACKUP_DIR||join(homedir(),'Nebula-respaldos','media'));
 if(dentro(await realpath(root),folder))throw Error('El respaldo debe estar fuera del repositorio');
 await mkdir(folder,{recursive:true});const real=await realpath(folder);
 if(dentro(await realpath(root),real))throw Error('El respaldo debe estar fuera del repositorio');
 const destino=join(real,slug(nombre)+'-'+sourceHash+ext);
 try{await copyFile(ruta,destino,constants.COPYFILE_EXCL);}catch(e){if(e.code!=='EEXIST')throw e;}
 if(sha(await readFile(destino))!==sourceHash)throw Error('La copia de seguridad no coincide; no se subirá nada');
 return destino;
}
async function verificar(url,digest,bytes,tipo){
 let error;for(let intento=0;intento<5;intento++){
  try{const r=await fetch(url,{signal:AbortSignal.timeout(30000),cache:'no-store',redirect:'error'});if(!r.ok||!r.headers.get('content-type')?.toLowerCase().startsWith(tipo))throw Error('HTTP '+r.status+' o formato no confirmado');const data=Buffer.from(await r.arrayBuffer());if(data.length!==bytes||sha(data)!==digest)throw Error('El archivo público no coincide con los bytes preparados');return;}
  catch(e){error=e;if(intento<4)await esperar(1000*(intento+1));}
 }
 throw Error('No se pudo verificar la imagen pública: '+error.message);
}
async function subir({archivo,tipo,destino,fecha,nombre,prueba}){
 if(!archivo||!tipos.has(tipo)||!destinos.has(destino))throw Error('Uso: npm run media:subir -- --archivo <ruta> --tipo foto|ilustracion|grafico|captura|original --destino portada|cosme|imagen [--fecha AAAA-MM-DD] [--nombre slug] [--prueba]');
 const ruta=await realpath(resolve(archivo)), base=await realpath(root), scratch=resolve(base,'.media-local');
 if(dentro(base,ruta)&&!dentro(scratch,ruta))throw Error('No guardes imágenes nuevas en el repositorio. Usa .media-local (ignorada) o una carpeta fuera de él.');
 if(!(await stat(ruta)).isFile())throw Error('La ruta de la imagen no es un archivo');
 const ext=extname(ruta).toLowerCase();if(!formatos[ext])throw Error('Formato de imagen no admitido: '+ext);
 const bytes=await readFile(ruta);if(bytes.length===0||bytes.length>80*1024*1024)throw Error('Tamaño de imagen inválido para una portada');
 const fuente=sha(bytes), nom=nombre||basename(ruta,ext), salida=await optimizar(bytes,ext,tipo), digest=sha(salida.bytes);
 const key=crearClave({destino,fecha,nombre:nom,sourceHash:fuente,outputHash:digest,receta:salida.receta,ext:salida.ext,prueba});
 const copia=await respaldo(ruta,bytes,ext,fuente,nom);
 const cred=await credenciales();
 const s3=new S3Client({region:'auto',endpoint,credentials:cred,forcePathStyle:true,requestChecksumCalculation:'WHEN_REQUIRED',responseChecksumValidation:'WHEN_REQUIRED',maxAttempts:2});
 const contentType=formatos[salida.ext],url=publicBase+'/'+key;
 try{await s3.send(new PutObjectCommand({Bucket:bucket,Key:key,Body:salida.bytes,ContentType:contentType,CacheControl:'public, max-age=31536000, immutable',IfNoneMatch:'*'}));}
 catch(e){if(e?.$metadata?.httpStatusCode!==412&&e?.name!=='PreconditionFailed')throw Error('Falló la subida al bucket R2 ('+(e?.name||'error de conexión')+'). Se conserva el original.');}
 finally{s3.destroy();}
 await verificar(url,digest,salida.bytes.length,contentType);
 const recibo={url,ancho:salida.ancho,alto:salida.alto,bytesOriginal:bytes.length,bytes:salida.bytes.length,shaOriginal:fuente,sha256:digest,copia,receta:salida.receta,prueba:!!prueba};
 await writeFile(copia+'.'+digest+'.json',JSON.stringify(recibo,null,2)+'\n',{flag:'wx'}).catch(e=>{if(e.code!=='EEXIST')throw e;});
 console.log(JSON.stringify(recibo));return recibo;
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 try{const {values}=parseArgs({options:{archivo:{type:'string'},tipo:{type:'string'},destino:{type:'string'},fecha:{type:'string'},nombre:{type:'string'},prueba:{type:'boolean'}},strict:true});await subir(values);}
 catch(e){console.error('No publicar: '+e.message);process.exitCode=1;}
}
