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
    /** AAAA-MM-DD en que se publicó (para los datos estructurados); `revisado` da la última revisión */
    publicadoEl?: string;
    /** Escenas durante y después de los créditos, en orden */
    poscreditos: { momento: 'durante' | 'despues'; texto: Bilingue }[];
    /** Cómo acaba, en párrafos */
    final: Bilingue[];
    /** Apariciones sorpresa */
    cameos: { quien: Bilingue; texto: Bilingue }[];
    /**
     * Actores de esas apariciones, con el nombre de TMDB: no salen en el reparto de la ficha ni en las páginas de
     * personajes y actores, para no destripar la película. Cuando ya no sea secreto, se vacía la lista.
     */
    sorpresas?: string[];
    /** Qué significa para lo que viene, en párrafos */
    significado: Bilingue[];
    fuentes: Fuente[];
  };
  fuentes: Fuente[];
}

export const ESPECIALES: Record<number, Especial> = {
  // Vengadores: Doomsday. Revisado con la web el 31 de diciembre de 2026, ya estrenada.
  1003596: {
    universo: 'marvel',
    ruta: { es: 'vengadores-doomsday', en: 'avengers-doomsday' },
    titulo: { es: 'Vengadores: Doomsday', en: 'Avengers: Doomsday' },
    direccion: ['Anthony Russo', 'Joe Russo'],
    revisado: '2026-12-31',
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
        es: 'No se estrenó en IMAX, porque esas salas tenían Dune: Parte tres por las mismas fechas. Su formato especial es Infinity Vision: un sello de Disney para salas grandes que cumplen sus requisitos de imagen y sonido, no una tecnología nueva.',
        en: 'It did not open in IMAX, because those screens had Dune: Part Three on the same dates. Its premium format is Infinity Vision: a Disney certification for large auditoriums that meet its picture and sound standards, not a new technology.',
      },
      {
        es: 'El estreno mundial fue el 14 de diciembre de 2026 en el Intuit Dome de Los Ángeles, y en España llegó a los cines el jueves 17.',
        en: 'The world premiere was on December 14, 2026, at the Intuit Dome in Los Angeles, and it opened in US cinemas on Friday the 18th.',
      },
      {
        es: 'En España se vendieron más de 90.000 entradas en las primeras 48 horas de preventa, según Disney. El tráiler final, del 23 de noviembre, sumó 563 millones de visualizaciones en 24 horas.',
        en: 'In Spain it sold more than 90,000 tickets in the first 48 hours of presales, according to Disney. The final trailer, released on November 23, drew 563 million views in 24 hours.',
      },
      {
        es: 'Dura 2 horas y 31 minutos (151 minutos), según la clasificación británica por edades (BBFC). La cifra de 165 minutos que circuló durante meses no era la buena.',
        en: 'It runs 2 hours and 31 minutes (151 minutes), according to the British film classification board (BBFC). The 165-minute figure that circulated for months was wrong.',
      },
      {
        es: 'Tiene una escena al final de todos los créditos. En los primeros días solo se vio en las salas Infinity Vision; tras las quejas del público, Disney la añadió al resto de copias.',
        en: 'It has one scene after all the credits. In the first days it was only shown on Infinity Vision screens; after complaints from audiences, Disney added it to the rest of the prints.',
      },
      {
        es: 'A 30 de diciembre de 2026 llevaba recaudados más de 1.600 millones de dólares en todo el mundo. La crítica está dividida (39 % de reseñas positivas en Rotten Tomatoes) y el público de Estados Unidos le puso una B en CinemaScore.',
        en: 'As of December 30, 2026, it had grossed more than $1.6 billion worldwide. Critics are split (39% positive reviews on Rotten Tomatoes) and US audiences gave it a B on CinemaScore.',
      },
    ],
    sinConfirmar: [
      {
        es: 'La fecha de llegada a Disney+: Disney todavía no la ha anunciado.',
        en: 'The Disney+ release date: Disney hasn’t announced it yet.',
      },
      {
        es: 'El reparto de voces en castellano: no hemos encontrado una lista publicada por Disney ni por un medio fiable.',
        en: 'The Castilian Spanish voice cast: we haven’t found a list published by Disney or by a reliable outlet.',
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
        es: 'Disney no ha anunciado la fecha: de momento solo se ve en cines. Como referencia, Thunderbolts* y Los Cuatro Fantásticos: Primeros pasos llegaron a Disney+ unos tres o cuatro meses después de su estreno en cines, pero no es una fecha confirmada. Esta página se actualizará cuando se anuncie.',
        en: 'Disney hasn’t announced a date: for now it is only in cinemas. For reference, Thunderbolts* and The Fantastic Four: First Steps reached Disney+ about three to four months after their theatrical release, but that is not a confirmed date. This page will be updated once it’s announced.',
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
      publicado: true,
      publicadoEl: '2026-12-31',
      poscreditos: [
        {
          momento: 'despues',
          texto: {
            es: 'En Battleworld, un grupo de Hulks rojos cabalga a lomos de dinosaurios, con uno rojo al frente: un guiño a Devil Dinosaur, el tiranosaurio de los cómics de Marvel. Es muy corta y varios medios la relacionan con Planet Hulk. A mitad de los créditos no hay escena, sino una tarjeta en recuerdo de Patrick Stewart.',
            en: 'On Battleworld, a group of Red Hulks rides on the backs of dinosaurs, with a red one in the lead: a nod to Devil Dinosaur, the tyrannosaur from Marvel comics. It is very short, and several outlets link it to Planet Hulk. There is no mid-credits scene, only a card in memory of Patrick Stewart.',
          },
        },
      ],
      final: [
        {
          es: 'Doom se presenta como aliado: dice que quiere ayudar a Reed Richards a mantener separados los tres últimos universos. En realidad es él quien provoca las incursiones, los choques entre universos: mató a Loki y arrancó el corazón de Yggdrasil, el árbol que sostenía el multiverso. Lo mueve la venganza. Su mujer y su hijo murieron en un accidente ligado a la llegada a su universo de Steve Rogers y Peggy Carter, a los que Loki había escondido allí de la AVT.',
          en: 'Doom presents himself as an ally: he says he wants to help Reed Richards keep the last three universes apart. In fact he is the one causing the incursions, the collisions between universes: he killed Loki and tore out the heart of Yggdrasil, the tree that held the multiverse together. Revenge drives him. His wife and son died in an accident tied to the arrival in his universe of Steve Rogers and Peggy Carter, whom Loki had hidden there from the TVA.',
        },
        {
          es: 'En la batalla, Scott Lang muere al destruir uno de los cañones. Doom apunta otro contra la Tierra de los X-Men, que desaparece con buena parte del equipo. Thor recibe el poder de Odín y está a punto de ganar, pero duda cuando le quita la máscara y ve la cara de Tony Stark, y Doom lo mata.',
          en: 'During the battle, Scott Lang dies destroying one of the cannons. Doom turns another on the X-Men’s Earth, which vanishes along with much of the team. Thor receives Odin’s power and comes close to winning, but he hesitates when he unmasks Doom and sees Tony Stark’s face, and Doom kills him.',
        },
        {
          es: 'Cuando chocan los dos últimos universos, Doom sacrifica a James, el hijo de Steve y Peggy, y completa su ritual: nace Battleworld, un mundo hecho con trozos de otros en el que los héroes capturados tienen vidas y recuerdos nuevos. Él lo gobierna como Dios Emperador, con los 4 Fantásticos a su servicio. Steve parece conservar la memoria: es un gladiador al que el público llama «Nómada».',
          en: 'When the last two universes collide, Doom sacrifices James, Steve and Peggy’s son, and completes his ritual: Battleworld is born, a world made from pieces of others where the captured heroes have new lives and memories. He rules it as God Emperor, with the Fantastic Four at his service. Steve seems to have kept his memory: he is a gladiator the crowd calls “Nomad”.',
        },
        {
          es: 'La última imagen antes de los créditos es una nave con el rótulo «Stark Solutions» que se estrella en Battleworld. Dentro va otro Tony Stark, también interpretado por Robert Downey Jr. Algunos medios la cuentan como la primera escena poscréditos, aunque va antes de ellos.',
          en: 'The last image before the credits is a ship marked “Stark Solutions” crashing on Battleworld. Inside is another Tony Stark, also played by Robert Downey Jr. Some outlets count it as the first post-credits scene, although it comes before them.',
        },
      ],
      cameos: [
        {
          quien: { es: 'Tobey Maguire (Spider-Man)', en: 'Tobey Maguire (Spider-Man)' },
          texto: { es: 'Sale al principio: su universo se destruye al chocar con el de los X-Men.', en: 'He appears at the start: his universe is destroyed when it collides with that of the X-Men.' },
        },
        {
          quien: { es: 'Hugh Jackman y Ryan Reynolds (Lobezno y Deadpool)', en: 'Hugh Jackman and Ryan Reynolds (Wolverine and Deadpool)' },
          texto: { es: 'Están con los X-Men al principio y más tarde entre los prisioneros de Doom.', en: 'They are with the X-Men at the start and later among Doom’s prisoners.' },
        },
        {
          quien: { es: 'Tom Holland (Spider-Man)', en: 'Tom Holland (Spider-Man)' },
          texto: { es: 'Es uno de los héroes que Doom tiene cautivos.', en: 'He is one of the heroes Doom is holding captive.' },
        },
        {
          quien: { es: 'Elizabeth Olsen (Bruja Escarlata)', en: 'Elizabeth Olsen (Scarlet Witch)' },
          texto: { es: 'También está entre los cautivos.', en: 'She is also among the captives.' },
        },
        {
          quien: { es: 'Benedict Cumberbatch, Benedict Wong, Brie Larson y Mark Ruffalo', en: 'Benedict Cumberbatch, Benedict Wong, Brie Larson and Mark Ruffalo' },
          texto: { es: 'Doctor Strange, Wong, Capitana Marvel y Hulk se ven un momento entre los prisioneros.', en: 'Doctor Strange, Wong, Captain Marvel and Hulk are briefly seen among the prisoners.' },
        },
      ],
      // Hailee Steinfeld e Iman Vellani: solo las lista TMDB, así que no se cuentan arriba
      sorpresas: [
        'Tobey Maguire',
        'Hugh Jackman',
        'Ryan Reynolds',
        'Tom Holland',
        'Elizabeth Olsen',
        'Benedict Cumberbatch',
        'Benedict Wong',
        'Brie Larson',
        'Mark Ruffalo',
        'Hailee Steinfeld',
        'Iman Vellani',
      ],
      significado: [
        {
          es: 'Vengadores: Secret Wars, que llega el 17 de diciembre de 2027, empieza donde acaba esta: en Battleworld. Es el mismo escenario del cómic Secret Wars de 2015, de Jonathan Hickman y Esad Ribić, en el que Doom también gobierna como un dios un mundo hecho con restos de otros.',
          en: 'Avengers: Secret Wars, out on December 17, 2027, picks up where this one ends: on Battleworld. It is the same setting as the 2015 Secret Wars comic by Jonathan Hickman and Esad Ribić, in which Doom also rules like a god over a world made from the remains of others.',
        },
        {
          es: 'En ese cómic, un grupo de supervivientes recuerda el multiverso y se rebela contra Doom. Por eso muchos medios creen que Steve, que parece acordarse de todo, tendrá ese papel, y que el otro Tony Stark acabará frente a un Doom con su misma cara. Marvel no lo ha confirmado.',
          en: 'In that comic, a group of survivors remembers the multiverse and rebels against Doom. That is why many outlets expect Steve, who seems to remember everything, to take on that role, and the other Tony Stark to end up facing a Doom with his own face. Marvel hasn’t confirmed it.',
        },
      ],
      fuentes: [
        { nombre: 'TheWrap, final explicado', url: 'https://www.thewrap.com/creative-content/movies/avengers-doomsday-ending-explained-secret-wars/' },
        { nombre: 'Looper, final explicado', url: 'https://www.looper.com/2348737/avengers-doomsday-ending-explained-doctor-doom-battleworld-tony-stark/' },
        { nombre: 'ComicBookMovie, final explicado', url: 'https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsday-ending-explained-doctor-dooms-plan-the-final-incursion-and-what-happens-next-a231542' },
        { nombre: 'Inverse, final explicado', url: 'https://www.inverse.com/entertainment/avengers-doomsday-ending-explained-secret-wars' },
        { nombre: 'SYFY WIRE, el final y Secret Wars', url: 'https://www.syfy.com/syfy-wire/what-avengers-doomsdays-ending-means-ahead-of-avengers-secret-wars' },
        { nombre: 'Kotaku, la escena poscréditos', url: 'https://kotaku.com/avengers-doomsday-post-credits-scene-infinity-vision-2001010455' },
        { nombre: '3DJuegos, final explicado', url: 'https://www.3djuegos.com/tv-series/noticias/final-vengadores-doomsday-explicado-que-ha-pasado-multiverso-que-sus-escenas-poscreditos-mejor-pista-que-nos-espera' },
        { nombre: 'Complex, la escena poscréditos', url: 'https://complex.com/pop-culture/a/backwoodsaltar/avengers-doomsday-post-credit-scene' },
      ],
    },
    fuentes: [
      { nombre: 'Wikipedia (en), «Avengers: Doomsday»', url: 'https://en.wikipedia.org/wiki/Avengers:_Doomsday' },
      { nombre: 'Disney+, reparto y personajes', url: 'https://www.disneyplus.com/explore/articles/avengers-doomsday-cast-characters' },
      { nombre: 'Disney España (prensa), preventa', url: 'https://prensa.disney.es/noticias/vengadores:doomsdaysuperalas90.000entradasvendidasenlasprimeras48horasdepreventaenespa%C3%B1a' },
      { nombre: 'Que.es, estreno adelantado en España', url: 'https://www.que.es/2026/10/04/vengadores-doomsday-estreno-espana/' },
      { nombre: 'ComicBookMovie, clasificación y duración según la BBFC', url: 'https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsday-bbfc-rating-and-runtime-revealed-as-first-footage-preview-details-surface-a231306' },
      { nombre: 'Kotaku, la escena poscréditos en las salas Infinity Vision', url: 'https://kotaku.com/avengers-doomsday-post-credits-scene-infinity-vision-2001010455' },
      { nombre: 'Empire, estreno en Reino Unido', url: 'https://www.empireonline.com/movies/news/avengers-doomsday-officially-sets-earlier-uk-cinema-release/' },
      { nombre: 'Que.es, visualizaciones del tráiler final', url: 'https://www.que.es/2026/11/28/vengadores-doomsday-trailer-record-visitas/' },
      { nombre: 'Axios, Infinity Vision', url: 'https://www.axios.com/2026/07/20/avengers-doomsday-trailer-marvel-infinity-vision' },
      { nombre: 'TMDB, vídeos oficiales', url: 'https://www.themoviedb.org/movie/1003596/videos' },
    ],
  },
};

/** Especial de un estreno por id de TMDB. */
export const especialDe = (id?: number) => (id ? ESPECIALES[id] : undefined);
