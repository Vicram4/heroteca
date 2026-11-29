/**
 * Cómics: precio de portada original en EE. UU. del primer número de cada cómic, desde Metron (metron.cloud, datos con
 * licencia CC BY-SA 4.0). Cada ficha de contenido/comics/ lleva el id del número en `metron`. Lo guarda en
 * datos/comics-metron.json; la web solo lee ese archivo al compilar.
 *
 * Uso:  node scripts/precios_comics.mjs          → solo los números que aún no están (los precios de portada no cambian)
 *       node scripts/precios_comics.mjs --todo   → todos otra vez
 * Necesita METRON_API_TOKEN en .env (o como secreto de GitHub); sin él no hace nada. La cabecera es
 * «Authorization: Bearer <token>». Metron corta si se va deprisa (429): el script va despacio y, si le cortan, espera.
 */
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SALIDA = path.join(RAIZ, 'datos', 'comics-metron.json');
const PAUSA = 4500;
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

const env = { ...process.env };
if (existsSync(path.join(RAIZ, '.env'))) {
  for (const linea of readFileSync(path.join(RAIZ, '.env'), 'utf8').split(/\r?\n/)) {
    const i = linea.indexOf('=');
    if (i > 0 && !linea.trimStart().startsWith('#')) env[linea.slice(0, i).trim()] ??= linea.slice(i + 1).trim().replace(/^["']|["']$/g, '');
  }
}
if (!env.METRON_API_TOKEN) {
  console.log('Sin METRON_API_TOKEN: no se actualizan los precios de portada');
  process.exit(0);
}

const ids = new Set();
const base = path.join(RAIZ, 'contenido', 'comics');
for (const u of readdirSync(base)) {
  for (const f of readdirSync(path.join(base, u)).filter((n) => /\.ya?ml$/.test(n))) {
    const d = parse(readFileSync(path.join(base, u, f), 'utf8'));
    if (d.metron) ids.add(String(d.metron));
  }
}
const previo = existsSync(SALIDA) ? JSON.parse(readFileSync(SALIDA, 'utf8')) : {};
const numeros = previo.numeros ?? {};
const pendientes = [...ids].filter((id) => process.argv.includes('--todo') || !numeros[id]);
console.log(`${ids.size} números citados, ${pendientes.length} por traer`);

const guardar = () =>
  writeFileSync(SALIDA, JSON.stringify({ fecha: new Date().toISOString().slice(0, 10), fuente: 'Metron (metron.cloud), CC BY-SA 4.0', numeros }, null, 1) + '\n');

for (const id of pendientes) {
  for (;;) {
    await esperar(PAUSA);
    const r = await fetch(`https://metron.cloud/api/issue/${id}/`, { headers: { Authorization: `Bearer ${env.METRON_API_TOKEN}`, 'User-Agent': 'Heroteca/1.0 (https://heroteca.vercel.app)' } });
    if (r.status === 429) {
      const ra = Number(r.headers.get('retry-after') ?? 60);
      console.log(`  … Metron pide esperar ${ra} s`);
      await esperar((ra + 5) * 1000);
      continue;
    }
    if (!r.ok) {
      console.warn(`  ✗ ${id}: ${r.status}`);
      break;
    }
    const d = await r.json();
    numeros[id] = {
      numero: d.issue ?? `${d.series?.name ?? ''} #${d.number ?? ''}`,
      precio: d.price != null && d.price !== '' ? Number(d.price) : null,
      moneda: d.price_currency || 'USD',
      fecha: d.cover_date ?? null,
      url: d.resource_url ?? `https://metron.cloud/issue/${id}/`,
    };
    console.log(`  ✓ ${numeros[id].numero}: ${numeros[id].precio ?? '—'} ${numeros[id].moneda}`);
    guardar();
    break;
  }
}
guardar();
const sinPrecio = [...ids].filter((id) => numeros[id] && numeros[id].precio == null);
console.log(`Listo. Sin precio en Metron: ${sinPrecio.length}`);
