/**
 * Esquema de datos de Heroteca.
 *
 * Todo el contenido vive en la carpeta `contenido/`:
 *   contenido/universos/<id>.yaml             → Marvel, DC, Otros… con sus secciones (UMC, Pre-UMC…)
 *   contenido/sagas/<universo>/<id>.yaml      → "Relacionadas": multiversos, sagas, trilogías…
 *   contenido/titulos/<universo>/<id>/index.md → una ficha (película, temporada, One-Shot…) con sus imágenes al lado
 *   contenido/personajes/<universo>/<id>.md
 *   contenido/visionados/<universo>/<id>.yaml   → órdenes capítulo a capítulo entre series (Crossover de DC)
 *   contenido/wiki/<universo>/<id>.md           → Wiki: equipos, lugares, objetos y conceptos
 *   contenido/en/{personajes,wiki}/<universo>/<id>.md → versión inglesa de los textos de la Wiki
 *   contenido/videojuegos/<universo>/<id>.yaml   → un videojuego (lo demás lo trae scripts/sincronizar_videojuegos.mjs de IGDB)
 *   contenido/comics/<universo>/<id>.yaml        → un cómic clave (saga, etapa o novela gráfica) con sus ediciones en España
 *
 * El identificador de cada entrada es el nombre del archivo, o el de la carpeta
 * si el archivo se llama `index.md` (p. ej. `iron-man`). También es el final de su URL.
 *
 * Si un archivo no cumple el esquema, `npm run build` falla e indica
 * qué archivo y qué campo están mal.
 */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CALIDADES, CLAVES_TIPO, ORDENES_SECCION, PAPELES, TIPOS_SAGA, TIPOS_WIKI } from './config/tipos';
import { IDS_SAGA_JUEGO } from './config/videojuegos';
import { TIPOS_COMIC } from './config/comics';

/** El id es el nombre del archivo (o de su carpeta si es index.md), sin extensión. */
const idPorNombreDeArchivo = ({ entry }: { entry: string }) => {
  const partes = entry.replace(/\.(md|ya?ml|json)$/i, '').split('/');
  const ultimo = partes.pop()!;
  return ultimo === 'index' ? partes.pop()! : ultimo;
};

const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Usa solo minúsculas, números y guiones (ej. "umc", "pre-umc")');

/** Acepta un texto o una lista de textos y siempre devuelve una lista. */
const unoOVarios = z
  .union([z.string(), z.array(z.string())])
  .transform((v) => (Array.isArray(v) ? v : [v]))
  .default([]);

/** Texto que puede ocultarse como spoiler. Admite texto simple o { texto, spoiler }. */
const textoConSpoiler = z.union([
  z.string().transform((texto) => ({ texto, spoiler: true, textoEn: undefined, momento: undefined })),
  z.object({
    texto: z.string(),
    spoiler: z.boolean().default(true),
    /** El mismo texto en inglés. */
    textoEn: z.string().optional(),
    /** Solo en escenas de créditos: si va durante o después de los créditos. */
    momento: z.enum(['durante', 'despues']).optional(),
  }),
]);

/* ------------------------------------------------------------------ */
/* Universos y sus secciones                                           */
/* ------------------------------------------------------------------ */
const universos = defineCollection({
  loader: glob({ pattern: '*.{yaml,yml}', base: './contenido/universos', generateId: idPorNombreDeArchivo }),
  schema: z.object({
    nombre: z.string(),
    /** Orden en la portada y en la navegación. */
    orden: z.number().int(),
    /** Si es false, el universo no aparece en la web (útil para preparar "Otros"). */
    activo: z.boolean().default(true),
    /** Si no está activo pero es true, aparece en la portada como «Próximamente». */
    proximamente: z.boolean().default(false),
    descripcion: z.string().optional(),
    /** Título para buscadores de la página del universo (si falta, se usa el nombre). */
    tituloSeo: z.string().optional(),
    /** Versión inglesa (/en/) de la descripción y del título para buscadores. */
    descripcionEn: z.string().optional(),
    tituloSeoEn: z.string().optional(),
    /**
     * Bloques en los que se organiza el universo (en Marvel: UMC, Pre-UMC, Animación).
     * `orden` indica qué significa el número de cada ficha en esa sección.
     */
    secciones: z
      .array(
        z.object({
          id: slug,
          nombre: z.string(),
          orden: z.enum(ORDENES_SECCION),
          descripcion: z.string().optional(),
          /** Título para buscadores de la estantería (si falta, se usa el nombre). */
          tituloSeo: z.string().optional(),
          /** Versión inglesa (/en/): id para la dirección (umc → mcu), nombre (UMC → MCU), descripción y título para buscadores. */
          idEn: slug.optional(),
          nombreEn: z.string().optional(),
          descripcionEn: z.string().optional(),
          tituloSeoEn: z.string().optional(),
          /** Solo con `orden: carpetas`: las carpetas de visionado y su etapa (Pre-Crossover, Crossover…). */
          carpetas: z
            .array(
              z.object({
                numero: z.number().int(),
                etapa: z.string(),
                etapaEn: z.string().optional(),
                descripcion: z.string().optional(),
              }),
            )
            .default([]),
        }),
      )
      .default([]),
    /** Grupos de la página «Relacionadas y sagas», por el `orden` de cada saga (desde ≤ orden < hasta). */
    gruposSagas: z
      .array(
        z.object({
          titulo: z.string(),
          texto: z.string().optional(),
          tituloEn: z.string().optional(),
          textoEn: z.string().optional(),
          desde: z.number(),
          hasta: z.number(),
        }),
      )
      .default([]),
    /** Ambiente visual: acento y su versión para texto en modo claro y oscuro. */
    tema: z.record(z.string(), z.string()).default({}),
  }),
});

/* ------------------------------------------------------------------ */
/* Relacionadas: multiversos, sagas, trilogías…                        */
/* ------------------------------------------------------------------ */
const sagas = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './contenido/sagas', generateId: idPorNombreDeArchivo }),
  schema: z.object({
    nombre: z.string(),
    universo: reference('universos'),
    tipo: z.enum(TIPOS_SAGA).default('saga'),
    /** Saga que la contiene (p. ej. "Fase 3" está dentro de "Saga del Infinito"). */
    padre: reference('sagas').optional(),
    orden: z.number().default(0),
    descripcion: z.string().optional(),
    /** Versión inglesa (/en/) del nombre y la descripción. */
    nombreEn: z.string().optional(),
    descripcionEn: z.string().optional(),
    notas: z.string().optional(),
    notasEn: z.string().optional(),
    fuente: z.string().optional(),
  }),
});

/* ------------------------------------------------------------------ */
/* Personajes                                                        */
/* ------------------------------------------------------------------ */
/** Fuentes consultadas de verdad para un texto de la Wiki: se muestran al pie. */
const fuentesWiki = z.array(z.object({ nombre: z.string(), url: z.string().url() })).default([]);

const personajes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './contenido/personajes', generateId: idPorNombreDeArchivo }),
  schema: ({ image }) =>
    z.object({
      nombre: z.string(),
      /** Nombre en la versión inglesa (/en/): «Capitán América» → «Captain America». */
      nombreEn: z.string().optional(),
      /** Otros nombres por los que se le conoce (también sirven para el buscador). */
      alias: z.array(z.string()).default([]),
      /** Alias que solo existen en español («Dios del Trueno»): no se muestran en la versión inglesa */
      aliasEs: z.array(z.string()).default([]),
      identidad: z.string().optional(),
      universo: reference('universos'),
      /** Conocido sobre todo como villano, aunque haya cambiado de bando (ranking de villanos) */
      villano: z.boolean().default(false),
      imagen: image().optional(),
      notas: z.string().optional(),
      /** Una frase sin spoilers para el índice de la Wiki y los buscadores. El texto de la Wiki es el cuerpo del archivo. */
      resumen: z.string().optional(),
      resumenEn: z.string().optional(),
      fuentes: fuentesWiki,
    }),
});

/* ------------------------------------------------------------------ */
/* Wiki: equipos, lugares, objetos y conceptos                         */
/* ------------------------------------------------------------------ */
const wiki = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './contenido/wiki', generateId: idPorNombreDeArchivo }),
  schema: z.object({
    nombre: z.string(),
    nombreEn: z.string().optional(),
    universo: reference('universos'),
    tipo: z.enum(TIPOS_WIKI),
    alias: z.array(z.string()).default([]),
    /** Alias que solo existen en español: no se muestran en la versión inglesa */
    aliasEs: z.array(z.string()).default([]),
    /** Una frase sin spoilers para el índice de la Wiki y los buscadores */
    resumen: z.string(),
    resumenEn: z.string(),
    personajes: z.array(reference('personajes')).default([]),
    titulos: z.array(reference('titulos')).default([]),
    relacionadas: z.array(reference('wiki')).default([]),
    fuentes: fuentesWiki,
  }),
});

/** Versión inglesa de los textos de la Wiki. El id es «personajes/thor» o «wiki/vengadores». */
const textosEn = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './contenido/en',
    generateId: ({ entry }) => {
      const partes = entry.replace(/\.md$/i, '').split('/');
      return `${partes[0]}/${partes[partes.length - 1]}`;
    },
  }),
  schema: z.object({}),
});

/* ------------------------------------------------------------------ */
/* Títulos: una ficha por película, temporada, One-Shot, especial…     */
/* ------------------------------------------------------------------ */
const apariciones = z.union([
  // Forma corta: solo el id → `- thor`
  reference('personajes').transform((p) => ({ personaje: p, papel: undefined, actor: undefined, notas: undefined })),
  // Forma larga: `- { personaje: thor, actor: Chris Hemsworth, papel: protagonista }`
  z.object({
    personaje: reference('personajes'),
    actor: z.string().optional(),
    papel: z.enum(PAPELES).optional(),
    notas: z.string().optional(),
  }),
]);

/** Código de capítulo: "1x01". */
const codigoCapitulo = z.string().regex(/^\d+x\d{2,3}$/, 'Usa el formato temporadaxcapítulo, ej. "1x01"');

const titulos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './contenido/titulos', generateId: idPorNombreDeArchivo }),
  schema: ({ image }) =>
    z.object({
      /** Título en España (principal). */
      titulo: z.string(),
      /** Título original (se muestra debajo). */
      tituloOriginal: z.string().optional(),
      /** Otros títulos (Latinoamérica, provisionales…). El buscador también los usa. */
      otrosTitulos: z.array(z.string()).default([]),

      tipo: z.enum(CLAVES_TIPO),
      /** De animación (película animada, serie animada…). Se filtra aparte del tipo. */
      animada: z.boolean().default(false),
      universo: reference('universos'),
      /** Id de una sección del universo: umc, pre-umc, animacion… */
      seccion: slug,
      /** Tu número dentro de la sección (001 → 1). En UMC es el orden cronológico; en Pre-UMC, el de estreno. */
      numero: z.number().optional(),
      /**
       * Si la ficha ocupa varios números (una temporada repartida en la cronología),
       * cada tramo indica su número y qué capítulos abarca.
       */
      tramos: z
        .array(z.object({ numero: z.number(), desde: codigoCapitulo, hasta: codigoCapitulo }))
        .default([]),
      /** Página de tu Archivador ROJO donde está la ficha impresa. */
      paginaArchivador: z.number().int().optional(),
      /** Calidad de tu copia (las insignias de las fichas). */
      calidad: z.array(z.enum(CALIDADES)).default([]),
      /**
       * En secciones ordenadas por carpetas: en qué carpeta va, su código de visionado ("2.3")
       * y su posición dentro de la carpeta. En ellas, `numero` es el de la carpeta del disco (011 Smallville).
       */
      visionado: z
        .object({ carpeta: z.number().int(), codigo: z.string().optional(), orden: z.number() })
        .optional(),
      /** Pendiente de ver o de colocar (la lista «EN ESPERA» de tus documentos). */
      enEspera: z.boolean().default(false),

      /** Para temporadas: id común de la serie (agrupa sus temporadas) y número de temporada. */
      serie: slug.optional(),
      temporada: z.number().int().positive().optional(),
      /** Para series en una sola ficha (sin desglose por temporadas): cuántas tiene. */
      temporadas: z.number().int().positive().optional(),
      /** false si el título está en tu índice o videoteca pero aún no tiene ficha en tus documentos. */
      fichaPropia: z.boolean().default(true),

      sagas: z.array(reference('sagas')).default([]),

      anio: z.number().int().min(1900).max(2100),
      anioFin: z.number().int().optional(),
      fechaEstreno: z.coerce.date().optional(),
      fechaEstrenoEspana: z.coerce.date().optional(),
      /** Cuándo transcurre (línea temporal del UMC): "2016", "1943–1945" o "sin fecha". Ver src/lib/lineaTemporal.ts */
      epoca: z.string().optional(),

      nacionalidad: z.string().optional(),
      /** Minutos (en series, duración aproximada por capítulo). */
      duracion: z.number().int().positive().optional(),
      direccion: unoOVarios,
      guion: unoOVarios,
      /** Compositor de la banda sonora (si falta, el de TMDB). */
      musica: unoOVarios,
      productora: unoOVarios,
      distribuidora: unoOVarios,

      argumento: z.string().optional(),
      reparto: z.array(z.object({ actor: z.string(), personaje: z.string().optional() })).default([]),
      personajes: z.array(apariciones).default([]),

      capitulos: z
        .array(
          z.object({
            codigo: codigoCapitulo,
            titulo: z.string(),
            argumento: z.string().optional(),
            direccion: unoOVarios,
            guion: unoOVarios,
            duracion: z.number().int().positive().optional(),
          }),
        )
        .default([]),

      /** Imágenes de la ficha: portada y contraportada de tu edición, y otras. */
      imagenes: z
        .array(
          z.object({
            src: image(),
            rol: z.enum(['portada', 'contraportada', 'imagen']).default('imagen'),
            alt: z.string().optional(),
          }),
        )
        .default([]),
      /** Id del vídeo de YouTube (lo que va tras `v=`). */
      trailer: z.string().regex(/^[\w-]{11}$/, 'Debe ser el id de 11 caracteres de YouTube').optional(),
      tmdb: z.object({ id: z.number().int(), tipo: z.enum(['movie', 'tv']) }).optional(),
      /**
       * Canciones conocidas que suenan en el título (no la partitura). `momento` dice dónde, sin destripar nada
       * importante («Créditos iniciales»); `momentoEn`, lo mismo en inglés. El álbum de la banda sonora no va aquí:
       * lo busca scripts/sincronizar_bandas_sonoras.py.
       */
      canciones: z
        .array(z.object({ titulo: z.string(), artista: z.string(), momento: z.string().optional(), momentoEn: z.string().optional() }))
        .default([]),

      conexiones: z
        .object({
          verAntes: z.array(reference('titulos')).default([]),
          verDespues: z.array(reference('titulos')).default([]),
          relacionados: z.array(reference('titulos')).default([]),
          postCreditos: z.array(textoConSpoiler).default([]),
          cameos: z
            .array(
              z.object({
                descripcion: z.string(),
                personaje: reference('personajes').optional(),
                titulo: reference('titulos').optional(),
                spoiler: z.boolean().default(true),
              }),
            )
            .default([]),
        })
        .default({ verAntes: [], verDespues: [], relacionados: [], postCreditos: [], cameos: [] }),

      /** Información que no encaja en ningún campo, o dudosa. Nunca se descarta. */
      notas: z.string().optional(),
      /** Las notas en inglés, para la versión inglesa (/en/). */
      notasEn: z.string().optional(),
      /** De qué documento y diapositiva salió la información (para trazabilidad). */
      fuente: z.string().optional(),
    }),
});

/* ------------------------------------------------------------------ */
/* Visionados: orden capítulo a capítulo entre varias series           */
/* ------------------------------------------------------------------ */
const visionados = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './contenido/visionados', generateId: idPorNombreDeArchivo }),
  schema: z.object({
    nombre: z.string(),
    universo: reference('universos'),
    seccion: slug,
    /** Carpeta de visionado a la que pertenece (sección con `orden: carpetas`). */
    carpeta: z.number().int(),
    /** Código del bloque en tus documentos ("5.1", "7.2"). */
    codigo: z.string().optional(),
    orden: z.array(
      z.object({
        /** Tu número de orden (01, 02…). */
        n: z.number().int().optional(),
        /** Ficha de la temporada. */
        titulo: reference('titulos'),
        /** Capítulo ("2x08"). Sin código: la temporada entera va en ese punto. */
        codigo: codigoCapitulo.optional(),
        capitulo: z.string().optional(),
        megacrossover: z.boolean().default(false),
        nota: z.string().optional(),
      }),
    ),
    notas: z.string().optional(),
    fuente: z.string().optional(),
  }),
});

/* ------------------------------------------------------------------ */
/* Videojuegos                                                         */
/* ------------------------------------------------------------------ */
const videojuegos = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './contenido/videojuegos', generateId: idPorNombreDeArchivo }),
  schema: z.object({
    /** Título con el que se vende en España (casi siempre el original). */
    titulo: z.string(),
    /** Título en inglés, si es distinto. */
    tituloEn: z.string().optional(),
    universo: reference('universos'),
    /** Id del juego en IGDB (https://www.igdb.com): de ahí salen portada, capturas, plataformas, estudio y nota. */
    igdb: z.number().int(),
    /** Año de salida (lo usa la estantería aunque aún no se haya sincronizado). Sin año: sin fecha anunciada. */
    anio: z.number().int().min(1970).max(2100).optional(),
    /** Aún no ha salido: va en Próximamente y en la estantería aparte. */
    proximamente: z.boolean().default(false),
    saga: z.enum(IDS_SAGA_JUEGO).optional(),
    /** Sinopsis propia, sin spoilers, en español e inglés. */
    sinopsis: z.string(),
    sinopsisEn: z.string(),
    /** Por qué es importante (una frase). */
    destacado: z.string().optional(),
    destacadoEn: z.string().optional(),
    personajes: z.array(reference('personajes')).default([]),
    wiki: z.array(reference('wiki')).default([]),
    /** Películas o series relacionadas de la colección. */
    titulos: z.array(reference('titulos')).default([]),
    /** Ediciones (coleccionista, deluxe, remasters…) que IGDB no enlaza con el juego: sus ids de IGDB. Las enlazadas se encuentran solas. */
    ediciones: z.array(z.number().int()).default([]),
    /** Fichas que se emparejarían solas por el título pero no tienen nada que ver (ids de ficha). */
    noRelacionar: z.array(z.string()).default([]),
    /** Id de la app en Steam si IGDB no lo trae (para el enlace y los precios). */
    steam: z.number().int().optional(),
    /** Plataformas que IGDB pone en otra edición (remasters…): ids de plataforma de IGDB (6 = PC, 167 = PS5…). */
    masPlataformas: z.array(z.number().int()).default([]),
    /** Ya no se vende en tiendas digitales (licencias caducadas): se avisa en la ficha. */
    retirado: z.boolean().default(false),
    notas: z.string().optional(),
    notasEn: z.string().optional(),
  }),
});


/* ------------------------------------------------------------------ */
/* Cómics                                                              */
/* ------------------------------------------------------------------ */
/** Una edición española de un cómic (Panini, ECC, Forum, Planeta…). */
const edicionComic = z.object({
  editorial: z.string(),
  /** Título del tomo tal como se publicó (con la colección delante si la lleva: «Marvel Gold. …»). */
  titulo: z.string(),
  /** Año de la edición (el primero si salió en varios tomos o números). */
  anio: z.number().int().min(1940).max(2100),
  /** Tomo, cartoné, rústica, grapa, 7 números… */
  formato: z.string().optional(),
  formatoEn: z.string().optional(),
  /** Id de la serie en el Grand Comics Database (comics.org/series/<id>/): para el enlace y comprobar los datos. */
  gcd: z.number().int().optional(),
});

const comics = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './contenido/comics', generateId: idPorNombreDeArchivo }),
  schema: z.object({
    /** Título original (en inglés). */
    titulo: z.string(),
    /** Título con el que se ha publicado en España, si es distinto. */
    tituloEs: z.string().optional(),
    universo: reference('universos'),
    tipo: z.enum(TIPOS_COMIC),
    /** Años de publicación original. */
    anio: z.number().int().min(1930).max(2100),
    anioFin: z.number().int().min(1930).max(2100).optional(),
    /** Números originales que comprende («Civil War #1-7»). */
    numeros: z.string(),
    guion: z.array(z.string()).min(1),
    dibujo: z.array(z.string()).min(1),
    /** Sinopsis propia, sin spoilers gordos, en español e inglés. */
    sinopsis: z.string(),
    sinopsisEn: z.string(),
    /** Por qué es importante (una frase). */
    destacado: z.string(),
    destacadoEn: z.string(),
    personajes: z.array(reference('personajes')).default([]),
    wiki: z.array(reference('wiki')).default([]),
    /** Películas y series de la colección basadas (del todo o en parte) en este cómic: salen en su ficha como «Basada en el cómic». */
    adaptaciones: z.array(reference('titulos')).default([]),
    /** Id de la serie original en el Grand Comics Database (para el enlace y los datos de la serie). */
    gcd: z.number().int().optional(),
    /**
     * Detección automática de ediciones españolas en el GCD (scripts/sincronizar_comics.mjs): «consulta» es lo que se busca
     * en los nombres de las series, y «nombres», cómo termina el nombre de una edición válida (exacto o «Colección. Nombre»).
     */
    /** Id en Metron (metron.cloud) del primer número original: de ahí sale su precio de portada en EE. UU. (scripts/precios_comics.mjs). */
    metron: z.number().int().optional(),
    gcdBuscar: z.object({ consulta: z.array(z.string()).min(1), nombres: z.array(z.string()).min(1) }).optional(),
    /** Ediciones en España: la primera es la recomendada (completa y reciente); después, las anteriores. */
    ediciones: z.array(edicionComic).min(1),
    notas: z.string().optional(),
    notasEn: z.string().optional(),
  }),
});

export const collections = { universos, sagas, personajes, wiki, textosEn, titulos, visionados, videojuegos, comics };
