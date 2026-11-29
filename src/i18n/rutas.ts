/**
 * Direcciones de la versión inglesa. Se calculan solas a partir de los datos, así que no hay tabla que mantener:
 *   /marvel/capitan-america-el-primer-vengador/ → /en/marvel/captain-america-the-first-avenger/
 *   /marvel/umc/ → /en/marvel/mcu/ · /marvel/personajes/capitan-america/ → /en/marvel/characters/captain-america/
 *   /marvel/guias/orden-umc/ → /en/marvel/guides/mcu-watch-order/ · /acerca/ → /en/about/
 * Las fichas usan su título en inglés (de TMDB); las secciones, su `idEn`; personajes y sagas, su `nombreEn`.
 * Si dos direcciones coinciden, se añade el año (o el universo) para que no se repitan.
 */
import { getCollection } from 'astro:content';
import { GUIAS } from '../config/guias';
import { PLATAFORMAS } from '../config/plataformas';
import { mesesConEstrenos, rutaMes } from '../lib/estrenosMes';
import { aniosConEstrenos } from '../lib/estrenosAnio';
import { todosLosTitulos, universosActivos } from '../lib/datos';
import { actores } from '../lib/actores';
import { JUEGOS } from '../config/juegos';
import { todosLosEstrenos } from '../lib/proximamente';
import { fichasJuego } from '../lib/videojuegos';
import { fichasComic } from '../lib/comics';
import { ESPECIALES } from '../config/especiales';

/** Palabras fijas de las direcciones. */
export const SEGMENTOS = { personajes: 'characters', carpetas: 'folders', guias: 'guides', acerca: 'about', privacidad: 'privacy', proximamente: 'coming-soon', miProgreso: 'my-progress', miAno: 'my-year',recomendaciones: 'recommendations', estadisticas: 'stats', actores: 'actors', noticias: 'news', pasatiempos: 'games', maraton: 'marathon', rankings: 'rankings', poscreditos: 'post-credits', novedades: 'whats-new', wiki: 'wiki', dondeVer: 'where-to-watch', estrenos: 'releases', insertar: 'embed', series: 'series', videojuegos: 'video-games', comics: 'comics', rutasLectura: 'reading-orders' } as const;
export type Segmento = keyof typeof SEGMENTOS;
export const segmento = (s: Segmento, idioma: 'es' | 'en') => (idioma === 'en' ? SEGMENTOS[s] : s);

export function slug(texto: string) {
  return texto
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/(?<=\b[a-z])\.(?=[a-z]\b)/g, '') // S.H.I.E.L.D. → shield
    .replace(/\./g, '')
    .replace(/&/g, ' and ')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

interface Tablas {
  fichas: Map<string, string>;
  secciones: Map<string, string>; // "universo/id" → idEn
  personajes: Map<string, string>;
  wiki: Map<string, string>;
  sagas: Map<string, string>;
  guias: Map<string, string>;
  /** "universo/serie" → slug inglés de la página de la serie completa */
  series: Map<string, string>;
  /** Id del videojuego → slug inglés */
  juegos: Map<string, string>;
  /** Id del cómic → slug inglés */
  comics: Map<string, string>;
  /** Dirección española completa → inglesa, y al revés */
  aIngles: Map<string, string>;
  aEspanol: Map<string, string>;
}

let cache: Promise<Tablas> | undefined;
export function tablasEn() {
  cache ??= calcular();
  return cache;
}

/** Elige un slug libre dentro de un grupo, probando alternativas en orden. */
function libre(usados: Set<string>, opciones: string[]) {
  for (const o of opciones) if (o && !usados.has(o)) return usados.add(o), o;
  let n = 2;
  while (usados.has(`${opciones[0]}-${n}`)) n++;
  const o = `${opciones[0]}-${n}`;
  usados.add(o);
  return o;
}

async function calcular(): Promise<Tablas> {
  const universos = await universosActivos();
  const activos = new Set(universos.map((u) => u.id));
  const secciones = new Map<string, string>();
  const reservados = new Map<string, Set<string>>(); // por universo: secciones y palabras fijas
  for (const u of universos) {
    const r = new Set<string>(['sagas', 'buscar', ...Object.values(SEGMENTOS)]);
    for (const s of u.data.secciones) {
      const id = s.idEn ?? s.id;
      secciones.set(`${u.id}/${s.id}`, id);
      r.add(id);
    }
    reservados.set(u.id, r);
  }

  // Fichas: por universo, en orden estable (por id) para que el resultado no cambie entre compilaciones
  const fichas = new Map<string, string>();
  const titulosEn = (await todosLosTitulos('en')).filter((t) => activos.has(t.universo)).sort((a, b) => a.id.localeCompare(b.id));
  for (const u of activos) {
    const usados = new Set(reservados.get(u));
    for (const t of titulosEn.filter((x) => x.universo === u)) {
      const base = slug(t.d.titulo) + (t.d.temporada ? `-season-${t.d.temporada}` : '');
      fichas.set(t.id, libre(usados, [base || t.id, `${base}-${t.d.anio}`, t.id]));
    }
  }

  // Personajes y sagas: el id es global (entre universos), así que se evita repetir en todos
  const personajes = new Map<string, string>();
  const usadosP = new Set<string>();
  for (const p of (await getCollection('personajes')).sort((a, b) => a.id.localeCompare(b.id))) {
    const base = slug(p.data.nombreEn ?? p.data.nombre);
    personajes.set(p.id, libre(usadosP, [base, `${base}-${p.data.universo.id}`, p.id]));
  }
  const wiki = new Map<string, string>();
  const usadosW = new Set<string>();
  for (const e of (await getCollection('wiki')).sort((a, b) => a.id.localeCompare(b.id))) {
    const base = slug(e.data.nombreEn ?? e.data.nombre);
    wiki.set(e.id, libre(usadosW, [base, `${base}-${e.data.universo.id}`, e.id]));
  }
  const sagas = new Map<string, string>();
  const usadosS = new Set<string>();
  for (const s of (await getCollection('sagas')).sort((a, b) => a.id.localeCompare(b.id))) {
    const base = slug(s.data.nombreEn ?? s.data.nombre);
    sagas.set(s.id, libre(usadosS, [base, `${base}-${s.data.universo.id}`, s.id]));
  }
  // Videojuegos: título inglés (o el de la ficha) dentro de cada universo
  const juegos = new Map<string, string>();
  const usadosJ = new Map<string, Set<string>>();
  for (const j of (await fichasJuego()).sort((a, b) => a.id.localeCompare(b.id))) {
    const U = j.data.universo.id;
    if (!usadosJ.has(U)) usadosJ.set(U, new Set());
    const base = slug(j.data.tituloEn ?? j.data.titulo);
    juegos.set(j.id, libre(usadosJ.get(U)!, [base || j.id, `${base}-${j.data.anio ?? ''}`, j.id]));
  }
  // Cómics: título original (en inglés) dentro de cada universo
  const comics = new Map<string, string>();
  const usadosC = new Map<string, Set<string>>();
  for (const c of (await fichasComic()).sort((a, b) => a.id.localeCompare(b.id))) {
    const U = c.data.universo.id;
    if (!usadosC.has(U)) usadosC.set(U, new Set());
    const base = slug(c.data.titulo);
    comics.set(c.id, libre(usadosC.get(U)!, [base || c.id, `${base}-${c.data.anio}`, c.id]));
  }
  const guias = new Map(GUIAS.map((g) => [g.id, g.idEn ?? g.id]));
  // Series con varias temporadas (/<universo>/series/<serie>/): título inglés de su primera temporada
  const series = new Map<string, string>();
  for (const u of activos) {
    const usados = new Set<string>();
    const deU = titulosEn.filter((x) => x.universo === u && x.d.serie).sort((a, b) => (a.d.temporada ?? 0) - (b.d.temporada ?? 0));
    for (const id of [...new Set(deU.map((x) => x.d.serie!))].sort()) {
      const temporadas = deU.filter((x) => x.d.serie === id);
      if (temporadas.length < 2) continue;
      const base = slug(temporadas[0].d.titulo);
      series.set(`${u}/${id}`, libre(usados, [base || id, `${base}-${temporadas[0].d.anio}`, id]));
    }
  }

  // Direcciones completas
  const aIngles = new Map<string, string>([
    ['/', '/en/'],
    ['/acerca/', `/en/${SEGMENTOS.acerca}/`],
    ['/privacidad/', `/en/${SEGMENTOS.privacidad}/`],
    ['/proximamente/', `/en/${SEGMENTOS.proximamente}/`],
    ['/mi-progreso/', `/en/${SEGMENTOS.miProgreso}/`],
    ['/mi-ano/', `/en/${SEGMENTOS.miAno}/`],
    ['/recomendaciones/', `/en/${SEGMENTOS.recomendaciones}/`],
    ['/estadisticas/', `/en/${SEGMENTOS.estadisticas}/`],
    ['/actores/', `/en/${SEGMENTOS.actores}/`],
    ['/noticias/', `/en/${SEGMENTOS.noticias}/`],
    ['/pasatiempos/', `/en/${SEGMENTOS.pasatiempos}/`],
    ['/maraton/', `/en/${SEGMENTOS.maraton}/`],
    ['/rankings/', `/en/${SEGMENTOS.rankings}/`],
    ['/poscreditos/', `/en/${SEGMENTOS.poscreditos}/`],
    ['/novedades/', `/en/${SEGMENTOS.novedades}/`],
    ['/donde-ver/', `/en/${SEGMENTOS.dondeVer}/`],
    ['/videojuegos/', `/en/${SEGMENTOS.videojuegos}/`],
    ['/comics/', `/en/${SEGMENTOS.comics}/`],
    ['/comics/rutas-de-lectura/', `/en/${SEGMENTOS.comics}/${SEGMENTOS.rutasLectura}/`],
  ]);
  for (const m of mesesConEstrenos()) aIngles.set(`/estrenos/${rutaMes(m, 'es')}/`, `/en/${SEGMENTOS.estrenos}/${rutaMes(m, 'en')}/`);
  for (const a of await aniosConEstrenos()) aIngles.set(`/estrenos/${a}/`, `/en/${SEGMENTOS.estrenos}/${a}/`);
  for (const p of PLATAFORMAS) aIngles.set(`/donde-ver/${p.id}/`, `/en/${SEGMENTOS.dondeVer}/${p.id}/`);
  // Final explicado de los especiales de estreno publicados ([universo]/[clave]/[final].astro)
  for (const x of Object.values(ESPECIALES))
    if (x.final?.publicado) aIngles.set(`/${x.universo}/${x.ruta.es}/final-explicado/`, `/en/${x.universo}/${x.ruta.en}/ending-explained/`);
  for (const e of todosLosEstrenos()) aIngles.set(`/proximamente/${e.ruta.es}/`, `/en/${SEGMENTOS.proximamente}/${e.ruta.en}/`);
  for (const a of await actores()) aIngles.set(`/actores/${a.id}/`, `/en/${SEGMENTOS.actores}/${a.id}/`);
  for (const j of JUEGOS) aIngles.set(`/pasatiempos/${j.id}/`, `/en/${SEGMENTOS.pasatiempos}/${j.idEn}/`);
  for (const u of universos) {
    const U = u.id;
    aIngles.set(`/${U}/`, `/en/${U}/`);
    for (const s of u.data.secciones) aIngles.set(`/${U}/${s.id}/`, `/en/${U}/${secciones.get(`${U}/${s.id}`)}/`);
    for (const t of titulosEn.filter((x) => x.universo === U)) aIngles.set(`/${U}/${t.id}/`, `/en/${U}/${fichas.get(t.id)}/`);
    aIngles.set(`/${U}/sagas/`, `/en/${U}/sagas/`);
    aIngles.set(`/${U}/personajes/`, `/en/${U}/${SEGMENTOS.personajes}/`);
    aIngles.set(`/${U}/noticias/`, `/en/${U}/${SEGMENTOS.noticias}/`);
    aIngles.set(`/${U}/guias/`, `/en/${U}/${SEGMENTOS.guias}/`);
    aIngles.set(`/${U}/wiki/`, `/en/${U}/${SEGMENTOS.wiki}/`);
    aIngles.set(`/${U}/videojuegos/`, `/en/${U}/${SEGMENTOS.videojuegos}/`);
    aIngles.set(`/${U}/comics/`, `/en/${U}/${SEGMENTOS.comics}/`);
    for (const s of u.data.secciones) for (const c of s.carpetas) aIngles.set(`/${U}/carpetas/${c.numero}/`, `/en/${U}/${SEGMENTOS.carpetas}/${c.numero}/`);
  }
  for (const p of await getCollection('personajes')) {
    if (activos.has(p.data.universo.id))
      aIngles.set(`/${p.data.universo.id}/personajes/${p.id}/`, `/en/${p.data.universo.id}/${SEGMENTOS.personajes}/${personajes.get(p.id)}/`);
  }
  for (const e of await getCollection('wiki')) {
    if (activos.has(e.data.universo.id)) aIngles.set(`/${e.data.universo.id}/wiki/${e.id}/`, `/en/${e.data.universo.id}/${SEGMENTOS.wiki}/${wiki.get(e.id)}/`);
  }
  for (const s of await getCollection('sagas')) {
    if (activos.has(s.data.universo.id)) aIngles.set(`/${s.data.universo.id}/sagas/${s.id}/`, `/en/${s.data.universo.id}/sagas/${sagas.get(s.id)}/`);
  }
  for (const [k, v] of series) { const [U, id] = k.split('/'); aIngles.set(`/${U}/series/${id}/`, `/en/${U}/${SEGMENTOS.series}/${v}/`); }
  for (const j of await fichasJuego()) {
    const U = j.data.universo.id;
    if (activos.has(U)) aIngles.set(`/${U}/videojuegos/${j.id}/`, `/en/${U}/${SEGMENTOS.videojuegos}/${juegos.get(j.id)}/`);
  }
  for (const c of await fichasComic()) {
    const U = c.data.universo.id;
    if (activos.has(U)) aIngles.set(`/${U}/comics/${c.id}/`, `/en/${U}/${SEGMENTOS.comics}/${comics.get(c.id)}/`);
  }
  for (const g of GUIAS) aIngles.set(`/${g.universo}/guias/${g.id}/`, `/en/${g.universo}/${SEGMENTOS.guias}/${guias.get(g.id)}/`);
  const aEspanol = new Map([...aIngles].map(([es, en]) => [en, es]));
  return { fichas, secciones, personajes, wiki, sagas, guias, series, juegos, comics, aIngles, aEspanol };
}

/** Dirección inglesa de una dirección española (si no está en las tablas, se le pone /en delante). */
export async function rutaEn(rutaEs: string) {
  return (await tablasEn()).aIngles.get(rutaEs) ?? (rutaEs === '/' ? '/en/' : `/en${rutaEs}`);
}

/** Dirección española de una inglesa. */
export async function rutaEs(rutaEnIngles: string) {
  return (await tablasEn()).aEspanol.get(rutaEnIngles) ?? (rutaEnIngles.replace(/^\/en(?=\/|$)/, '') || '/');
}

/** Dirección de una página española en el idioma pedido. */
export const rutaEnIdioma = (ruta: string, idioma: 'es' | 'en') => (idioma === 'en' ? rutaEn(ruta) : Promise.resolve(ruta));
