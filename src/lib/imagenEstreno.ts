/**
 * Imagen para compartir (Open Graph, 1200 × 630) de cada página de estreno: cartel de TMDB, título, fecha de estreno
 * en el país del idioma y, si tiene especial (config/especiales.ts), lo que trae la página. Se genera al compilar con
 * satori (diseño → SVG, con las fuentes Barlow del proyecto) y @resvg/resvg-js (SVG → PNG); no hay fuentes del sistema,
 * así que se ve igual en local y en Vercel. Si no se puede descargar el cartel, la imagen sale sin él.
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import type { Idioma } from '../i18n';
import { LOCALE } from '../i18n';
import { estadoEstreno, fechaDe, textosEstreno, type Estreno } from './proximamente';
import { paisDe } from './dondever';
import { especialDe } from '../config/especiales';

const require = createRequire(import.meta.url);
const fuente = (archivo: string) => readFileSync(require.resolve(`@fontsource/${archivo}`));
let fuentes: { name: string; data: Buffer; weight: 400 | 700 | 800; style: 'normal' }[] | undefined;
const cargarFuentes = () =>
  (fuentes ??= [
    { name: 'Barlow', data: fuente('barlow/files/barlow-latin-500-normal.woff'), weight: 400, style: 'normal' },
    { name: 'Barlow Condensed', data: fuente('barlow-condensed/files/barlow-condensed-latin-700-normal.woff'), weight: 700, style: 'normal' },
    { name: 'Barlow Condensed', data: fuente('barlow-condensed/files/barlow-condensed-latin-800-normal.woff'), weight: 800, style: 'normal' },
  ]);

const carteles = new Map<string, Promise<string | undefined>>();
/** Cartel de TMDB como data URL (una descarga por cartel y compilación). */
function cartel(ruta?: string | null) {
  if (!ruta) return Promise.resolve(undefined);
  if (!carteles.has(ruta))
    carteles.set(
      ruta,
      fetch(`https://image.tmdb.org/t/p/w342${ruta}`, { signal: AbortSignal.timeout(10000) })
        .then(async (r) => (r.ok ? `data:image/jpeg;base64,${Buffer.from(await r.arrayBuffer()).toString('base64')}` : undefined))
        .catch(() => undefined),
    );
  return carteles.get(ruta)!;
}

const TEXTOS = {
  es: { estreno: 'Estreno en cines', estreno2: 'Estreno', ya: 'Ya en cines', sinFecha: 'Fecha por confirmar', especial: 'Todo lo que sabemos · Fechas por país · Reparto · Tráileres' },
  en: { estreno: 'In cinemas', estreno2: 'Premieres', ya: 'Now in cinemas', sinFecha: 'Date to be confirmed', especial: 'Everything we know · Release dates · Cast · Trailers' },
};

/** Tipo mínimo de nodo de satori (sin JSX). */
type Nodo = { type: string; props: Record<string, unknown> };
const caja = (style: Record<string, unknown>, children?: unknown): Nodo => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

export async function imagenEstreno(e: Estreno, idioma: Idioma, acento = '#E62429'): Promise<Buffer> {
  const x = textosEstreno(e, idioma);
  const t = TEXTOS[idioma];
  const pais = paisDe(idioma);
  const estado = estadoEstreno(e, pais);
  const dia = fechaDe(e, pais);
  const fecha = new Date(`${dia}T00:00:00Z`).toLocaleDateString(LOCALE[idioma], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const linea = estado === 'sinFecha' ? t.sinFecha : estado === 'estrenado' ? t.ya : `${e.tipo === 'pelicula' ? t.estreno : t.estreno2}: ${fecha}`;
  const poster = await cartel(x.poster);
  const largo = x.titulo.length;

  const arbol = caja(
    { width: 1200, height: 630, background: '#0D0E12', color: '#F3F4F7', fontFamily: 'Barlow', padding: 56, gap: 52, alignItems: 'center', borderBottom: `14px solid ${acento}` },
    [
      poster
        ? { type: 'img', props: { src: poster, width: 342, height: 513, style: { borderRadius: 18, boxShadow: '0 20px 60px rgba(0,0,0,.6)' } } }
        : null,
      caja({ flexDirection: 'column', flex: 1, gap: 18 }, [
        caja({ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: 30, letterSpacing: 3, color: acento }, 'HEROTECA'),
        caja({ fontFamily: 'Barlow Condensed', fontWeight: 800, fontSize: largo > 34 ? 64 : largo > 22 ? 78 : 96, lineHeight: 1.02 }, x.titulo),
        caja({ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: 44, color: '#FFB000' }, linea),
        especialDe(e.tmdb?.id) ? caja({ fontSize: 28, color: '#B9BCC6' }, t.especial) : null,
        caja({ fontSize: 24, color: '#8A8E99', marginTop: 10 }, 'heroteca.vercel.app'),
      ].filter(Boolean)),
    ].filter(Boolean),
  );
  const svg = await satori(arbol as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts: cargarFuentes() });
  return new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng();
}
