/**
 * Cómics: une cada ficha de contenido/comics/ con lo que trae scripts/sincronizar_comics.mjs
 * (datos/comics.json: series del Grand Comics Database) y lo deja listo para las páginas.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import sincronizado from '../../datos/comics.json';
import { GCD, NOMBRES_TIPO_COMIC, RUTAS_LECTURA, type RutaLectura, type TipoComic } from '../config/comics';
import type { Idioma } from '../i18n';

export type FichaComic = CollectionEntry<'comics'>;

interface SerieGcd { nombre: string; pais: string; idioma: string; editorial: string; desde: number | null; hasta: number | null; numeros: number; formato: string | null }
const DATOS = sincronizado as unknown as { fecha?: string; series: Record<string, SerieGcd> };

export interface EdicionComic {
  editorial: string;
  titulo: string;
  anio: number;
  formato?: string;
  /** Enlace a la serie en el GCD, si la ficha lo cita */
  gcdUrl?: string;
  /** Números o tomos según el GCD */
  numeros?: number;
}

export interface Comic {
  id: string;
  universo: string;
  /** Título que se muestra: el español en español (si lo hay), el original en inglés */
  titulo: string;
  /** El otro título (original en español, español en inglés), si es distinto */
  otroTitulo?: string;
  tipo: TipoComic;
  tipoNombre: string;
  anio: number;
  anioFin?: number;
  anios: string;
  numeros: string;
  guion: string[];
  dibujo: string[];
  sinopsis: string;
  destacado: string;
  notas?: string;
  personajes: string[];
  wiki: string[];
  adaptaciones: string[];
  gcdUrl?: string;
  /** La primera es la más reciente */
  ediciones: EdicionComic[];
}

let cache: Promise<FichaComic[]> | undefined;
const fichas = () => (cache ??= getCollection('comics'));
export const fichasComic = () => fichas();

export function comicLoc(f: FichaComic, idioma: Idioma): Comic {
  const d = f.data;
  const en = idioma === 'en';
  const titulo = en ? d.titulo : (d.tituloEs ?? d.titulo);
  const otro = en ? d.tituloEs : d.titulo;
  const ediciones = [...d.ediciones]
    .map((e, i) => ({ e, i }))
    // La primera de la ficha es la más reciente; las demás, de la más nueva a la más antigua
    .sort((a, b) => (a.i === 0 ? -1 : b.i === 0 ? 1 : b.e.anio - a.e.anio))
    .map(({ e }) => ({
      editorial: e.editorial,
      titulo: e.titulo,
      anio: e.anio,
      formato: (en ? e.formatoEn : undefined) ?? e.formato,
      gcdUrl: e.gcd ? GCD.serie(e.gcd) : undefined,
      numeros: e.gcd ? DATOS.series[e.gcd]?.numeros || undefined : undefined,
    }));
  return {
    id: f.id,
    universo: d.universo.id,
    titulo,
    otroTitulo: otro && otro !== titulo ? otro : undefined,
    tipo: d.tipo,
    tipoNombre: NOMBRES_TIPO_COMIC[d.tipo][idioma],
    anio: d.anio,
    anioFin: d.anioFin,
    anios: d.anioFin && d.anioFin !== d.anio ? `${d.anio}–${d.anioFin}` : String(d.anio),
    numeros: d.numeros,
    guion: d.guion,
    dibujo: d.dibujo,
    sinopsis: en ? d.sinopsisEn : d.sinopsis,
    destacado: en ? d.destacadoEn : d.destacado,
    notas: en ? d.notasEn : d.notas,
    personajes: d.personajes.map((x) => x.id),
    wiki: d.wiki.map((x) => x.id),
    adaptaciones: d.adaptaciones.map((x) => x.id),
    gcdUrl: d.gcd ? GCD.serie(d.gcd) : undefined,
    ediciones,
  };
}

const porAnio = (a: Comic, b: Comic) => a.anio - b.anio || a.titulo.localeCompare(b.titulo);

export async function comicsDe(universo: string, idioma: Idioma) {
  return (await fichas()).filter((f) => f.data.universo.id === universo).map((f) => comicLoc(f, idioma)).sort(porAnio);
}
export async function todosLosComics(idioma: Idioma) {
  return (await fichas()).map((f) => comicLoc(f, idioma)).sort(porAnio);
}
export async function comicsDePersonaje(personaje: string, idioma: Idioma) {
  return (await todosLosComics(idioma)).filter((c) => c.personajes.includes(personaje));
}
export async function comicsDeWiki(entrada: string, idioma: Idioma) {
  return (await todosLosComics(idioma)).filter((c) => c.wiki.includes(entrada));
}
/** «Basada en el cómic»: cómics en los que se basa una película o serie. */
export async function comicsDeTitulo(titulo: string, idioma: Idioma) {
  return (await todosLosComics(idioma)).filter((c) => c.adaptaciones.includes(titulo));
}

/** Rutas de lectura en un idioma. */
export function rutaLoc(r: RutaLectura, idioma: Idioma) {
  const en = idioma === 'en';
  return { id: r.id, idEn: r.idEn, universo: r.universo, nombre: en ? r.nombreEn : r.nombre, intro: en ? r.introEn : r.intro, pasos: r.pasos };
}
/** Las rutas de lectura en las que está un cómic, con el anterior y el siguiente. */
export function rutasDeComic(id: string, idioma: Idioma) {
  return RUTAS_LECTURA.filter((r) => r.pasos.includes(id)).map((r) => {
    const i = r.pasos.indexOf(id);
    return { ruta: rutaLoc(r, idioma), posicion: i + 1, total: r.pasos.length, anterior: r.pasos[i - 1], siguiente: r.pasos[i + 1] };
  });
}

export const fechaComics = () => (DATOS.fecha ? new Date(`${DATOS.fecha}T00:00:00Z`) : undefined);
