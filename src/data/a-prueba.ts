import { getCollection } from 'astro:content';
import { fechaPublicacion } from '../utils/publicacion';
export async function obtenerPruebas() { return (await getCollection('articulos')).filter(p => p.data.serie === 'a-prueba').map(p => ({ id: p.id, tipo: p.id.includes('48-horas') ? '48 horas' : 'A fondo', titulo: p.data.titulo, palabraDestacada: p.data.palabraDestacada, descripcion: p.data.descripcion, imagen: p.data.imagenPortada, fecha: fechaPublicacion(p.data) })); }
