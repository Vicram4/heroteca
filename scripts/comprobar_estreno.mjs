/**
 * Lista de comprobación del día de un gran estreno: dice qué falta para dar por terminado su «kit».
 *   node scripts/comprobar_estreno.mjs          → Vengadores: Doomsday (id 1003596)
 *   node scripts/comprobar_estreno.mjs 1003598  → otro especial de src/config/especiales.ts
 *
 * Lee la configuración (src/config/especiales.ts y estrenos.ts; Node ejecuta TypeScript sin compilar), la ficha,
 * el borrador y los datos de TMDB y de Próximamente. Marca ✓ lo hecho, ! lo que conviene revisar y ✗ lo que falta;
 * termina con error si falta algo. Los pasos completos están en docs/MANUAL.md («Día del estreno…»).
 */
import { existsSync, readFileSync } from 'node:fs';
import { ESPECIALES } from '../src/config/especiales.ts';
import { EXTRAS_ESTRENOS } from '../src/config/estrenos.ts';

const raiz = new URL('../', import.meta.url);
const leer = (ruta) => readFileSync(new URL(ruta, raiz), 'utf8');
const existe = (ruta) => existsSync(new URL(ruta, raiz));

const id = Number(process.argv[2] ?? 1003596);
const x = ESPECIALES[id];
if (!x) {
  console.error(`No hay especial para el id ${id} en src/config/especiales.ts`);
  process.exit(1);
}

const hoy = new Date().toISOString().slice(0, 10);
const dias = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);
const filas = [];
const ok = (texto) => filas.push(['✓', texto]);
const aviso = (texto) => filas.push(['!', texto]);
const falta = (texto) => filas.push(['✗', texto]);

// Estreno: ¿ya ha llegado a los cines en España?
const prox = JSON.parse(leer('datos/proximamente.json'));
const e = [...prox.estrenos, ...(prox.archivo ?? [])].find((o) => o.tmdb?.id === id);
const fechaES = EXTRAS_ESTRENOS[id]?.cines?.ES ?? e?.cines?.ES ?? e?.fecha;
const estrenada = fechaES && fechaES <= hoy;
console.log(`${x.titulo.es} · estreno en España: ${fechaES ?? '¿?'} · hoy: ${hoy}${estrenada ? ' (ya estrenada)' : ` (faltan ${dias(hoy, fechaES)} días)`}\n`);

// 1. Correcciones a mano frente a TMDB
for (const [pais, fecha] of Object.entries(EXTRAS_ESTRENOS[id]?.cines ?? {})) {
  if (e?.cines?.[pais] === fecha) aviso(`TMDB ya tiene la fecha de ${pais} (${fecha}): la corrección de config/estrenos.ts se puede borrar`);
  else ok(`Fecha de ${pais} corregida a mano: ${fecha} (TMDB: ${e?.cines?.[pais] ?? 'sin fecha'})`);
}
if (EXTRAS_ESTRENOS[id]?.duracion && !EXTRAS_ESTRENOS[id].duracion.oficial)
  (estrenada ? aviso : ok)(`Duración aproximada (${EXTRAS_ESTRENOS[id].duracion.minutos} min)${estrenada ? ': ya hay duración real, ponla con oficial: true o bórrala si TMDB la tiene' : ''}`);

// 2. Especial: revisión y lo que ya no es «sin confirmar»
const antiguedad = dias(x.revisado, hoy);
(antiguedad > 7 ? aviso : ok)(`Especial revisado el ${x.revisado} (hace ${antiguedad} días)`);
if (estrenada && x.sinConfirmar.some((s) => /poscr[eé]ditos/i.test(s.es))) aviso('«Lo que no está confirmado» todavía habla de las escenas poscréditos: actualízalo');

// 3. Final explicado
const f = x.final;
if (!f) falta('No hay apartado `final` en el especial');
else {
  const bilingue = (lista) => lista.every((b) => b.es?.trim() && b.en?.trim());
  const partes = [
    ['escenas poscréditos', f.poscreditos.map((p) => p.texto)],
    ['cómo acaba', f.final],
    ['qué significa', f.significado],
  ];
  for (const [nombre, lista] of partes) {
    if (!lista.length) (estrenada ? falta : aviso)(`Final explicado: falta «${nombre}»`);
    else if (!bilingue(lista)) falta(`Final explicado: «${nombre}» tiene textos sin traducir o vacíos`);
    else ok(`Final explicado: «${nombre}» (${lista.length})`);
  }
  if (!f.cameos.length) aviso('Final explicado: sin cameos (si no los hay, está bien)');
  else if (!bilingue(f.cameos.flatMap((c) => [c.quien, c.texto]))) falta('Final explicado: cameos sin traducir');
  else ok(`Final explicado: ${f.cameos.length} cameos`);
  (f.fuentes.length >= 2 ? ok : estrenada ? falta : aviso)(`Final explicado: ${f.fuentes.length} fuentes (mínimo 2 críticas fiables)`);
  (f.publicado ? ok : estrenada ? falta : aviso)(`Final explicado ${f.publicado ? 'publicado' : 'sin publicar (publicado: false)'}`);
}

// 4. Escenas en «Preguntas rápidas» de Próximamente
if (EXTRAS_ESTRENOS[id]?.postCreditos) ok(`Poscréditos en config/estrenos.ts (${EXTRAS_ESTRENOS[id].postCreditos.escenas})`);
else if (f?.publicado) ok('Poscréditos de Próximamente: salen del final explicado');
else (estrenada ? falta : aviso)('Poscréditos: ni en config/estrenos.ts ni en el final publicado');

// 5. Ficha
const borrador = `docs/borradores/${x.ruta.es}/index.md`;
const ficha = `contenido/titulos/${x.universo}/${x.ruta.es}/index.md`;
if (!existe(ficha)) (estrenada ? falta : aviso)(`Ficha sin publicar: mover ${borrador} a ${ficha}`);
else {
  const texto = leer(ficha);
  if (/BORRADOR/.test(texto)) falta('La ficha conserva las líneas de aviso de borrador');
  if (/epoca:\s*'?sin fecha/.test(texto)) falta('La ficha tiene epoca «sin fecha»: búscala');
  (/^\s+postCreditos:/m.test(texto) ? ok : falta)('Ficha: conexiones.postCreditos');
  if (existe(borrador)) aviso(`El borrador sigue en ${borrador}: bórralo`);
  const tmdbEs = JSON.parse(leer(`datos/tmdb/${x.universo}.json`))[x.ruta.es];
  const tmdbEn = JSON.parse(leer(`datos/tmdb/${x.universo}.en.json`))[x.ruta.es];
  (tmdbEs ? ok : falta)(`Datos de TMDB en español${tmdbEs ? ` (${tmdbEs.reparto?.length ?? 0} en el reparto)` : ': sincronizar_tmdb.py marvel'}`);
  (tmdbEn ? ok : falta)(`Datos de TMDB en inglés${tmdbEn ? '' : ': sincronizar_tmdb.py marvel --ingles'}`);
  (e?.ficha ? ok : aviso)(`Próximamente ${e?.ficha ? 'ya redirige a la ficha' : 'todavía no redirige (lo hace la sincronización semanal o sincronizar_proximamente.py)'}`);
}

for (const [marca, texto] of filas) console.log(`${marca} ${texto}`);
const faltan = filas.filter(([m]) => m === '✗').length;
const avisos = filas.filter(([m]) => m === '!').length;
console.log(`\n${faltan === 0 ? 'Nada pendiente.' : faltan === 1 ? 'Falta 1 cosa.' : `Faltan ${faltan} cosas.`} ${avisos === 1 ? '1 aviso' : `${avisos} avisos`}.`);
process.exit(faltan ? 1 : 0);
