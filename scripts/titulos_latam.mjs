/**
 * Títulos de Latinoamérica: para cada ficha con id de TMDB, el título con el que se estrenó en México (la traducción
 * «es-MX» de TMDB, que es la que usa casi toda Latinoamérica). Solo se guarda si existe esa traducción y es distinta
 * del título de España. Lo escribe en datos/titulos-latam.json; la web lo usa en el buscador, en la ficha
 * («En Latinoamérica: …») y en los datos estructurados (alternateName).
 *
 * Uso:  node scripts/titulos_latam.mjs          → todas las fichas
 * Necesita TMDB_API_TOKEN en .env. Antes de publicar un cambio, hay que revisar la lista (traducciones raras de TMDB):
 * lo que no sirva va en EXCLUIR, con el motivo.
 */
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const YAML = createRequire(path.join(RAIZ, 'package.json'))('yaml');
const SALIDA = path.join(RAIZ, 'datos', 'titulos-latam.json');

/** Fichas cuya traducción de TMDB no es un título real de estreno (motivo al lado). */
const EXCLUIR = {
  'dc/batman-el-regreso-del-caballero-oscuro': 'TMDB añade «Parte 1» y la ficha es la obra completa',
  'dc/constantine-ciudad-de-demonios': 'lleva «- La película», no es el título',
  'dc/las-aventuras-de-superman': 'solo «Superman»: genérico',
  'dc/the-batman': 'solo «Batman»: genérico',
  'dc/hombre-cometa': 'traducción dudosa',
  'marvel/daredevil-t1': 'etiqueta «Marvel - …» de Netflix', 'marvel/daredevil-t2': 'ídem', 'marvel/daredevil-t3': 'ídem',
  'marvel/iron-fist-t1': 'ídem', 'marvel/iron-fist-t2': 'ídem',
  'marvel/jessica-jones-t1': 'ídem', 'marvel/jessica-jones-t2': 'ídem', 'marvel/jessica-jones-t3': 'ídem',
  'marvel/luke-cage-t1': 'ídem', 'marvel/luke-cage-t2': 'ídem', 'marvel/the-defenders-t1': 'ídem',
  'marvel/the-punisher-t1': 'ídem', 'marvel/the-punisher-t2': 'ídem',
  'marvel/doctor-strange-el-hechicero-supremo': 'solo «Doctor Strange»: genérico',
  'marvel/wolverine': 'lleva «(Anime)»', 'marvel/x-men-anime': 'solo «X-Men»: genérico', 'marvel/x-men-la-serie-animada': 'solo «X-Men»: genérico',
  'marvel/the-avengers-united-they-stand': 'solo «Los Vengadores»: genérico',
  'marvel/spider-man-1978': '«Supaidaman» es la romanización japonesa',
  'marvel/modok': 'título con errata («Marvels M.O.D.O.K»)',
  'marvel/los-vengadores-justicia-y-venganza': 'traducción dudosa',
};

/** Correcciones de escritura (mayúsculas, tildes, signos) del título de TMDB. */
const CORREGIR = {
  'dc/aves-de-presa-y-la-fantabulosa-emancipacion-de-harley-quinn': 'Aves de presa y la fantabulosa emancipación de una Harley Quinn',
  'marvel/the-falcon-and-the-winter-soldier-t1': 'Falcon y el Soldado del Invierno',
  'marvel/the-fantastic-four-1967': 'Los 4 Fantásticos',
  'marvel/spider-man-unlimited': 'El Hombre-Araña: Sin límites',
  'marvel/iron-man-2008': 'Iron Man: El hombre de hierro',
  'marvel/lego-marvel-super-heroes-avengers-reassembled': 'LEGO Marvel Super Héroes: ¡Vengadores reensamblados!',
  'marvel/lego-marvel-super-heroes-maximum-overload': 'LEGO Marvel Super Héroes: Sobrecarga máxima',
};

const env = { ...process.env };
if (existsSync(path.join(RAIZ, '.env')))
  for (const l of readFileSync(path.join(RAIZ, '.env'), 'utf8').split(/\r?\n/)) {
    const i = l.indexOf('=');
    if (i > 0 && !l.trimStart().startsWith('#')) env[l.slice(0, i).trim()] ??= l.slice(i + 1).trim().replace(/^["']|["']$/g, '');
  }
if (!env.TMDB_API_TOKEN) {
  console.log('Falta TMDB_API_TOKEN: no hago nada.');
  process.exit(0);
}

/** Para comparar títulos sin acentos, signos ni mayúsculas. */
const clave = (t) => t.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '');

const traducciones = new Map();
async function tituloMx(tipo, id) {
  const k = `${tipo}/${id}`;
  if (!traducciones.has(k)) {
    const r = await fetch(`https://api.themoviedb.org/3/${tipo}/${id}/translations`, { headers: { Authorization: `Bearer ${env.TMDB_API_TOKEN}` } });
    const d = r.ok ? await r.json() : {};
    const mx = (d.translations ?? []).find((t) => t.iso_639_1 === 'es' && t.iso_3166_1 === 'MX');
    traducciones.set(k, (mx?.data?.title || mx?.data?.name || '').trim());
    await new Promise((res) => setTimeout(res, 60));
  }
  return traducciones.get(k);
}

const salida = {};
const base = path.join(RAIZ, 'contenido', 'titulos');
for (const universo of readdirSync(base)) {
  for (const id of readdirSync(path.join(base, universo)).sort()) {
    const archivo = path.join(base, universo, id, 'index.md');
    if (!existsSync(archivo)) continue;
    const fm = YAML.parse(readFileSync(archivo, 'utf8').split(/^---\s*$/m)[1] ?? '');
    if (!fm?.tmdb?.id || EXCLUIR[`${universo}/${id}`]) continue;
    const mx = CORREGIR[`${universo}/${id}`] ?? await tituloMx(fm.tmdb.tipo === 'tv' ? 'tv' : 'movie', fm.tmdb.id);
    if (!mx) continue;
    // Las temporadas llevan el nombre de la serie: se compara con el título de la ficha sin «· T2»
    const propios = [fm.titulo, ...(fm.otrosTitulos ?? [])].map(String);
    if (propios.some((t) => clave(t) === clave(mx))) continue;
    salida[`${universo}/${id}`] = mx;
  }
}
writeFileSync(SALIDA, JSON.stringify(salida, null, 1) + '\n');
console.log(`${Object.keys(salida).length} títulos de Latinoamérica distintos (de ${traducciones.size} obras consultadas) → datos/titulos-latam.json`);
