/**
 * Cómics: trae del Grand Comics Database (comics.org, datos con licencia CC BY-SA 4.0) los datos de cada serie
 * que citan las fichas de contenido/comics/ (la serie original en `gcd` y cada edición española en `ediciones[].gcd`)
 * y los guarda en datos/comics.json. La web no llama a ninguna API: solo lee ese archivo al compilar.
 *
 * Uso:  node scripts/sincronizar_comics.mjs           → solo las series que aún no están en datos/comics.json
 *       node scripts/sincronizar_comics.mjs --todo    → todas otra vez
 *
 * La API del GCD no pide clave, pero limita mucho las peticiones (responde 429 con Retry-After de media hora):
 * el script va despacio y, si le cortan, guarda lo que lleva y termina sin error. Basta con volver a lanzarlo más tarde.
 * Las portadas del GCD NO se usan: no tienen licencia libre.
 */
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SALIDA = path.join(RAIZ, 'datos', 'comics.json');
const PAUSA = 4000;
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const todo = process.argv.includes('--todo');

const ids = new Set();
const base = path.join(RAIZ, 'contenido', 'comics');
for (const u of readdirSync(base)) {
  for (const f of readdirSync(path.join(base, u)).filter((n) => /\.ya?ml$/.test(n))) {
    const d = parse(readFileSync(path.join(base, u, f), 'utf8'));
    if (d.gcd) ids.add(d.gcd);
    for (const e of d.ediciones ?? []) if (e.gcd) ids.add(e.gcd);
  }
}

const previo = existsSync(SALIDA) ? JSON.parse(readFileSync(SALIDA, 'utf8')) : { series: {}, editoriales: {} };
const series = previo.series ?? {};
const editoriales = previo.editoriales ?? {};
const pendientes = [...ids].filter((id) => todo || !series[id]);
console.log(`${ids.size} series citadas, ${pendientes.length} por traer`);

class Cortado extends Error {}
async function pedir(url) {
  await esperar(PAUSA);
  const r = await fetch(url, { headers: { 'User-Agent': 'Heroteca/1.0 (https://heroteca.vercel.app)', Accept: 'application/json' } });
  if (r.status === 429) throw new Cortado(`429, reintentar en ${r.headers.get('retry-after') ?? '?'} s`);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}

let hechas = 0;
try {
  for (const id of pendientes) {
    const s = await pedir(`https://www.comics.org/api/series/${id}/?format=json`);
    if (!s) {
      console.warn(`  ✗ ${id}: no existe en el GCD`);
      continue;
    }
    const pub = s.publisher;
    if (pub && !editoriales[pub]) editoriales[pub] = (await pedir(pub))?.name ?? '';
    // Números distintos (sin contar las portadas alternativas)
    const numeros = new Set((s.issue_descriptors ?? []).map((x) => x.replace(/\s*\[.*\]$/, '')));
    series[id] = {
      nombre: s.name,
      pais: s.country,
      idioma: s.language,
      editorial: editoriales[pub] ?? '',
      desde: s.year_began ?? null,
      hasta: s.year_ended ?? null,
      numeros: numeros.size,
      formato: s.publishing_format || null,
    };
    hechas++;
    console.log(`  ✓ ${id} ${s.name} (${series[id].editorial}, ${s.year_began})`);
  }
} catch (e) {
  if (!(e instanceof Cortado)) throw e;
  console.warn(`El GCD ha cortado (${e.message}). Se guarda lo traído; vuelve a lanzarlo más tarde.`);
}

const hoy = new Date().toISOString().slice(0, 10);
writeFileSync(SALIDA, JSON.stringify({ fecha: hechas || !previo.fecha ? hoy : previo.fecha, fuente: 'Grand Comics Database (comics.org), CC BY-SA 4.0', series, editoriales }, null, 1) + '\n');
console.log(`${hechas} series nuevas; ${Object.keys(series).length} en total`);
const faltan = [...ids].filter((id) => !series[id]);
if (faltan.length) console.log(`Faltan ${faltan.length}: ${faltan.join(', ')}`);
