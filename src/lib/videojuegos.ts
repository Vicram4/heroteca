/**
 * Videojuegos: une cada ficha de contenido/videojuegos/ con lo que trae scripts/sincronizar_videojuegos.mjs
 * (datos/videojuegos.json: IGDB e IsThereAnyDeal) y lo deja listo para las páginas.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import sincronizado from '../../datos/videojuegos.json';
import { FAMILIAS, PLATAFORMAS_JUEGO, SAGAS_JUEGO, TIENDAS, type Familia } from '../config/videojuegos';
import type { Idioma } from '../i18n';

export type FichaJuego = CollectionEntry<'videojuegos'>;

interface Oferta { tienda: string; precio: number; normal: number; rebaja: number; moneda: string; url: string }
interface PreciosPais { fecha: string; ofertas: Oferta[]; minimoHistorico: { precio: number; moneda: string } | null }
interface Sincronizado {
  igdb: number;
  nombre: string;
  url?: string;
  fecha: string | null;
  portada: string | null;
  capturas: string[];
  fondo: string | null;
  trailer: string | null;
  plataformas: { id: number; nombre: string }[];
  desarrollo: string[];
  edicion: string[];
  nota: number | null;
  votos: number;
  notaCritica: number | null;
  generos: string[];
  modos: string[];
  steam: number | null;
  precios: ({ itad?: string } & Partial<Record<'ES' | 'US', PreciosPais>>) | null;
  ediciones?: { igdb: number; nombre: string; titulo: string; fecha: string | null; portada: string; plataformas: { id: number; nombre: string }[] }[];
}
const DATOS = sincronizado as unknown as { fecha: string; juegos: Record<string, Sincronizado> };

export interface Plataforma { id: number; nombre: string; familia: Familia; tienda?: keyof typeof TIENDAS; actual: boolean }

export interface Juego {
  id: string;
  universo: string;
  titulo: string;
  anio?: number;
  /** AAAA-MM-DD, solo si IGDB la da y cuadra con el año de la ficha */
  fecha?: string;
  proximamente: boolean;
  retirado: boolean;
  saga?: { id: string; nombre: string };
  sinopsis: string;
  destacado?: string;
  notas?: string;
  personajes: string[];
  wiki: string[];
  titulos: string[];
  portada?: string;
  capturas: string[];
  fondo?: string;
  trailer?: string;
  plataformas: Plataforma[];
  familias: Familia[];
  desarrollo: string[];
  edicion: string[];
  /** Nota media de IGDB (0-100) con al menos VOTOS_MIN valoraciones */
  nota?: number;
  votos: number;
  generos: string[];
  modos: string[];
  steam?: number;
  precios?: PreciosPais & { itad?: string };
  /** Precios del otro país (EE. UU. en dólares en la versión española; España en euros en la inglesa) */
  preciosOtro?: PreciosPais & { pais: 'ES' | 'US' };
  igdbUrl?: string;
  /** Ediciones especiales (coleccionista, deluxe, GOTY, remasters…) */
  ediciones: { titulo: string; anio?: number; portada: string; plataformas: string[] }[];
}

export const VOTOS_MIN = 5;

/** Imagen de IGDB: cover_big (264×374), screenshot_med (569×320), screenshot_big (889×500), 1080p… */
export const imagenIgdb = (id: string, tamano: 'cover_small' | 'cover_big' | 'screenshot_med' | 'screenshot_big' | '720p' | '1080p' = 'cover_big') =>
  `https://images.igdb.com/igdb/image/upload/t_${tamano}/${id}.jpg`;

const GENEROS_ES: Record<string, string> = {
  Adventure: 'Aventura', 'Hack and slash/Beat \'em up': 'Beat ’em up', Fighting: 'Lucha', Shooter: 'Disparos', Platform: 'Plataformas',
  'Role-playing (RPG)': 'Rol', Strategy: 'Estrategia', 'Turn-based strategy (TBS)': 'Estrategia por turnos', Puzzle: 'Puzles',
  'Card & Board Game': 'Cartas', Arcade: 'Arcade', Racing: 'Carreras', Simulator: 'Simulación', Tactical: 'Táctico', Indie: 'Independiente',
  'Point-and-click': 'Aventura gráfica', MOBA: 'MOBA', Music: 'Música', Sport: 'Deportes',
};
const MODOS_ES: Record<string, string> = {
  'Single player': 'Un jugador', Multiplayer: 'Multijugador', 'Co-operative': 'Cooperativo', 'Split screen': 'Pantalla dividida',
  'Massively Multiplayer Online (MMO)': 'Multijugador masivo (MMO)', 'Battle Royale': 'Battle royale',
};
const GENEROS_EN: Record<string, string> = { 'Hack and slash/Beat \'em up': 'Beat ’em up', 'Role-playing (RPG)': 'Role-playing', 'Card & Board Game': 'Card game' };

function plataformaDe(p: { id: number; nombre: string }): Plataforma {
  const c = PLATAFORMAS_JUEGO[p.id];
  return { id: p.id, nombre: c?.nombre ?? p.nombre, familia: c?.familia ?? 'otras', tienda: c?.tienda, actual: c?.actual ?? false };
}

let cache: Promise<FichaJuego[]> | undefined;
const fichas = () => (cache ??= getCollection('videojuegos'));

/** La ficha lista para mostrar en un idioma. */
export function juegoLoc(f: FichaJuego, idioma: Idioma): Juego {
  const d = f.data;
  const s = DATOS.juegos[f.id];
  const en = idioma === 'en';
  const saga = SAGAS_JUEGO.find((x) => x.id === d.saga);
  const extra = d.masPlataformas.filter((id) => !s?.plataformas.some((p) => p.id === id)).map((id) => ({ id, nombre: PLATAFORMAS_JUEGO[id]?.nombre ?? String(id) }));
  const plataformas = [...(s?.plataformas ?? []), ...extra].map(plataformaDe).sort((a, b) => Number(b.actual) - Number(a.actual) || a.nombre.localeCompare(b.nombre));
  const anio = d.anio ?? (s?.fecha && !d.proximamente ? Number(s.fecha.slice(0, 4)) : undefined);
  const fecha = s?.fecha && !d.proximamente && Number(s.fecha.slice(0, 4)) === anio ? s.fecha : undefined;
  const p = s?.precios?.[en ? 'US' : 'ES'];
  const otro = s?.precios?.[en ? 'ES' : 'US'];
  return {
    id: f.id,
    universo: d.universo.id,
    titulo: (en ? d.tituloEn : undefined) ?? d.titulo,
    anio,
    fecha,
    proximamente: d.proximamente,
    retirado: d.retirado,
    saga: saga ? { id: saga.id, nombre: en ? saga.nombreEn : saga.nombre } : undefined,
    sinopsis: en ? d.sinopsisEn : d.sinopsis,
    destacado: en ? d.destacadoEn : d.destacado,
    notas: en ? d.notasEn : d.notas,
    personajes: d.personajes.map((x) => x.id),
    wiki: d.wiki.map((x) => x.id),
    titulos: d.titulos.map((x) => x.id),
    portada: s?.portada ?? undefined,
    capturas: s?.capturas ?? [],
    fondo: s?.fondo ?? undefined,
    trailer: s?.trailer ?? undefined,
    plataformas,
    familias: FAMILIAS.map((x) => x.id).filter((id) => plataformas.some((pl) => pl.familia === id)),
    desarrollo: s?.desarrollo ?? [],
    edicion: s?.edicion ?? [],
    nota: s?.nota && s.votos >= VOTOS_MIN ? s.nota : undefined,
    votos: s?.votos ?? 0,
    generos: (s?.generos ?? []).map((g) => (en ? GENEROS_EN[g] ?? g : GENEROS_ES[g] ?? g)),
    modos: (s?.modos ?? []).map((m) => (en ? m : MODOS_ES[m] ?? m)),
    steam: s?.steam ?? undefined,
    precios: p ? { ...p, itad: s?.precios?.itad } : undefined,
    preciosOtro: otro?.ofertas?.length ? { ...otro, pais: en ? 'ES' : 'US' } : undefined,
    igdbUrl: s?.url,
    ediciones: (s?.ediciones ?? []).map((e) => ({ titulo: e.titulo, anio: e.fecha ? Number(e.fecha.slice(0, 4)) : undefined, portada: e.portada, plataformas: e.plataformas.map((p) => plataformaDe(p).nombre) })),
  };
}

/** Orden de la estantería: por salida (los próximos al final, sin fecha los últimos). */
const porSalida = (a: Juego, b: Juego) => (a.anio ?? 9999) - (b.anio ?? 9999) || (a.fecha ?? '').localeCompare(b.fecha ?? '') || a.titulo.localeCompare(b.titulo);

export async function juegosDe(universo: string, idioma: Idioma) {
  return (await fichas()).filter((f) => f.data.universo.id === universo).map((f) => juegoLoc(f, idioma)).sort(porSalida);
}
export async function todosLosJuegos(idioma: Idioma) {
  return (await fichas()).map((f) => juegoLoc(f, idioma)).sort(porSalida);
}
export async function fichasJuego() {
  return fichas();
}

/** Juegos en los que sale un personaje. */
export async function juegosDePersonaje(personaje: string, idioma: Idioma) {
  return (await todosLosJuegos(idioma)).filter((j) => j.personajes.includes(personaje));
}
/** Juegos ligados a una entrada de la Wiki. */
export async function juegosDeWiki(entrada: string, idioma: Idioma) {
  return (await todosLosJuegos(idioma)).filter((j) => j.wiki.includes(entrada));
}

export const fechaVideojuegos = () => new Date(`${DATOS.fecha}T00:00:00Z`);

/** Precio con su moneda: «3,99 €» / «$3.99». */
export function precioTexto(precio: number, moneda: string, idioma: Idioma) {
  if (precio === 0) return idioma === 'en' ? 'Free' : 'Gratis';
  return new Intl.NumberFormat(idioma === 'en' ? 'en-US' : 'es-ES', { style: 'currency', currency: moneda }).format(precio);
}

/* ------------------------------------------------------------------ */
/* Películas y series relacionadas                                     */
/* ------------------------------------------------------------------ */
/**
 * Fichas de la colección ligadas a cada juego: las que pone la ficha del juego (`titulos`) y, además, las que se
 * emparejan solas: mismo universo, mismo título (en español o en inglés, sin «Marvel's» ni «The Official Game»)
 * y estreno a un año como mucho de la salida del juego (los juegos de las películas).
 */
const normalizar = (t: string) =>
  t
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/^marvel['’]?s\s+/, '')
    .replace(/[:\-–]\s*(the (official )?(video)?game|el videojuego)$/, '')
    .replace(/\b(the )?(official )?(video)?game$/, '')
    .replace(/[^a-z0-9]/g, '');

let cacheRel: Promise<Map<string, string[]>> | undefined;
/** id del juego → ids de fichas relacionadas */
export function relacionesJuegos() {
  cacheRel ??= (async () => {
    const { todosLosTitulos } = await import('./datos');
    const [es, en] = await Promise.all([todosLosTitulos('es'), todosLosTitulos('en')]);
    const porClave = new Map<string, { id: string; anio: number }[]>();
    for (const t of [...es, ...en]) {
      if (t.d.temporada && t.d.temporada > 1) continue;
      const k = `${t.universo}/${normalizar(t.d.titulo)}`;
      const lista = porClave.get(k) ?? [];
      if (!lista.some((x) => x.id === t.id)) lista.push({ id: t.id, anio: t.d.anio });
      porClave.set(k, lista);
    }
    const rel = new Map<string, string[]>();
    for (const f of await fichas()) {
      const anio = f.data.anio;
      const auto = anio ? (porClave.get(`${f.data.universo.id}/${normalizar(f.data.titulo)}`) ?? []).filter((t) => Math.abs(t.anio - anio) <= 1 && !f.data.noRelacionar.includes(t.id)).map((t) => t.id) : [];
      const ids = [...new Set([...f.data.titulos.map((t) => t.id), ...auto])];
      if (ids.length) rel.set(f.id, ids);
    }
    return rel;
  })();
  return cacheRel;
}

/** Juegos ligados a una ficha de película o serie. */
export async function juegosDeTitulo(titulo: string, idioma: Idioma) {
  const rel = await relacionesJuegos();
  return (await todosLosJuegos(idioma)).filter((j) => rel.get(j.id)?.includes(titulo));
}
