/**
 * Cómics: datos del Grand Comics Database (comics.org, licencia CC BY-SA 4.0) para las fichas de contenido/comics/.
 * Lo guarda en datos/comics.json; la web no llama a ninguna API, solo lee ese archivo al compilar.
 *
 * Hace dos cosas, con un tope de peticiones por ejecución (la API no pide clave, pero limita mucho: responde 429 y pide
 * esperar más de media hora):
 *   1. Datos de las series citadas en las fichas (`gcd` y `ediciones[].gcd`): nombre, editorial, años, números.
 *      Las que siguen abiertas (sin año de fin) se refrescan cada mes.
 *   2. Detección de ediciones españolas nuevas: por turnos (primero los cómics que hace más que no se revisan), busca en
 *      el GCD `gcdBuscar.consulta` y se queda con las series españolas cuyo nombre es uno de `gcdBuscar.nombres`, o
 *      termina en «Colección. Nombre» (o «Colección: Nombre» si el nombre lleva dos puntos), y que no salieron antes que
 *      el propio cómic. Salen solas en la ficha, en «Ediciones anteriores», con su enlace al GCD.
 *
 * Uso:  node scripts/sincronizar_comics.mjs                 → hasta 40 peticiones (la tarea semanal)
 *       node scripts/sincronizar_comics.mjs --peticiones 200 --esperar   → en local: si el GCD corta, espera y sigue
 *       node scripts/sincronizar_comics.mjs --todo          → vuelve a revisar todos los cómics y series
 * Si el GCD corta y no se pide esperar, guarda lo que lleva y termina sin error: la siguiente ejecución sigue por ahí.
 * Las portadas del GCD NO se usan: no tienen licencia libre.
 */
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SALIDA = path.join(RAIZ, 'datos', 'comics.json');
const PAUSA = 4000;
const REFRESCO_DIAS = 30;
const arg = (k) => process.argv.indexOf(k);
const TOPE = arg('--peticiones') > 0 ? Number(process.argv[arg('--peticiones') + 1]) : 40;
const ESPERAR = arg('--esperar') > 0;
const TODO = arg('--todo') > 0;
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const hoy = new Date().toISOString().slice(0, 10);
const diasDesde = (f) => (f ? (Date.now() - new Date(f).getTime()) / 864e5 : Infinity);

/* ---------------------------------------------------------------- Fichas */
const fichas = [];
const base = path.join(RAIZ, 'contenido', 'comics');
for (const u of readdirSync(base)) {
  for (const f of readdirSync(path.join(base, u)).filter((n) => /\.ya?ml$/.test(n))) {
    fichas.push({ id: f.replace(/\.ya?ml$/, ''), ...parse(readFileSync(path.join(base, u, f), 'utf8')) });
  }
}
const citadas = new Set();
for (const c of fichas) {
  if (c.gcd) citadas.add(String(c.gcd));
  for (const e of c.ediciones ?? []) if (e.gcd) citadas.add(String(e.gcd));
}

const previo = existsSync(SALIDA) ? JSON.parse(readFileSync(SALIDA, 'utf8')) : {};
const series = previo.series ?? {};
const editoriales = previo.editoriales ?? {};
const detectadas = previo.detectadas ?? {};
const revisado = previo.revisado ?? {};

/* ---------------------------------------------------------------- GCD */
class Cortado extends Error {}
let peticiones = 0;
async function pedir(url) {
  for (;;) {
    if (peticiones >= TOPE) throw new Cortado(`tope de ${TOPE} peticiones`);
    peticiones++;
    await esperar(PAUSA);
    const r = await fetch(url, { headers: { 'User-Agent': 'Heroteca/1.0 (https://heroteca.vercel.app)', Accept: 'application/json' } });
    if (r.status === 404) return null;
    if (r.ok) return r.json();
    if (r.status === 429) {
      const ra = Number(r.headers.get('retry-after') ?? 1800);
      if (!ESPERAR) throw new Cortado(`429, reintentar en ${ra} s`);
      console.log(`  … el GCD pide esperar ${Math.round(ra / 60)} min`);
      await esperar((ra + 30) * 1000);
      peticiones--;
      continue;
    }
    throw new Error(`${r.status} ${url}`);
  }
}
async function editorial(url) {
  if (!url) return '';
  if (editoriales[url] === undefined) editoriales[url] = (await pedir(url))?.name ?? '';
  return editoriales[url];
}
const idDe = (url) => url.match(/series\/(\d+)/)[1];
async function guardarSerie(s) {
  const numeros = new Set((s.issue_descriptors ?? []).map((x) => x.replace(/\s*\[.*\]$/, '')));
  series[idDe(s.api_url)] = {
    nombre: s.name,
    pais: s.country,
    idioma: s.language,
    editorial: await editorial(s.publisher),
    desde: s.year_began ?? null,
    hasta: s.year_ended ?? null,
    numeros: numeros.size,
    formato: s.publishing_format || null,
    fecha: hoy,
  };
}

/* ---------------------------------------------------------------- Coincidencias */
const normal = (t) =>
  t
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s*\/\s*/g, '/')
    .replace(/[«»"“”]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
function coincide(nombreSerie, nombres) {
  const n = normal(nombreSerie);
  return nombres.some((x) => {
    const t = normal(x);
    return n === t || n.endsWith(`. ${t}`) || (t.includes(':') && n.endsWith(`: ${t}`));
  });
}

/** Guarda lo que haya; también a mitad, para que una ejecución larga no pierda nada si se corta. */
function guardar() {
  writeFileSync(SALIDA, JSON.stringify({ fecha: hoy, fuente: 'Grand Comics Database (comics.org), CC BY-SA 4.0', series, editoriales, detectadas, revisado }, null, 1) + '\n');
}

/* ---------------------------------------------------------------- Trabajo */
// Si se han afinado los nombres de una ficha, fuera las ediciones detectadas que ya no encajan (o de cómics que ya no están)
for (const [id, lista] of Object.entries(detectadas)) {
  const c = fichas.find((x) => x.id === id);
  const propias = new Set((c?.ediciones ?? []).map((e) => String(e.gcd)));
  const vale = (s) => c?.gcdBuscar && series[s] && !propias.has(s) && coincide(series[s].nombre, c.gcdBuscar.nombres) && (series[s].desde ?? 9999) >= c.anio;
  const quedan = lista.filter(vale);
  if (quedan.length !== lista.length) console.log(`  − ${id}: ${lista.length - quedan.length} edición(es) que ya no encajan`);
  if (quedan.length) detectadas[id] = quedan;
  else delete detectadas[id];
}
let nuevas = 0;
let revisados = 0;
try {
  // 1. Series citadas: las que faltan y las abiertas que llevan un mes sin refrescar
  const pendientes = [...citadas].filter((id) => TODO || !series[id] || (series[id].hasta == null && diasDesde(series[id].fecha) > REFRESCO_DIAS));
  for (const id of pendientes) {
    const s = await pedir(`https://www.comics.org/api/series/${id}/?format=json`);
    if (s) await guardarSerie(s);
    else console.warn(`  ✗ la serie ${id} no existe en el GCD`);
  }
  guardar();
  // 2. Detección, por turnos
  const turno = fichas.filter((c) => c.gcdBuscar).sort((a, b) => (TODO ? 0 : (revisado[a.id] ?? '').localeCompare(revisado[b.id] ?? '')));
  for (const c of turno) {
    if (!TODO && diasDesde(revisado[c.id]) < 6) continue;
    const propias = new Set((c.ediciones ?? []).map((e) => String(e.gcd)).filter(Boolean));
    // Se vuelve a calcular entera en cada revisión (solo se guarda si la revisión del cómic termina)
    const antes = new Set(detectadas[c.id] ?? []);
    const halladas = new Set();
    for (const q of c.gcdBuscar.consulta) {
      let url = `https://www.comics.org/api/series/name/${encodeURIComponent(q)}/?format=json`;
      while (url) {
        const d = await pedir(url);
        if (!d) break;
        for (const s of d.results) {
          const id = idDe(s.api_url);
          if (s.country !== 'es' || propias.has(id) || halladas.has(id)) continue;
          if ((s.year_began ?? 9999) < c.anio || !coincide(s.name, c.gcdBuscar.nombres)) continue;
          await guardarSerie(s);
          halladas.add(id);
          if (!antes.has(id)) {
            nuevas++;
            console.log(`  + ${c.id}: ${s.name} (${series[id].editorial}, ${s.year_began})`);
          }
        }
        url = d.next;
      }
    }
    detectadas[c.id] = [...halladas].sort((a, b) => (series[b]?.desde ?? 0) - (series[a]?.desde ?? 0));
    if (!detectadas[c.id].length) delete detectadas[c.id];
    revisado[c.id] = hoy;
    revisados++;
    guardar();
  }
} catch (e) {
  if (!(e instanceof Cortado)) throw e;
  console.warn(`Parada: ${e.message}. Se guarda lo hecho; la siguiente ejecución sigue por aquí.`);
}

guardar();
const sinRevisar = fichas.filter((c) => c.gcdBuscar && !revisado[c.id]).length;
console.log(`${peticiones} peticiones · ${revisados} cómics revisados · ${nuevas} ediciones nuevas · ${sinRevisar} cómics sin revisar aún`);
