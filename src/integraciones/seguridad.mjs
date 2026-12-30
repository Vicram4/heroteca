// @ts-check
/**
 * Política de seguridad de contenido (CSP) de cada página, al terminar de compilar.
 *
 * Le dice al navegador qué puede cargar y ejecutar la página. Aunque alguien consiguiera colar código en un texto,
 * no se ejecutaría: solo funcionan los scripts propios (/_astro/…), el contador de visitas de Cloudflare y los scripts
 * en línea cuya huella (SHA-256) está en la política. La huella se calcula aquí, página a página, sobre el HTML final.
 *
 * Lo que no se puede poner en una etiqueta <meta> (quién puede incrustar la web, HSTS, permisos…) está en vercel.json.
 *
 * Si se añade un servicio externo (otro reproductor, otro servidor de imágenes…) hay que ponerlo en ORIGENES; si no,
 * el navegador lo bloquea. La compilación avisa con un error si una página usa algo que la política no permite.
 */
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ORIGENES = {
  /** Carteles y fotos (TMDB), videojuegos (IGDB) y miniaturas de YouTube */
  imagenes: ['https://image.tmdb.org', 'https://images.igdb.com', 'https://i.ytimg.com'],
  /** Contador de visitas sin cookies (Cloudflare Web Analytics) */
  scripts: ['https://static.cloudflareinsights.com'],
  conexiones: ['https://cloudflareinsights.com'],
  /** Tráileres y bandas sonoras, que solo se cargan al pulsar */
  marcos: ['https://www.youtube-nocookie.com', 'https://embed.music.apple.com', 'https://open.spotify.com'],
};

/** Esquemas permitidos en los enlaces: nada de javascript:, data:, vbscript:… */
const ESQUEMAS = new Set(['https', 'http', 'mailto', 'webcal']);

const ATRIBUTOS = `(?:[^>"']|"[^"]*"|'[^']*')*`;
const RE_SCRIPT = new RegExp(`<script\\b(${ATRIBUTOS})>([\\s\\S]*?)</script>`, 'gi');
const RE_ETIQUETA = new RegExp(`<([a-z][a-z0-9-]*)\\b(${ATRIBUTOS})>`, 'gi');
const RE_ATRIBUTO = /([^\s"'=<>/]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;

/** @param {string} texto */
const huella = (texto) => `'sha256-${createHash('sha256').update(texto, 'utf8').digest('base64')}'`;
/** @param {string} s */
const sinEntidades = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
/** @param {string} atributos */
const leerAtributos = (atributos) => new Map([...atributos.matchAll(RE_ATRIBUTO)].map((m) => [m[1].toLowerCase(), sinEntidades(m[2] ?? m[3] ?? '')]));

/** La política de una página, a partir de su HTML. @param {string} html */
export function politica(html) {
  const huellas = new Set();
  for (const [, atributos, codigo] of html.matchAll(RE_SCRIPT)) {
    const a = leerAtributos(atributos);
    const tipo = a.get('type') ?? '';
    // Los bloques de datos (JSON) no se ejecutan y los que llevan src ya los cubre 'self'
    if (a.has('src') || !codigo || (tipo && tipo !== 'module' && !/javascript/.test(tipo))) continue;
    huellas.add(huella(codigo));
  }
  return [
    `default-src 'self'`,
    `script-src 'self' ${[...huellas, ...ORIGENES.scripts].join(' ')}`,
    // Los colores de cada universo van en atributos style, que no admiten huella: 'unsafe-inline' solo para estilos
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' data: blob: ${ORIGENES.imagenes.join(' ')}`,
    `font-src 'self' data:`,
    `connect-src 'self' ${ORIGENES.conexiones.join(' ')}`,
    `frame-src 'self' ${ORIGENES.marcos.join(' ')}`,
    `manifest-src 'self'`,
    `object-src 'none'`,
    `worker-src 'none'`,
    `base-uri 'none'`,
    `form-action 'self'`,
  ].join('; ');
}

/**
 * Lo que la política bloquearía o lo que no debería estar en una página: enlaces con esquemas peligrosos, manejadores
 * en línea (onclick="…") y orígenes sin declarar. @param {string} html
 */
export function problemas(html) {
  const lista = [];
  // Fuera de los scripts: dentro hay código, no etiquetas
  const sinScripts = html.replace(RE_SCRIPT, (_, a) => `<script ${a}></script>`);
  for (const [, etiqueta, atributos] of sinScripts.matchAll(RE_ETIQUETA)) {
    const nombre = etiqueta.toLowerCase();
    for (const [clave, valor] of leerAtributos(atributos)) {
      if (/^on[a-z]+$/.test(clave)) lista.push(`<${nombre}> con ${clave}="…" (usar addEventListener)`);
      if (!['href', 'src', 'action', 'formaction', 'poster', 'data'].includes(clave)) continue;
      // Los navegadores ignoran espacios y caracteres de control al leer el esquema
      const limpio = valor.replace(/[\u0000-\u0020]/g, '');
      const esquema = limpio.match(/^([a-z][a-z0-9+.-]*):/i)?.[1].toLowerCase();
      if (!esquema) continue;
      const deImagen = nombre === 'img' && esquema === 'data';
      if (!ESQUEMAS.has(esquema) && !deImagen) lista.push(`<${nombre}> con ${clave}="${limpio.slice(0, 60)}"`);
      const permitidos = clave !== 'src' ? undefined : { img: ORIGENES.imagenes, script: ORIGENES.scripts, iframe: ORIGENES.marcos }[nombre];
      if (permitidos && !deImagen && URL.canParse(limpio) && !permitidos.includes(new URL(limpio).origin)) lista.push(`<${nombre}> de ${new URL(limpio).origin}, que no está en ORIGENES`);
    }
  }
  return lista;
}

/** @returns {import('astro').AstroIntegration} */
export function seguridad() {
  return {
    name: 'heroteca-seguridad',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const raiz = fileURLToPath(dir);
        const paginas = (await readdir(raiz, { recursive: true })).filter((n) => n.endsWith('.html')).map((n) => path.join(raiz, n));
        /** @type {Map<string, string>} */
        const fallos = new Map();
        const una = async (/** @type {string} */ archivo) => {
          const html = await readFile(archivo, 'utf8');
          for (const p of problemas(html)) if (!fallos.has(p)) fallos.set(p, path.relative(raiz, archivo));
          // Las redirecciones de Astro no tienen scripts ni <meta charset>: van sin política
          const etiqueta = `<meta http-equiv="content-security-policy" content="${politica(html)}">`;
          const nuevo = html.replace(/<meta charset="utf-8"\s*\/?>/i, (m) => m + etiqueta);
          if (nuevo !== html) await writeFile(archivo, nuevo);
        };
        for (let i = 0; i < paginas.length; i += 64) await Promise.all(paginas.slice(i, i + 64).map(una));
        if (fallos.size) throw new Error(`Seguridad: la web no se publica por esto:\n${[...fallos].map(([p, a]) => `  - ${p} (${a})`).join('\n')}`);
        logger.info(`política de seguridad en ${paginas.length} páginas`);
      },
    },
  };
}
