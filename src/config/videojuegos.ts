/**
 * Videojuegos: sagas, plataformas, tiendas y el hueco para enlaces de afiliado.
 *
 * Las fichas están en contenido/videojuegos/<universo>/<id>.yaml (texto propio, personajes, saga…) y los datos
 * que cambian (portada, capturas, tráiler, plataformas, estudio, nota, precios) los trae
 * scripts/sincronizar_videojuegos.mjs desde IGDB e IsThereAnyDeal a datos/videojuegos.json.
 */

/** Sagas o familias de juegos: agrupan las fichas en la estantería y en «Más de la saga». */
export const SAGAS_JUEGO = [
  { id: 'arkham', universo: 'dc', nombre: 'Saga Arkham', nombreEn: 'Arkham series' },
  { id: 'injustice', universo: 'dc', nombre: 'Injustice', nombreEn: 'Injustice' },
  { id: 'lego-dc', universo: 'dc', nombre: 'LEGO DC', nombreEn: 'LEGO DC' },
  { id: 'telltale-batman', universo: 'dc', nombre: 'Batman de Telltale', nombreEn: 'Telltale’s Batman' },
  { id: 'batman-clasicos', universo: 'dc', nombre: 'Batman clásico', nombreEn: 'Classic Batman' },
  { id: 'superman', universo: 'dc', nombre: 'Superman', nombreEn: 'Superman' },
  { id: 'liga-justicia', universo: 'dc', nombre: 'Liga de la Justicia', nombreEn: 'Justice League' },
  { id: 'teen-titans', universo: 'dc', nombre: 'Jóvenes Titanes', nombreEn: 'Teen Titans' },
  { id: 'spider-man-insomniac', universo: 'marvel', nombre: 'Spider-Man de Insomniac', nombreEn: 'Insomniac’s Spider-Man' },
  { id: 'spider-man-clasicos', universo: 'marvel', nombre: 'Spider-Man clásico', nombreEn: 'Classic Spider-Man' },
  { id: 'ultimate-alliance', universo: 'marvel', nombre: 'Ultimate Alliance y X-Men Legends', nombreEn: 'Ultimate Alliance and X-Men Legends' },
  { id: 'marvel-vs-capcom', universo: 'marvel', nombre: 'Marvel vs. Capcom', nombreEn: 'Marvel vs. Capcom' },
  { id: 'lego-marvel', universo: 'marvel', nombre: 'LEGO Marvel', nombreEn: 'LEGO Marvel' },
  { id: 'x-men', universo: 'marvel', nombre: 'X-Men', nombreEn: 'X-Men' },
  { id: 'hulk', universo: 'marvel', nombre: 'Hulk', nombreEn: 'Hulk' },
  { id: 'iron-man', universo: 'marvel', nombre: 'Iron Man', nombreEn: 'Iron Man' },
  { id: 'fantastic-four', universo: 'marvel', nombre: 'Cuatro Fantásticos', nombreEn: 'Fantastic Four' },
  { id: 'super-hero-squad', universo: 'marvel', nombre: 'Super Hero Squad', nombreEn: 'Super Hero Squad' },
  { id: 'pinball-marvel', universo: 'marvel', nombre: 'Pinball de Marvel', nombreEn: 'Marvel pinball' },
] as const;
export type SagaJuego = (typeof SAGAS_JUEGO)[number]['id'];
export const IDS_SAGA_JUEGO = SAGAS_JUEGO.map((s) => s.id) as [SagaJuego, ...SagaJuego[]];

/** Familias de plataformas (los filtros de la estantería). */
export const FAMILIAS = [
  { id: 'playstation', nombre: 'PlayStation', nombreEn: 'PlayStation' },
  { id: 'xbox', nombre: 'Xbox', nombreEn: 'Xbox' },
  { id: 'nintendo', nombre: 'Nintendo', nombreEn: 'Nintendo' },
  { id: 'pc', nombre: 'PC', nombreEn: 'PC' },
  { id: 'movil', nombre: 'Móvil', nombreEn: 'Mobile' },
  { id: 'vr', nombre: 'Realidad virtual', nombreEn: 'Virtual reality' },
  { id: 'otras', nombre: 'Otras y recreativas', nombreEn: 'Other and arcade' },
] as const;
export type Familia = (typeof FAMILIAS)[number]['id'];

type Tienda = 'playstation' | 'xbox' | 'nintendo';
interface Plataforma {
  nombre: string;
  familia: Familia;
  /** Se vende hoy en la tienda digital de su consola (solo se pone un enlace de búsqueda, sin precio). */
  tienda?: Tienda;
  /** Generación actual: se listan antes */
  actual?: boolean;
}

/** Plataformas de IGDB por su id. Las que no estén aquí usan el nombre de IGDB y van a «Otras». */
export const PLATAFORMAS_JUEGO: Record<number, Plataforma> = {
  167: { nombre: 'PS5', familia: 'playstation', tienda: 'playstation', actual: true },
  48: { nombre: 'PS4', familia: 'playstation', tienda: 'playstation', actual: true },
  9: { nombre: 'PS3', familia: 'playstation' },
  8: { nombre: 'PS2', familia: 'playstation' },
  7: { nombre: 'PlayStation', familia: 'playstation' },
  38: { nombre: 'PSP', familia: 'playstation' },
  46: { nombre: 'PS Vita', familia: 'playstation' },
  165: { nombre: 'PlayStation VR', familia: 'vr' },
  390: { nombre: 'PlayStation VR2', familia: 'vr' },
  169: { nombre: 'Xbox Series X|S', familia: 'xbox', tienda: 'xbox', actual: true },
  49: { nombre: 'Xbox One', familia: 'xbox', tienda: 'xbox', actual: true },
  12: { nombre: 'Xbox 360', familia: 'xbox' },
  11: { nombre: 'Xbox', familia: 'xbox' },
  508: { nombre: 'Switch 2', familia: 'nintendo', tienda: 'nintendo', actual: true },
  130: { nombre: 'Switch', familia: 'nintendo', tienda: 'nintendo', actual: true },
  41: { nombre: 'Wii U', familia: 'nintendo' },
  5: { nombre: 'Wii', familia: 'nintendo' },
  21: { nombre: 'GameCube', familia: 'nintendo' },
  4: { nombre: 'Nintendo 64', familia: 'nintendo' },
  19: { nombre: 'Super Nintendo', familia: 'nintendo' },
  18: { nombre: 'NES', familia: 'nintendo' },
  99: { nombre: 'Famicom', familia: 'nintendo' },
  33: { nombre: 'Game Boy', familia: 'nintendo' },
  22: { nombre: 'Game Boy Color', familia: 'nintendo' },
  24: { nombre: 'Game Boy Advance', familia: 'nintendo' },
  20: { nombre: 'Nintendo DS', familia: 'nintendo' },
  37: { nombre: 'Nintendo 3DS', familia: 'nintendo' },
  6: { nombre: 'PC', familia: 'pc', actual: true },
  14: { nombre: 'Mac', familia: 'pc' },
  3: { nombre: 'Linux', familia: 'pc' },
  34: { nombre: 'Android', familia: 'movil', actual: true },
  39: { nombre: 'iOS', familia: 'movil', actual: true },
  163: { nombre: 'SteamVR', familia: 'vr' },
  162: { nombre: 'Oculus VR', familia: 'vr' },
  384: { nombre: 'Meta Quest', familia: 'vr' },
  386: { nombre: 'Meta Quest 2', familia: 'vr' },
  471: { nombre: 'Meta Quest 3', familia: 'vr', actual: true },
  58: { nombre: 'Super Famicom', familia: 'nintendo' },
  51: { nombre: 'Famicom Disk System', familia: 'nintendo' },
  13: { nombre: 'MS-DOS', familia: 'pc' },
  15: { nombre: 'Commodore 64', familia: 'otras' },
  16: { nombre: 'Amiga', familia: 'otras' },
  25: { nombre: 'Amstrad CPC', familia: 'otras' },
  26: { nombre: 'ZX Spectrum', familia: 'otras' },
  27: { nombre: 'MSX', familia: 'otras' },
  63: { nombre: 'Atari ST', familia: 'otras' },
  59: { nombre: 'Atari 2600', familia: 'otras' },
  66: { nombre: 'Atari 5200', familia: 'otras' },
  64: { nombre: 'Master System', familia: 'otras' },
  35: { nombre: 'Game Gear', familia: 'otras' },
  30: { nombre: '32X', familia: 'otras' },
  78: { nombre: 'Mega-CD', familia: 'otras' },
  32: { nombre: 'Sega Saturn', familia: 'otras' },
  50: { nombre: '3DO', familia: 'otras' },
  29: { nombre: 'Mega Drive', familia: 'otras' },
  385: { nombre: 'Oculus Rift', familia: 'vr' },
  472: { nombre: 'Apple Vision Pro', familia: 'vr' },
  74: { nombre: 'Windows Phone', familia: 'movil' },
  73: { nombre: 'BlackBerry', familia: 'movil' },
  55: { nombre: 'Móviles antiguos', familia: 'movil' },
  82: { nombre: 'Navegador', familia: 'pc' },
  377: { nombre: 'Consola de enchufar a la tele', familia: 'otras' },
  69: { nombre: 'BBC Micro', familia: 'otras' },
  65: { nombre: 'Atari 8 bits', familia: 'otras' },
  75: { nombre: 'Apple II', familia: 'otras' },
  412: { nombre: 'Leapster', familia: 'otras' },
  413: { nombre: 'Leapster Explorer', familia: 'otras' },
  23: { nombre: 'Dreamcast', familia: 'otras' },
  52: { nombre: 'Recreativa', familia: 'otras' },
};

/** Búsqueda del juego en la tienda de cada consola (España y EE. UU.). No hay API pública de precios de consola. */
export const TIENDAS: Record<Tienda, { nombre: string; buscar: (q: string, idioma: 'es' | 'en') => string }> = {
  playstation: {
    nombre: 'PlayStation Store',
    buscar: (q, i) => `https://store.playstation.com/${i === 'en' ? 'en-us' : 'es-es'}/search/${encodeURIComponent(q)}`,
  },
  xbox: { nombre: 'Microsoft Store (Xbox)', buscar: (q, i) => `https://www.xbox.com/${i === 'en' ? 'en-US' : 'es-ES'}/search/results/games?q=${encodeURIComponent(q)}` },
  nintendo: {
    nombre: 'Nintendo eShop',
    buscar: (q, i) =>
      i === 'en' ? `https://www.nintendo.com/us/search/#q=${encodeURIComponent(q)}` : `https://www.nintendo.com/es-es/Buscar/Buscar-299117.html?q=${encodeURIComponent(q)}`,
  },
};

/**
 * Enlaces de afiliado: APAGADOS. Si algún día se activan, la web pasa a ser comercial: Vercel Hobby no lo permite
 * (Cloudflare Pages o Vercel Pro), las API gratuitas (TMDB, IGDB, Comic Vine) son para uso no comercial, hay que avisar
 * en cada enlace y en una página propia, y declarar los ingresos. Ver docs/MANUAL.md, «Videojuegos».
 *
 * Con `activo: true`, cada ficha muestra un botón «Comprar» por tienda con la dirección que devuelva `enlace`
 * (p. ej. añadir el identificador de afiliado de cada programa) y el aviso `tx.videojuegos.avisoAfiliados`.
 */
export const AFILIADOS = {
  activo: false,
  /** Identificadores por tienda (vacíos mientras no haya programa). */
  ids: {} as Partial<Record<string, string>>,
  enlace: (_tienda: string, url: string) => url,
};
