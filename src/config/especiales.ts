/**
 * Especiales de los grandes estrenos: lo que se sabe antes del estreno y el «kit» del día del estreno.
 * Lo pinta src/components/EspecialEstreno.astro en la página de Próximamente del estreno y, cuando ya tiene ficha,
 * en la ficha. La parte con spoilers (`final`) tiene su propia página, /<universo>/<ruta>/final-explicado/
 * (en inglés /en/<universo>/<ruta en>/ending-explained/), que solo se genera cuando `final.publicado` es true.
 *
 * Clave: id de TMDB (el mismo de datos/proximamente.json y de config/estrenos.ts).
 *
 * Reglas para escribirlo (ver «Especiales de estreno» en docs/MANUAL.md):
 *  - Solo datos confirmados por el estudio o por medios fiables, con su fuente en `fuentes`. Lo que no está
 *    confirmado va en `sinConfirmar`, dicho como tal.
 *  - `revisado` es la fecha de la última revisión de todo el bloque: se muestra en la página.
 *  - Textos propios, en español y en inglés.
 */

export interface Bilingue {
  es: string;
  en: string;
}
export interface Fuente {
  nombre: string;
  url: string;
}
export interface FechaPais {
  /** Código ISO del país, para la bandera textual y el orden */
  codigo: string;
  pais: Bilingue;
  /** AAAA-MM-DD */
  fecha: string;
  /** confirmada: anuncio de la distribuidora o de los cines; sinConfirmar: las fuentes no coinciden */
  estado: 'confirmada' | 'sinConfirmar';
  nota?: Bilingue;
  fuente: Fuente;
}
export interface MiembroReparto {
  actor: string;
  personaje: Bilingue;
  /** Id de la página de personaje (contenido/personajes/<universo>/<id>.md), si la hay */
  pagina?: string;
  nota?: Bilingue;
}
export interface GrupoReparto {
  titulo: Bilingue;
  texto?: Bilingue;
  /** Fichas de la colección donde se presentó este grupo, para «de dónde vienen» */
  vienen?: string[];
  miembros: MiembroReparto[];
}
export interface VideoOficial {
  fecha: string;
  titulo: Bilingue;
  /** Claves de YouTube del vídeo oficial en cada idioma (canal de Marvel España / Marvel Entertainment) */
  youtube: Bilingue;
}
export interface Especial {
  universo: string;
  /** Ruta de su página (la de Próximamente y, después, la de la ficha) */
  ruta: Bilingue;
  titulo: Bilingue;
  /** Dirección (para los datos estructurados) */
  direccion: string[];
  revisado: string;
  /** Lo que se sabe, frase a frase */
  hechos: Bilingue[];
  /** Lo que se ha publicado pero no está confirmado */
  sinConfirmar: Bilingue[];
  fechas: FechaPais[];
  reparto: GrupoReparto[];
  videos: VideoOficial[];
  /** Pasatiempo del estreno (dirección española), para «Para llegar preparado» */
  juego?: string;
  /** Más enlaces para «Para llegar preparado» (direcciones españolas) */
  preparado?: { url: string; texto: Bilingue }[];
  /** ¿Cuándo llega a la plataforma? (respuesta prudente si no hay fecha) */
  plataforma: { pregunta: Bilingue; respuesta: Bilingue };
  /** Qué viene después: texto y enlaces (direcciones españolas; la versión inglesa se traduce sola) */
  despues: { texto: Bilingue; enlaces: { url: string; texto: Bilingue }[] };
  /** Doblaje (se rellena cuando se confirme; vacío no se muestra) */
  doblaje?: { castellano: { personaje: string; voz: string }[]; latino: { personaje: string; voz: string }[]; fuente: Fuente };
  /** Kit del día del estreno, con spoilers: solo se publica con `publicado: true` */
  final?: {
    publicado: boolean;
    /** Escenas durante y después de los créditos, en orden */
    poscreditos: { momento: 'durante' | 'despues'; texto: Bilingue }[];
    /** Cómo acaba, en párrafos */
    final: Bilingue[];
    /** Apariciones sorpresa */
    cameos: { quien: Bilingue; texto: Bilingue }[];
    /** Qué significa para lo que viene, en párrafos */
    significado: Bilingue[];
    fuentes: Fuente[];
  };
  fuentes: Fuente[];
}

export const ESPECIALES: Record<number, Especial> = {
  // Vengadores: Doomsday. Revisado con la web el 29 de noviembre de 2026.
  1003596: {
    universo: 'marvel',
    ruta: { es: 'vengadores-doomsday', en: 'avengers-doomsday' },
    titulo: { es: 'Vengadores: Doomsday', en: 'Avengers: Doomsday' },
    direccion: ['Anthony Russo', 'Joe Russo'],
    revisado: '2026-11-29',
    hechos: [
      {
        es: 'La dirigen Anthony y Joe Russo, los mismos de Capitán América: El soldado de invierno, Civil War, Infinity War y Endgame. El guion es de Stephen McFeely y Michael Waldron, la música de Alan Silvestri y la produce Kevin Feige para Marvel Studios.',
        en: 'It is directed by Anthony and Joe Russo, the duo behind Captain America: The Winter Soldier, Civil War, Infinity War and Endgame. It is written by Stephen McFeely and Michael Waldron, scored by Alan Silvestri and produced by Kevin Feige for Marvel Studios.',
      },
      {
        es: 'Es la película número 39 del Universo Cinematográfico de Marvel (UMC, o MCU en inglés), de la Fase 6, y la continuación de Vengadores: Endgame. Según Marvel, con ella empieza el capítulo final de la saga del Multiverso, que se cierra con Vengadores: Secret Wars.',
        en: 'It is the 39th film in the Marvel Cinematic Universe (MCU), part of Phase Six and the follow-up to Avengers: Endgame. According to Marvel, it begins the final chapter of the Multiverse Saga, which ends with Avengers: Secret Wars.',
      },
      {
        es: 'Robert Downey Jr., que fue Iron Man de 2008 a 2019, vuelve al UMC en un papel muy distinto: Victor von Doom, el Doctor Doom de los cómics.',
        en: 'Robert Downey Jr., Iron Man from 2008 to 2019, returns to the MCU in a very different role: Victor von Doom, the Doctor Doom of the comics.',
      },
      {
        es: 'Reúne a héroes de tres universos: el principal del UMC (Vengadores, Wakanda y los Thunderbolts*, ahora Nuevos Vengadores), el de Los Cuatro Fantásticos: Primeros pasos y el de los X-Men de las películas de Fox.',
        en: 'It brings together heroes from three universes: the main MCU one (the Avengers, Wakanda and the Thunderbolts*, now the New Avengers), the one from The Fantastic Four: First Steps and the one from Fox’s X-Men films.',
      },
      {
        es: 'Se rodó de abril a septiembre de 2025 en los estudios Pinewood, en Inglaterra, con exteriores en Inglaterra y en Baréin.',
        en: 'It was shot from April to September 2025 at Pinewood Studios in England, with location work in England and Bahrain.',
      },
      {
        es: 'No se proyecta en IMAX, porque esas salas tienen Dune: Parte tres por las mismas fechas. Su formato especial es Infinity Vision: un sello de Disney para salas grandes que cumplen sus requisitos de imagen y sonido, no una tecnología nueva.',
        en: 'It is not playing in IMAX, because those screens have Dune: Part Three on the same dates. Its premium format is Infinity Vision: a Disney certification for large auditoriums that meet its picture and sound standards, not a new technology.',
      },
      {
        es: 'El estreno mundial es el 14 de diciembre de 2026 en el Intuit Dome de Los Ángeles.',
        en: 'The world premiere is on December 14, 2026, at the Intuit Dome in Los Angeles.',
      },
      {
        es: 'En España vendió más de 90.000 entradas en las primeras 48 horas de preventa, según Disney. El tráiler final, del 23 de noviembre, sumó 563 millones de visualizaciones en 24 horas.',
        en: 'In Spain it sold more than 90,000 tickets in the first 48 hours of presales, according to Disney. The final trailer, released on November 23, drew 563 million views in 24 hours.',
      },
    ],
    sinConfirmar: [
      {
        es: 'La duración: Joe Russo habla de unas dos horas y media (unos 150 minutos), pero Marvel no ha publicado una cifra oficial. Durante meses circuló otra de 165 minutos.',
        en: 'The runtime: Joe Russo has spoken of about two and a half hours (around 150 minutes), but Marvel has not published an official figure. A 165-minute figure circulated for months.',
      },
      {
        es: 'Spider-Man, Lobezno, Deadpool y Doctor Strange salen en muchas noticias, pero no están en el reparto que ha anunciado Marvel. Tampoco Kate Bishop (Hailee Steinfeld).',
        en: 'Spider-Man, Wolverine, Deadpool and Doctor Strange appear in many reports, but they are not in the cast Marvel has announced. Neither is Kate Bishop (Hailee Steinfeld).',
      },
      {
        es: 'Cuántas escenas poscréditos tiene y quién sale en ellas: se sabrá el día del estreno.',
        en: 'How many post-credits scenes it has and who is in them: we’ll know on release day.',
      },
    ],
    fechas: [
      {
        codigo: 'GB',
        pais: { es: 'Reino Unido e Irlanda', en: 'UK and Ireland' },
        fecha: '2026-12-16',
        estado: 'confirmada',
        nota: { es: 'Adelantada dos días; lo confirmó Disney', en: 'Moved up two days; confirmed by Disney' },
        fuente: { nombre: 'Empire', url: 'https://www.empireonline.com/movies/news/avengers-doomsday-officially-sets-earlier-uk-cinema-release/' },
      },
      {
        codigo: 'PE',
        pais: { es: 'Perú', en: 'Peru' },
        fecha: '2026-12-16',
        estado: 'sinConfirmar',
        nota: { es: 'Solo lo publica un medio peruano', en: 'Reported by a single Peruvian outlet' },
        fuente: { nombre: 'Panamericana', url: 'https://panamericana.pe/entretenimiento/474970-avengers-doomsday-preventa-colapsa-cinemark-cineplanet-entradas-agotan' },
      },
      {
        codigo: 'ES',
        pais: { es: 'España', en: 'Spain' },
        fecha: '2026-12-17',
        estado: 'confirmada',
        nota: { es: 'Jueves; adelantada un día, lo anunció Marvel en la Comic-Con de Málaga', en: 'Thursday; moved up a day, announced by Marvel at Comic-Con Málaga' },
        fuente: { nombre: 'Disney España', url: 'https://prensa.disney.es/noticias/vengadores:doomsdaysuperalas90.000entradasvendidasenlasprimeras48horasdepreventaenespa%C3%B1a' },
      },
      {
        codigo: 'MX',
        pais: { es: 'México', en: 'Mexico' },
        fecha: '2026-12-17',
        estado: 'confirmada',
        nota: { es: 'Preventa en Cinépolis y Cinemex desde septiembre', en: 'Presales at Cinépolis and Cinemex since September' },
        fuente: { nombre: 'Claro Sports', url: 'https://www.clarosports.com/tendencias/cine-y-tv/avengers-doomsday-que-es-infinity-vision-la-nueva-experiencia-que-se-estreno-en-mexico-con-la-pelicula-de-marvel/' },
      },
      {
        codigo: 'AR',
        pais: { es: 'Argentina', en: 'Argentina' },
        fecha: '2026-12-17',
        estado: 'confirmada',
        fuente: { nombre: 'OtrosCines', url: 'https://otroscines.com/post/avengers-doomsday-17-de-diciembre' },
      },
      {
        codigo: 'CO',
        pais: { es: 'Colombia', en: 'Colombia' },
        fecha: '2026-12-17',
        estado: 'confirmada',
        fuente: { nombre: 'Colombia.com', url: 'https://www.colombia.com/cine/noticias/avengers-doomsday-todo-lo-que-debes-saber-de-la-pelicula-de-marvel-sinopsis-trailer-y-fecha-592941' },
      },
      {
        codigo: 'CL',
        pais: { es: 'Chile', en: 'Chile' },
        fecha: '2026-12-17',
        estado: 'sinConfirmar',
        nota: { es: 'Los medios chilenos dan el 17 o el 18', en: 'Chilean media give either the 17th or the 18th' },
        fuente: { nombre: 'Emol', url: 'https://www.emol.com/noticias/Espectaculos/2026/01/06/1187780/video-tercer-teaser-avengers-doomsday.html' },
      },
      {
        codigo: 'US',
        pais: { es: 'Estados Unidos', en: 'United States' },
        fecha: '2026-12-18',
        estado: 'confirmada',
        fuente: { nombre: 'Wikipedia (en)', url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday' },
      },
    ],
    reparto: [
      {
        titulo: { es: 'El villano', en: 'The villain' },
        miembros: [
          { actor: 'Robert Downey Jr.', personaje: { es: 'Victor von Doom / Doctor Doom', en: 'Victor von Doom / Doctor Doom' }, pagina: 'doctor-doom' },
        ],
      },
      {
        titulo: { es: 'Los Vengadores y sus aliados', en: 'The Avengers and their allies' },
        texto: {
          es: 'Del universo principal del UMC. Steve Rogers vuelve tras quedarse en el pasado al final de Endgame.',
          en: 'From the main MCU universe. Steve Rogers returns after staying in the past at the end of Endgame.',
        },
        vienen: ['vengadores-endgame', 'capitan-america-brave-new-world', 'loki-t2', 'shang-chi-y-la-leyenda-de-los-diez-anillos'],
        miembros: [
          { actor: 'Chris Evans', personaje: { es: 'Steve Rogers', en: 'Steve Rogers' }, pagina: 'capitan-america' },
          { actor: 'Anthony Mackie', personaje: { es: 'Sam Wilson / Capitán América', en: 'Sam Wilson / Captain America' }, pagina: 'falcon' },
          { actor: 'Chris Hemsworth', personaje: { es: 'Thor', en: 'Thor' }, pagina: 'thor' },
          { actor: 'Paul Rudd', personaje: { es: 'Scott Lang / Ant-Man', en: 'Scott Lang / Ant-Man' }, pagina: 'ant-man' },
          { actor: 'Kathryn Newton', personaje: { es: 'Cassie Lang', en: 'Cassie Lang' }, pagina: 'cassie-lang' },
          { actor: 'Danny Ramirez', personaje: { es: 'Joaquín Torres / Falcon', en: 'Joaquin Torres / Falcon' }, pagina: 'joaquin-torres' },
          { actor: 'Simu Liu', personaje: { es: 'Shang-Chi', en: 'Shang-Chi' }, pagina: 'shang-chi' },
          { actor: 'Tom Hiddleston', personaje: { es: 'Loki', en: 'Loki' }, pagina: 'loki' },
          { actor: 'Hayley Atwell', personaje: { es: 'Peggy Carter', en: 'Peggy Carter' }, pagina: 'peggy-carter' },
        ],
      },
      {
        titulo: { es: 'Los Thunderbolts* (Nuevos Vengadores)', en: 'The Thunderbolts* (New Avengers)' },
        vienen: ['thunderbolts'],
        miembros: [
          { actor: 'Florence Pugh', personaje: { es: 'Yelena Belova', en: 'Yelena Belova' }, pagina: 'yelena-belova' },
          { actor: 'Sebastian Stan', personaje: { es: 'Bucky Barnes / Soldado de Invierno', en: 'Bucky Barnes / Winter Soldier' }, pagina: 'soldado-de-invierno' },
          { actor: 'David Harbour', personaje: { es: 'Alexei Shostakov / Guardián Rojo', en: 'Alexei Shostakov / Red Guardian' }, pagina: 'guardian-rojo' },
          { actor: 'Wyatt Russell', personaje: { es: 'John Walker / U.S. Agent', en: 'John Walker / U.S. Agent' }, pagina: 'us-agent' },
          { actor: 'Hannah John-Kamen', personaje: { es: 'Ava Starr / Fantasma', en: 'Ava Starr / Ghost' }, pagina: 'ghost' },
          { actor: 'Lewis Pullman', personaje: { es: 'Bob Reynolds / Sentry', en: 'Bob Reynolds / Sentry' }, pagina: 'sentry' },
        ],
      },
      {
        titulo: { es: 'Wakanda y Talokan', en: 'Wakanda and Talokan' },
        vienen: ['black-panther-wakanda-forever'],
        miembros: [
          { actor: 'Letitia Wright', personaje: { es: 'Shuri / Black Panther', en: 'Shuri / Black Panther' }, pagina: 'shuri' },
          { actor: 'Winston Duke', personaje: { es: 'M’Baku', en: 'M’Baku' }, pagina: 'mbaku' },
          { actor: 'Tenoch Huerta Mejía', personaje: { es: 'Namor', en: 'Namor' }, pagina: 'namor' },
          { actor: 'Mabel Cadena', personaje: { es: 'Namora', en: 'Namora' }, pagina: 'namora' },
        ],
      },
      {
        titulo: { es: 'Los 4 Fantásticos', en: 'The Fantastic Four' },
        texto: {
          es: 'De su propio universo, el de Los Cuatro Fantásticos: Primeros pasos.',
          en: 'From their own universe, the one in The Fantastic Four: First Steps.',
        },
        vienen: ['los-cuatro-fantasticos-primeros-pasos'],
        miembros: [
          { actor: 'Pedro Pascal', personaje: { es: 'Reed Richards / Mr. Fantástico', en: 'Reed Richards / Mister Fantastic' }, pagina: 'mr-fantastico' },
          { actor: 'Vanessa Kirby', personaje: { es: 'Sue Storm / Mujer Invisible', en: 'Sue Storm / Invisible Woman' }, pagina: 'mujer-invisible' },
          { actor: 'Joseph Quinn', personaje: { es: 'Johnny Storm / Antorcha Humana', en: 'Johnny Storm / Human Torch' }, pagina: 'antorcha-humana' },
          { actor: 'Ebon Moss-Bachrach', personaje: { es: 'Ben Grimm / La Cosa', en: 'Ben Grimm / The Thing' }, pagina: 'la-cosa' },
        ],
      },
      {
        titulo: { es: 'Los X-Men', en: 'The X-Men' },
        texto: {
          es: 'Del universo de las películas de X-Men de Fox, con los mismos actores de entonces.',
          en: 'From the universe of Fox’s X-Men films, played by the same actors as back then.',
        },
        vienen: ['x-men', 'x-men-2', 'x-men-la-decision-final', 'x-men-dias-del-futuro-pasado'],
        miembros: [
          {
            actor: 'Patrick Stewart',
            personaje: { es: 'Charles Xavier / Profesor X', en: 'Charles Xavier / Professor X' },
            pagina: 'profesor-x',
            nota: {
              es: 'Anunciado en el reparto en marzo de 2025. Murió el 28 de octubre de 2026, a los 86 años.',
              en: 'Announced in the cast in March 2025. He died on October 28, 2026, aged 86.',
            },
          },
          { actor: 'Ian McKellen', personaje: { es: 'Erik Lehnsherr / Magneto', en: 'Erik Lehnsherr / Magneto' }, pagina: 'magneto' },
          { actor: 'James Marsden', personaje: { es: 'Scott Summers / Cíclope', en: 'Scott Summers / Cyclops' }, pagina: 'ciclope' },
          { actor: 'Kelsey Grammer', personaje: { es: 'Hank McCoy / Bestia', en: 'Hank McCoy / Beast' }, pagina: 'bestia' },
          { actor: 'Alan Cumming', personaje: { es: 'Kurt Wagner / Rondador Nocturno', en: 'Kurt Wagner / Nightcrawler' }, pagina: 'rondador-nocturno' },
          { actor: 'Rebecca Romijn', personaje: { es: 'Raven Darkhölme / Mística', en: 'Raven Darkhölme / Mystique' }, pagina: 'mistica' },
          {
            actor: 'Channing Tatum',
            personaje: { es: 'Remy LeBeau / Gambito', en: 'Remy LeBeau / Gambit' },
            pagina: 'gambito',
            nota: {
              es: 'Su Gambito se estrenó en Deadpool y Lobezno, tras años de una película propia que nunca se hizo.',
              en: 'His Gambit debuted in Deadpool & Wolverine, years after a solo film that never got made.',
            },
          },
        ],
      },
    ],
    juego: '/pasatiempos/llegas-preparado-a-doomsday/',
    preparado: [
      { url: '/comics/rutas-de-lectura/#antes-de-doomsday', texto: { es: 'Cómics de Doctor Doom para leer antes', en: 'Doctor Doom comics to read first' } },
      { url: '/marvel/personajes/doctor-doom/', texto: { es: 'Doctor Doom en el cine y en los cómics', en: 'Doctor Doom on screen and in the comics' } },
      { url: '/marvel/guias/peliculas-de-los-4-fantasticos-en-orden/', texto: { es: 'Todas las películas de los 4 Fantásticos en orden', en: 'Every Fantastic Four movie in order' } },
    ],
    videos: [
      { fecha: '2025-12-23', titulo: { es: 'Avance: Steve Rogers volverá', en: 'Teaser: Steve Rogers will return' }, youtube: { es: 'K0Fr7n19SPU', en: 'UiMg566PREA' } },
      { fecha: '2025-12-30', titulo: { es: 'Avance: Thor volverá', en: 'Teaser: Thor will return' }, youtube: { es: 'CijeC0RTpbA', en: '1clWprLC5Ak' } },
      { fecha: '2026-01-06', titulo: { es: 'Avance: los X-Men volverán', en: 'Teaser: the X-Men will return' }, youtube: { es: '5cSQQzBufao', en: 'kH1XlwHQv9o' } },
      {
        fecha: '2026-01-13',
        titulo: { es: 'Avance: Wakanda y los 4 Fantásticos volverán', en: 'Teaser: the Wakandans and the Fantastic Four will return' },
        youtube: { es: 'Ikd3NSMY058', en: '399Ez7WHK5s' },
      },
      { fecha: '2026-07-20', titulo: { es: 'Tráiler oficial', en: 'Official trailer' }, youtube: { es: 'kZ2Nhqkx3-I', en: 'irVNGjRFZGk' } },
      { fecha: '2026-08-15', titulo: { es: 'Nuevo tráiler (D23)', en: 'Special look (D23)' }, youtube: { es: 'gcjnEYJ4OB8', en: 'X1aFkAkFASk' } },
      { fecha: '2026-11-23', titulo: { es: 'Tráiler final', en: 'Final trailer' }, youtube: { es: 'Za9hdie_SPg', en: 'Wb8Tq_HD4E8' } },
    ],
    plataforma: {
      pregunta: { es: '¿Cuándo llega Vengadores: Doomsday a Disney+?', en: 'When is Avengers: Doomsday coming to Disney+?' },
      respuesta: {
        es: 'Disney no ha anunciado la fecha: primero se estrena solo en cines. Como referencia, Thunderbolts* y Los Cuatro Fantásticos: Primeros pasos llegaron a Disney+ unos tres o cuatro meses después de su estreno en cines, pero no es una fecha confirmada. Esta página se actualizará cuando se anuncie.',
        en: 'Disney hasn’t announced a date: it opens in cinemas only. For reference, Thunderbolts* and The Fantastic Four: First Steps reached Disney+ about three to four months after their theatrical release, but that is not a confirmed date. This page will be updated once it’s announced.',
      },
    },
    despues: {
      texto: {
        es: 'La historia sigue en Vengadores: Secret Wars, también de los hermanos Russo, que llega a los cines el 17 de diciembre de 2027 y cierra la saga del Multiverso.',
        en: 'The story continues in Avengers: Secret Wars, also directed by the Russo brothers, which hits cinemas on December 17, 2027, and closes the Multiverse Saga.',
      },
      enlaces: [
        { url: '/proximamente/vengadores-secret-wars/', texto: { es: 'Vengadores: Secret Wars, cuenta atrás', en: 'Avengers: Secret Wars countdown' } },
        { url: '/marvel/comics/las-guerras-secretas-1984/', texto: { es: 'El cómic: Las Guerras Secretas (1984)', en: 'The comic: Secret Wars (1984)' } },
        { url: '/marvel/comics/secret-wars-2015/', texto: { es: 'El cómic: Secret Wars (2015)', en: 'The comic: Secret Wars (2015)' } },
        { url: '/estrenos/2027/', texto: { es: 'Estrenos de Marvel y DC en 2027', en: 'Marvel and DC releases in 2027' } },
      ],
    },
    final: {
      // El día del estreno: rellenar con críticas fiables y poner publicado: true (ver docs/MANUAL.md)
      publicado: false,
      poscreditos: [],
      final: [],
      cameos: [],
      significado: [],
      fuentes: [],
    },
    fuentes: [
      { nombre: 'Wikipedia (en), «Avengers: Doomsday»', url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday' },
      { nombre: 'Disney+, reparto y personajes', url: 'https://www.disneyplus.com/explore/articles/avengers-doomsday-cast-characters' },
      { nombre: 'Disney España (prensa), preventa', url: 'https://prensa.disney.es/noticias/vengadores:doomsdaysuperalas90.000entradasvendidasenlasprimeras48horasdepreventaenespa%C3%B1a' },
      { nombre: 'Que.es, estreno adelantado en España', url: 'https://www.que.es/2026/10/04/vengadores-doomsday-estreno-espana/' },
      { nombre: 'Que.es, duración según Joe Russo', url: 'https://www.que.es/2026/11/28/vengadores-doomsday-duracion-estreno/' },
      { nombre: 'Empire, estreno en Reino Unido', url: 'https://www.empireonline.com/movies/news/avengers-doomsday-officially-sets-earlier-uk-cinema-release/' },
      { nombre: 'Que.es, visualizaciones del tráiler final', url: 'https://www.que.es/2026/11/28/vengadores-doomsday-trailer-record-visitas/' },
      { nombre: 'Axios, Infinity Vision', url: 'https://www.axios.com/2026/07/20/avengers-doomsday-trailer-marvel-infinity-vision' },
      { nombre: 'TMDB, vídeos oficiales', url: 'https://www.themoviedb.org/movie/1003596/videos' },
    ],
  },
};

/** Especial de un estreno por id de TMDB. */
export const especialDe = (id?: number) => (id ? ESPECIALES[id] : undefined);
