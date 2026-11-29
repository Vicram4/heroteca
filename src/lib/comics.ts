/**
 * Cómics: une cada ficha de contenido/comics/ con lo que trae scripts/sincronizar_comics.mjs
 * (datos/comics.json: series del Grand Comics Database) y lo deja listo para las páginas.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import sincronizado from '../../datos/comics.json';
import metron from '../../datos/comics-metron.json';
import { GCD, NOMBRES_TIPO_COMIC, RUTAS_LECTURA, type RutaLectura, type TipoComic } from '../config/comics';
import type { Idioma } from '../i18n';

export type FichaComic = CollectionEntry<'comics'>;

interface SerieGcd { nombre: string; pais: string; idioma: string; editorial: string; desde: number | null; hasta: number | null; numeros: number; formato: string | null }
const DATOS = sincronizado as unknown as { fecha?: string | null; series: Record<string, SerieGcd>; detectadas?: Record<string, string[]> };

const PORTADAS = (metron as unknown as { numeros?: Record<string, { numero: string; precio: number | null; moneda: string; fecha: string | null; url: string }> }).numeros ?? {};

/** Para no repetir una edición escrita a mano que el GCD también trae: mismo nombre (sin signos) y año parecido. */
const clave = (t: string) =>
  t
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\(.*?\)/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

export interface EdicionComic {
  editorial: string;
  titulo: string;
  anio: number;
  formato?: string;
  /** Enlace a la serie en el GCD, si la ficha lo cita */
  gcdUrl?: string;
  /** Números o tomos según el GCD */
  numeros?: number;
  /** Encontrada sola en el GCD (no está escrita en la ficha) */
  delGcd?: boolean;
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
  /** Precio de portada original en EE. UU. del primer número (Metron) */
  portada?: { numero: string; precio: number; moneda: string; anio?: number; url: string };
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
  const ediciones: EdicionComic[] = d.ediciones.map((e) => ({
    editorial: e.editorial,
    titulo: e.titulo,
    anio: e.anio,
    formato: (en ? e.formatoEn : undefined) ?? e.formato,
    gcdUrl: e.gcd ? GCD.serie(e.gcd) : undefined,
    numeros: e.gcd ? DATOS.series[e.gcd]?.numeros || undefined : undefined,
  }));
  // Ediciones españolas que el GCD encontró solas (scripts/sincronizar_comics.mjs), si no están ya escritas en la ficha
  const propias = new Set(d.ediciones.map((e) => String(e.gcd ?? '')));
  for (const id of DATOS.detectadas?.[f.id] ?? []) {
    const s = DATOS.series[id];
    if (!s?.desde || propias.has(id)) continue;
    if (ediciones.some((e) => clave(e.titulo) === clave(s.nombre) && Math.abs(e.anio - s.desde!) <= 1)) continue;
    ediciones.push({ editorial: s.editorial, titulo: s.nombre, anio: s.desde, gcdUrl: GCD.serie(Number(id)), numeros: s.numeros || undefined, delGcd: true });
  }
  // La primera de la ficha es la recomendada; las demás, de la más nueva a la más antigua
  const [recomendada, ...resto] = ediciones;
  resto.sort((a, b) => b.anio - a.anio);
  if (recomendada) ediciones.splice(0, ediciones.length, recomendada, ...resto);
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
    portada: portadaDe(d.metron),
    ediciones,
  };
}

function portadaDe(id?: number) {
  const p = id ? PORTADAS[String(id)] : undefined;
  if (!p || p.precio == null) return undefined;
  return { numero: p.numero, precio: p.precio, moneda: p.moneda, anio: p.fecha ? Number(p.fecha.slice(0, 4)) : undefined, url: p.url };
}

/** Precio con su moneda, en el formato de cada idioma: «0,10 US$» / «$0.10». */
export const precioComic = (precio: number, moneda: string, idioma: Idioma) =>
  new Intl.NumberFormat(idioma === 'en' ? 'en-US' : 'es-ES', { style: 'currency', currency: moneda, currencyDisplay: 'symbol' }).format(precio);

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
