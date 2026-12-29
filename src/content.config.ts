import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articulos = defineCollection({
  loader: glob({ pattern: process.argv.includes('dev') ? '**/*.md' : ['**/*.md', '!**/*-borrador.md'], base: './src/content/articulos' }),
  schema: z.object({
    titulo: z.string(),
    descripcion: z.string(),
    subtitulo: z.string().optional(),
    palabraDestacada: z.string().trim().optional(),
    tema: z.string(),
    categoriaClub: z.enum(['tecnologia', 'ciencia', 'extra']).optional(),
    fecha: z.date(),
    hora: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/).optional(),
    serie: z.enum(['trama', 'a-prueba']).optional(),
    etiquetasSecciones: z.array(z.string().trim().min(1)).optional(),
    cifraDestacada: z.string().optional(),
    etiquetaCifra: z.string().optional(),
    metodologia: z.string().optional(),
    imagenPortada: z.string().optional(),
    creditoImagenPortada: z.string().optional(),
    enlaceImagenPortada: z.string().url().optional(),
    reconocimiento: z.object({
      etiqueta: z.string(),
      detalle: z.string(),
    }).optional(),
  }).superRefine((articulo, ctx) => {
    if (articulo.serie !== 'trama' && !articulo.categoriaClub) {
      ctx.addIssue({ code: 'custom', path: ['categoriaClub'], message: 'Elige tecnología, ciencia o extra para Club 101.' });
    }
  }),
});

const actualidad = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/actualidad' }),
  schema: z.object({
    titulo: z.string(),
    palabraDestacada: z.string().trim().optional(),
    descripcion: z.string(),
    categoria: z.enum(['tecnologia', 'ia', 'ciencia', 'espacio', 'vehiculos-electricos', 'videojuegos', 'cine-series', 'hazlo-facil']),
    fecha: z.date(),
    hora: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/).optional(),
    cifraDestacada: z.string().optional(),
    etiquetaCifra: z.string().optional(),
    fondoPortada: z.string().optional(),
    imagenPortada: z.string().optional(),
    creditoImagenPortada: z.string().optional(),
    enlaceImagenPortada: z.string().url().optional(),
    imagenApertura: z.string().optional(),
    altImagenApertura: z.string().optional(),
    creditoImagenApertura: z.string().optional(),
    enlaceImagenApertura: z.string().url().optional(),
    mostrarCifraInterior: z.boolean().optional(),
    mostrarFuentes: z.boolean().default(true),
    formato: z.enum(['base', 'visual']).optional(),
    estructura: z.enum(['tres-pantallas']).optional(),
    tituloAntesDeEmpezar: z.string().trim().optional(),
    tituloPasos: z.string().trim().optional(),
    tituloResultado: z.string().trim().optional(),
    tituloConsejo: z.string().trim().optional(),
    antesDeEmpezar: z.array(z.string()).default([]),
    resultado: z.string().optional(),
    consejo: z.string().optional(),
    pasos: z.array(z.object({
      titulo: z.string().min(1),
      texto: z.array(z.string().min(1)).min(1),
      imagen: z.string().optional(),
      altImagen: z.string().optional(),
      pieImagen: z.string().optional(),
    }).refine(paso => !paso.imagen || Boolean(paso.altImagen?.trim()), {
      message: 'Cada imagen de un paso necesita un texto alternativo.', path: ['altImagen'],
    })).default([]),
    pantallas: z.array(z.object({
      etiqueta: z.string(),
      titulo: z.string(),
      texto: z.array(z.string()).min(1),
      tipo: z.enum(['recorrido', 'linea', 'lista', 'hospital', 'contraste', 'cierre', 'secuencia-iconos', 'secuencia-xpeng', 'secuencia-hueso', 'secuencia-gameboy', 'imagen-cine', 'video-youtube', 'video-x', 'interactivo-cine', 'interactivo-xpeng', 'interactivo-datos', 'grafico-tiempo', 'grafico-alcance', 'grafico-comparacion']),
      datos: z.array(z.string()).optional(),
      respuestas: z.array(z.string()).optional(),
      imagen: z.string().optional(),
      altImagen: z.string().optional(),
      pieImagen: z.string().optional(),
      videoXId: z.string().regex(/^\d{15,22}$/).optional(),
      videoId: z.string().regex(/^[A-Za-z0-9_-]{11}$/).optional(),
      videoIdiomaSubtitulos: z.string().regex(/^[a-z]{2}$/).optional(),
      videos: z.array(z.object({
        parrafo: z.number().int().min(1),
        videoId: z.string().regex(/^[A-Za-z0-9_-]{11}$/),
        titulo: z.string().min(1),
        pie: z.string().min(1),
      })).optional(),
    })).default([]),
    fuentes: z.array(z.object({
      nombre: z.string(),
      url: z.string().url(),
      detalle: z.string().optional(),
    })),
  }).superRefine((pieza, ctx) => {
    if (pieza.mostrarFuentes && !pieza.fuentes.length) {
      ctx.addIssue({ code: 'custom', path: ['fuentes'], message: 'Incluye al menos una fuente cuando se muestren las fuentes.' });
    }
    if (pieza.categoria === 'hazlo-facil') {
      if (!pieza.pasos.length) ctx.addIssue({ code: 'custom', path: ['pasos'], message: 'Modo fácil necesita al menos un apartado.' });
      if (!pieza.resultado?.trim()) ctx.addIssue({ code: 'custom', path: ['resultado'], message: 'Explica el resultado esperado.' });
    } else if (pieza.pantallas.length !== (pieza.estructura === 'tres-pantallas' ? 3 : 5)) {
      ctx.addIssue({ code: 'custom', path: ['pantallas'], message: 'La noticia debe tener el número de pantallas indicado por su estructura.' });
    }
  }),
});

export const collections = { articulos, actualidad };
