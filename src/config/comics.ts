/**
 * Cómics: tipos de ficha y rutas de lectura.
 *
 * Las fichas viven en contenido/comics/<universo>/<id>.yaml. Las rutas de lectura son listas ordenadas de fichas:
 * salen en /comics/rutas-de-lectura/ y, en cada ficha, como «anterior / siguiente» dentro de cada ruta en la que está.
 */
export const TIPOS_COMIC = ['numero', 'saga', 'etapa', 'evento', 'miniserie', 'novela-grafica'] as const;
export type TipoComic = (typeof TIPOS_COMIC)[number];

export const NOMBRES_TIPO_COMIC: Record<TipoComic, { es: string; en: string }> = {
  numero: { es: 'Número histórico', en: 'Landmark issue' },
  saga: { es: 'Saga', en: 'Story arc' },
  etapa: { es: 'Etapa', en: 'Run' },
  evento: { es: 'Evento', en: 'Crossover event' },
  miniserie: { es: 'Miniserie', en: 'Limited series' },
  'novela-grafica': { es: 'Novela gráfica', en: 'Graphic novel' },
};

export interface RutaLectura {
  id: string;
  idEn: string;
  universo: 'marvel' | 'dc';
  nombre: string;
  nombreEn: string;
  intro: string;
  introEn: string;
  /** Ids de las fichas, en el orden en que conviene leerlas. */
  pasos: string[];
}

export const RUTAS_LECTURA: RutaLectura[] = [
  {
    id: 'antes-de-doomsday',
    idEn: 'before-doomsday',
    universo: 'marvel',
    nombre: 'Doctor Doom antes de Doomsday',
    nombreEn: 'Doctor Doom before Doomsday',
    intro: 'Cinco lecturas para conocer al villano de Vengadores: Doomsday: su origen, sus dos Secret Wars, su historia más humana y su golpe más reciente.',
    introEn: 'Five reads to get to know the villain of Avengers: Doomsday: his origin, his two Secret Wars, his most human story and his latest power grab.',
    pasos: ['los-libros-de-muerte', 'las-guerras-secretas-1984', 'triunfo-y-tormento', 'secret-wars-2015', 'un-mundo-bajo-muerte'],
  },
  {
    id: 'empezar-con-marvel',
    idEn: 'start-with-marvel',
    universo: 'marvel',
    nombre: 'Empezar con Marvel: los clásicos',
    nombreEn: 'Starting with Marvel: the classics',
    intro: 'Seis lecturas que explican por qué Marvel cambió los cómics de superhéroes, de los años sesenta a los noventa.',
    introEn: 'Six reads that show why Marvel changed superhero comics, from the sixties to the nineties.',
    pasos: ['amazing-fantasy-15', 'la-trilogia-de-galactus', 'la-noche-que-murio-gwen-stacy', 'la-saga-de-fenix-oscura', 'daredevil-born-again', 'marvels'],
  },
  {
    id: 'grandes-eventos-marvel',
    idEn: 'marvel-big-events',
    universo: 'marvel',
    nombre: 'Los grandes eventos de Marvel',
    nombreEn: 'Marvel’s big events',
    intro: 'Las guerras cósmicas y los choques entre héroes que inspiraron las sagas del Infinito y del Multiverso.',
    introEn: 'The cosmic wars and hero-versus-hero clashes behind the Infinity and Multiverse Sagas.',
    pasos: ['la-guerra-kree-skrull', 'las-guerras-secretas-1984', 'el-guantelete-del-infinito', 'dinastia-de-m', 'aniquilacion', 'civil-war', 'la-muerte-del-capitan-america', 'invasion-secreta', 'secret-wars-2015'],
  },
  {
    id: 'del-comic-al-umc',
    idEn: 'from-comics-to-the-mcu',
    universo: 'marvel',
    nombre: 'Del cómic al UMC',
    nombreEn: 'From comics to the MCU',
    intro: 'Los cómics modernos de los que más ha bebido el Universo Marvel Cinematográfico, en orden de publicación.',
    introEn: 'The modern comics the Marvel Cinematic Universe has drawn on most, in publication order.',
    pasos: ['los-ultimates', 'el-soldado-de-invierno', 'extremis', 'planet-hulk', 'guardianes-de-la-galaxia-2008', 'capitana-marvel-deconnick', 'ojo-de-halcon-2012', 'thor-el-carnicero-de-dioses', 'ms-marvel-nada-normal', 'la-vision-2015', 'caballero-luna-lemire', 'pantera-negra-una-nacion-bajo-nuestros-pies'],
  },
  {
    id: 'x-men-y-lobezno',
    idEn: 'x-men-and-wolverine',
    universo: 'marvel',
    nombre: 'X-Men y Lobezno',
    nombreEn: 'X-Men and Wolverine',
    intro: 'La etapa de Chris Claremont y el origen y el futuro de Lobezno: de ahí salieron casi todas las películas mutantes.',
    introEn: 'Chris Claremont’s run and Wolverine’s origin and future: the source of almost every mutant film.',
    pasos: ['la-saga-de-fenix-oscura', 'dias-del-futuro-pasado', 'lobezno-1982', 'lobezno-arma-x', 'el-viejo-logan'],
  },
  {
    id: 'spider-man-esencial',
    idEn: 'essential-spider-man',
    universo: 'marvel',
    nombre: 'Spider-Man esencial',
    nombreEn: 'Essential Spider-Man',
    intro: 'Del origen en 1962 al multiverso arácnido que llevó a las películas de animación.',
    introEn: 'From the 1962 origin to the spider-multiverse behind the animated films.',
    pasos: ['amazing-fantasy-15', 'la-noche-que-murio-gwen-stacy', 'la-ultima-caceria-de-kraven', 'veneno-protector-letal', 'miles-morales-ultimate', 'spider-verse'],
  },
  {
    id: 'batman-esencial',
    idEn: 'essential-batman',
    universo: 'dc',
    nombre: 'Batman esencial',
    nombreEn: 'Essential Batman',
    intro: 'La vida de Batman en orden cronológico, de su primer año al último caso del Caballero Oscuro.',
    introEn: 'Batman’s life in story order, from his first year to the Dark Knight’s last case.',
    pasos: ['detective-comics-27', 'batman-ano-uno', 'el-largo-halloween', 'la-broma-asesina', 'una-muerte-en-la-familia', 'asilo-arkham', 'batman-amor-loco', 'knightfall', 'hush', 'bajo-la-capucha-roja', 'la-corte-de-los-buhos', 'el-regreso-del-caballero-oscuro'],
  },
  {
    id: 'superman-esencial',
    idEn: 'essential-superman',
    universo: 'dc',
    nombre: 'Superman esencial',
    nombreEn: 'Essential Superman',
    intro: 'Del primer superhéroe a las versiones que inspiraron las películas de Superman y Supergirl.',
    introEn: 'From the first superhero to the versions behind the Superman and Supergirl films.',
    pasos: ['action-comics-1', 'el-hombre-de-acero-1986', 'la-muerte-de-superman', 'superman-hijo-rojo', 'all-star-superman', 'supergirl-mujer-del-manana'],
  },
  {
    id: 'crisis-de-dc',
    idEn: 'dc-crises',
    universo: 'dc',
    nombre: 'Las crisis y los reinicios de DC',
    nombreEn: 'DC’s crises and relaunches',
    intro: 'Los eventos que rehicieron el Universo DC una y otra vez, y la Liga de la Justicia que nació del último.',
    introEn: 'The events that remade the DC Universe again and again, and the Justice League born from the latest.',
    pasos: ['crisis-en-tierras-infinitas', 'la-noche-mas-oscura', 'flashpoint', 'liga-de-la-justicia-origen', 'el-trono-de-atlantis'],
  },
  {
    id: 'liga-y-sus-heroes',
    idEn: 'the-league-and-its-heroes',
    universo: 'dc',
    nombre: 'La Liga de la Justicia y sus héroes',
    nombreEn: 'The Justice League and its heroes',
    intro: 'Linterna Verde, los Titanes, Wonder Woman, el Escuadrón Suicida y Shazam en sus versiones más influyentes.',
    introEn: 'Green Lantern, the Titans, Wonder Woman, the Suicide Squad and Shazam at their most influential.',
    pasos: ['linterna-verde-flecha-verde', 'el-contrato-de-judas', 'wonder-woman-dioses-y-mortales', 'escuadron-suicida-1987', 'la-nueva-frontera', 'kingdom-come', 'shazam-de-johns'],
  },
  {
    id: 'obras-maestras-adultas',
    idEn: 'mature-masterpieces',
    universo: 'dc',
    nombre: 'Obras maestras para lectores adultos',
    nombreEn: 'Masterpieces for mature readers',
    intro: 'Los cómics de DC, Vertigo y Wildstorm que demostraron que el medio podía contar cualquier cosa, por orden de publicación.',
    introEn: 'The DC, Vertigo and Wildstorm comics that proved the medium could tell any story, in publication order.',
    pasos: ['la-cosa-del-pantano-alan-moore', 'el-regreso-del-caballero-oscuro', 'watchmen', 'v-de-vendetta', 'doom-patrol-de-morrison', 'the-sandman', 'hellblazer-habitos-peligrosos', 'preacher', 'lucifer-de-mike-carey', 'y-el-ultimo-hombre', 'the-boys', 'sweet-tooth'],
  },
];

/** Crédito obligatorio de la licencia CC BY-SA 4.0 del Grand Comics Database. */
export const GCD = {
  nombre: 'Grand Comics Database',
  url: 'https://www.comics.org/',
  licencia: 'CC BY-SA 4.0',
  licenciaUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  serie: (id: number) => `https://www.comics.org/series/${id}/`,
};

/**
 * Precio de reventa: no guardamos cifras (no hay ninguna fuente gratuita que lo permita y se actualice sola).
 * La ficha enlaza a las ventas reales: las terminadas de eBay (el número original de EE. UU.) y Todocolección
 * (ediciones españolas de segunda mano). Así el precio que se ve siempre es el de hoy.
 * Afiliados apagados: con `activo: true` y el identificador de eBay Partner Network, los enlaces de eBay llevarían el
 * seguimiento y `rel="sponsored"`. Antes de activarlo, la web pasa a ser comercial (ver «Enlaces de afiliado» en el MANUAL).
 */
export const REVENTA = {
  activo: false,
  /** Campaña de eBay Partner Network (vacía mientras no haya programa). */
  ebayCampana: '',
  /** Búsqueda de ventas terminadas en eBay (eBay España en la versión española; eBay EE. UU. en la inglesa). */
  ebay: (consulta: string, idioma: 'es' | 'en') => {
    const u = new URL(idioma === 'en' ? 'https://www.ebay.com/sch/i.html' : 'https://www.ebay.es/sch/i.html');
    u.searchParams.set('_nkw', consulta);
    u.searchParams.set('LH_Sold', '1');
    u.searchParams.set('LH_Complete', '1');
    if (REVENTA.activo && REVENTA.ebayCampana) u.searchParams.set('campid', REVENTA.ebayCampana);
    return u.toString();
  },
  /** Búsqueda en Todocolección (segunda mano en España). */
  todocoleccion: (consulta: string) => `https://www.todocoleccion.net/buscador?bu=${encodeURIComponent(consulta)}`,
};
