import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { optimizar,crearClave,sha } from './subir-media-local.mjs';
import { esRemota } from './verificar-media-local.mjs';
import { fechaEditorial } from './fecha-editorial.mjs';

test('la fecha editorial admite día o fecha ISO con hora y comillas',()=>{
 for(const value of ['2026-12-28','2026-12-28T09:00:00+01:00','"2026-12-28T09:00:00+01:00"',"'2026-12-28'",'2026-12-28 09:00:00Z'])assert.equal(fechaEditorial('fecha: '+value+'\n'),'2026-12-28');
 assert.equal(fechaEditorial('fecha: no-valida'),null);
});
test('las claves inmutables no mezclan producción y pruebas',()=>{
 const args={destino:'cosme',fecha:'2026-12-28',nombre:'Tira',sourceHash:'a'.repeat(64),outputHash:'b'.repeat(64),receta:'q90-v3',ext:'.webp'};
 const k=crearClave(args);assert.match(k,/^cosme\/2026-12-28-q90-v3-/);assert.match(crearClave({...args,prueba:true}),/^pruebas\/integracion-local\//);assert.notEqual(k,crearClave({...args,outputHash:'c'.repeat(64)}));assert.throws(()=>crearClave({...args,fecha:'..'}));
});
test('no se aceptan rutas locales, hosts falsos ni prefijos de pruebas',()=>{
 assert.ok(esRemota('https://media.diarionebula.es/portadas/prueba.webp'));assert.ok(esRemota('https://media.diarionebula.es/cosme/tira.webp',{cosme:true}));
 for(const x of ['/imagenes/x.png','https://media.diarionebula.es.evil.example/portadas/x.webp','https://media.diarionebula.es/pruebas/x.webp','https://media.diarionebula.es/portadas/x.webp?x=1'])assert.equal(esRemota(x),false);
});
test('captura conserva dimensiones y píxeles',async()=>{
 const src=await sharp({create:{width:1280,height:720,channels:3,background:'#aaccee'}}).png().toBuffer();const out=await optimizar(src,'.png','captura');const a=await sharp(src).toColourspace('srgb').ensureAlpha().raw().toBuffer(),b=await sharp(out.bytes).toColourspace('srgb').ensureAlpha().raw().toBuffer();assert.ok(a.equals(b));assert.equal(out.ancho,1280);assert.equal(out.alto,720);assert.ok(out.bytes.length<=src.length);
});
test('WebP ya optimizada se mantiene sin recodificar',async()=>{
 const src=await sharp({create:{width:120,height:80,channels:3,background:'#ab1234'}}).webp({quality:90}).toBuffer();const out=await optimizar(src,'.webp','foto');assert.equal(sha(out.bytes),sha(src));assert.equal(out.ancho,120);assert.equal(out.alto,80);
});
