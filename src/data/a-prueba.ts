import { getCollection } from 'astro:content';
import { fechaPublicacion } from '../utils/publicacion';
export async function obtenerPruebas() { return (await getCollection('articulos')).filter(p => p.data.serie === 'a-prueba').map(p => ({ id: p.id, tipo: '48 horas', titulo: p.data.titulo, descripcion: p.data.descripcion, imagen: p.data.imagenPortada, fecha: fechaPublicacion(p.data) })); }
