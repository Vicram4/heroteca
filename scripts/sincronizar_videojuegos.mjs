/**
 * Videojuegos: trae de IGDB (portada, capturas, tráiler, plataformas, estudio, nota…) y de IsThereAnyDeal
 * (precios en tiendas de PC, en España y EE. UU.) los datos de cada ficha de contenido/videojuegos/ y los guarda
 * en datos/videojuegos.json. La web no llama a ninguna API: solo lee ese archivo al compilar.
 *
 * Uso:  node scripts/sincronizar_videojuegos.mjs
 * Necesita en .env (o como secretos de GitHub): TWITCH_CLIENT_ID, TWITCH_CLIENT_SECRET (IGDB) e ITAD_API_KEY.
 * Sin ITAD_API_KEY se actualiza todo menos los precios (se conservan los anteriores).
 */
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SALIDA = path.join(RAIZ, 'datos', 'videojuegos.json');

// Claves: variables de entorno o .env
const env = { ...process.env };
if (existsSync(path.join(RAIZ, '.env'))) {
  for (const linea of readFileSync(path.join(RAIZ, '.env'), 'utf8').split(/\r?\n/)) {
    const i = linea.indexOf('=');
    if (i > 0 && !linea.trimStart().startsWith('#')) env[linea.slice(0, i).trim()] ??= linea.slice(i + 1).trim().replace(/^["']|["']$/g, '');
  }
}
for (const k of ['TWITCH_CLIENT_ID', 'TWITCH_CLIENT_SECRET']) if (!env[k]) throw new Error(`Falta ${k} en .env`);

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------------------------------------------------------------- Fichas */
const fichas = [];
const base = path.join(RAIZ, 'contenido', 'videojuegos');
for (const u of readdirSync(base)) {
  for (const f of readdirSync(path.join(base, u)).filter((n) => /\.ya?ml$/.test(n))) {
    fichas.push({ id: f.replace(/\.ya?ml$/, ''), ...parse(readFileSync(path.join(base, u, f), 'utf8')) });
  }
}
console.log(`${fichas.length} fichas`);

/* ---------------------------------------------------------------- IGDB */
const token = (
  await (
    await fetch(`https://id.twitch.tv/oauth2/token?client_id=${env.TWITCH_CLIENT_ID}&client_secret=${env.TWITCH_CLIENT_SECRET}&grant_type=client_credentials`, {
      method: 'POST',
    })
  ).json()
).access_token;
if (!token) throw new Error('Twitch no ha dado token: revisa TWITCH_CLIENT_ID y TWITCH_CLIENT_SECRET');

async function igdb(endpoint, cuerpo) {
  for (let intento = 0; intento < 4; intento++) {
    const r = await fetch(`https://api.igdb.com/v4/${endpoint}`, {
      method: 'POST',
      headers: { 'Client-ID': env.TWITCH_CLIENT_ID, Authorization: `Bearer ${token}` },
      body: cuerpo,
    });
    if (r.status === 429) { await esperar(1000 * (intento + 1)); continue; }
    if (!r.ok) throw new Error(`IGDB ${r.status}: ${await r.text()}`);
    return r.json();
  }
  throw new Error('IGDB: demasiadas peticiones');
}

const CAMPOS = [
  'name', 'first_release_date', 'cover.image_id', 'screenshots.image_id', 'artworks.image_id', 'videos.video_id', 'videos.name',
  'platforms.name', 'platforms.abbreviation', 'involved_companies.company.name', 'involved_companies.developer',
  'involved_companies.publisher', 'total_rating', 'total_rating_count', 'aggregated_rating', 'aggregated_rating_count',
  'genres.name', 'game_modes.name', 'external_games.uid', 'external_games.external_game_source', 'websites.url', 'websites.type', 'url',
].join(',');

const porIgdb = new Map();
const idsIgdb = [...new Set(fichas.map((f) => f.igdb))];
for (let i = 0; i < idsIgdb.length; i += 100) {
  const lote = idsIgdb.slice(i, i + 100);
  for (const g of await igdb('games', `fields ${CAMPOS}; where id = (${lote.join(',')}); limit 100;`)) porIgdb.set(g.id, g);
  await esperar(300);
}

/** El tráiler: el primer vídeo que se llame «trailer» (mejor el de lanzamiento); si no, el primero. */
function elegirTrailer(videos = []) {
  const nombre = (v) => (v.name ?? '').toLowerCase();
  return (
    videos.find((v) => /launch|lanzamiento/.test(nombre(v)) && /trailer/.test(nombre(v))) ??
    videos.find((v) => /announce|reveal/.test(nombre(v)) && /trailer/.test(nombre(v))) ??
    videos.find((v) => /trailer/.test(nombre(v))) ??
    videos[0]
  )?.video_id;
}

const STEAM = 1; // external_game_source de IGDB
const anterior = existsSync(SALIDA) ? JSON.parse(readFileSync(SALIDA, 'utf8')) : { juegos: {} };
const juegos = {};
for (const f of fichas) {
  const g = porIgdb.get(f.igdb);
  if (!g) { console.warn(`  ${f.id}: IGDB no tiene el id ${f.igdb}`); continue; }
  const empresas = g.involved_companies ?? [];
  const steam = f.steam ?? (Number(g.external_games?.find((e) => e.external_game_source === STEAM)?.uid) || undefined);
  juegos[f.id] = {
    igdb: g.id,
    nombre: g.name,
    url: g.url,
    fecha: g.first_release_date ? new Date(g.first_release_date * 1000).toISOString().slice(0, 10) : null,
    portada: g.cover?.image_id ?? null,
    capturas: (g.screenshots ?? []).slice(0, 8).map((s) => s.image_id),
    fondo: g.artworks?.[0]?.image_id ?? g.screenshots?.[0]?.image_id ?? null,
    trailer: elegirTrailer(g.videos) ?? null,
    plataformas: (g.platforms ?? []).map((p) => ({ id: p.id, nombre: p.abbreviation ?? p.name })),
    desarrollo: [...new Set(empresas.filter((e) => e.developer).map((e) => e.company?.name).filter(Boolean))],
    edicion: [...new Set(empresas.filter((e) => e.publisher).map((e) => e.company?.name).filter(Boolean))],
    nota: g.total_rating ? Math.round(g.total_rating) : null,
    votos: g.total_rating_count ?? 0,
    notaCritica: g.aggregated_rating ? Math.round(g.aggregated_rating) : null,
    generos: (g.genres ?? []).map((x) => x.name),
    modos: (g.game_modes ?? []).map((x) => x.name),
    steam: steam ?? null,
    precios: anterior.juegos?.[f.id]?.precios ?? null,
  };
}

/* ---------------------------------------------------------------- IsThereAnyDeal */
const ITAD = 'https://api.isthereanydeal.com';
async function itad(ruta, opciones) {
  for (let intento = 0; intento < 4; intento++) {
    const r = await fetch(`${ITAD}${ruta}${ruta.includes('?') ? '&' : '?'}key=${env.ITAD_API_KEY}`, opciones);
    if (r.status === 429) { await esperar(5000 * (intento + 1)); continue; }
    if (!r.ok) throw new Error(`ITAD ${r.status} en ${ruta.split('?')[0]}: ${(await r.text()).slice(0, 200)}`);
    return r.json();
  }
  throw new Error('ITAD: demasiadas peticiones');
}
const normal = (t) => t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g, '').replace(/^marvels?/, '');

if (env.ITAD_API_KEY) {
  const idItad = new Map(); // id de la ficha → id de ITAD
  for (const f of fichas) {
    const j = juegos[f.id];
    if (!j || f.proximamente || (!f.steam && !j.plataformas.some((p) => p.id === 6))) continue; // solo juegos de PC
    let r;
    if (j.steam) r = await itad(`/games/lookup/v1?appid=${j.steam}`);
    if (!r?.found) {
      r = await itad(`/games/lookup/v1?title=${encodeURIComponent(j.nombre)}`);
      // Por título solo vale si coincide de verdad (evita juegos con nombre parecido)
      if (r?.found && normal(r.game.title) !== normal(j.nombre)) r = undefined;
    }
    if (r?.found) idItad.set(f.id, r.game);
    await esperar(400);
  }
  const ids = [...new Set([...idItad.values()].map((g) => g.id))];
  const hoy = new Date().toISOString().slice(0, 10);
  for (const pais of ['ES', 'US']) {
    const respuesta = ids.length ? await itad(`/games/prices/v3?country=${pais}&nondeals=true`, { method: 'POST', body: JSON.stringify(ids) }) : [];
    const porId = new Map(respuesta.map((x) => [x.id, x]));
    for (const [ficha, g] of idItad) {
      const p = porId.get(g.id);
      const ofertas = (p?.deals ?? [])
        .map((d) => ({
          tienda: d.shop.name,
          precio: d.price.amount,
          normal: d.regular?.amount ?? d.price.amount,
          rebaja: d.cut ?? 0,
          moneda: d.price.currency,
          url: d.url,
        }))
        .sort((a, b) => a.precio - b.precio);
      const minimo = p?.historyLow?.all;
      juegos[ficha].precios ??= {};
      juegos[ficha].precios.itad = `https://isthereanydeal.com/game/${g.slug}/info/`;
      juegos[ficha].precios[pais] = {
        fecha: hoy,
        ofertas: ofertas.slice(0, 6),
        minimoHistorico: minimo ? { precio: minimo.amount, moneda: minimo.currency } : null,
      };
    }
    await esperar(500);
  }
  // Los que ITAD ya no encuentra (retirados de la venta) se quedan sin precios
  for (const f of fichas) if (juegos[f.id] && !idItad.has(f.id)) juegos[f.id].precios = null;
  console.log(`Precios: ${idItad.size} juegos de PC en IsThereAnyDeal`);
} else {
  console.warn('Sin ITAD_API_KEY: se conservan los precios anteriores');
}

const ordenados = Object.fromEntries(Object.entries(juegos).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(SALIDA, JSON.stringify({ fecha: new Date().toISOString().slice(0, 10), juegos: ordenados }, null, 1) + '\n');
console.log(`Guardado ${path.relative(RAIZ, SALIDA)}: ${Object.keys(juegos).length} juegos`);
