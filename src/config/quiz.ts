/**
 * Cuestionarios escritos a mano para los grandes estrenos (pasatiempo «¿Llegas preparado a…?», JuegoQuiz.astro).
 * Sin spoilers del estreno: las preguntas tratan de lo que ya se ha visto y de lo anunciado oficialmente.
 * `buena` es la posición de la respuesta correcta en `opciones` (el juego las baraja). `ficha` enlaza la explicación.
 */
export interface PreguntaQuiz {
  es: { p: string; opciones: string[]; explica: string };
  en: { p: string; opciones: string[]; explica: string };
  buena: number;
  /** Ficha (id) o dirección española con la respuesta */
  ficha: string;
}

export const QUIZ_DOOMSDAY: PreguntaQuiz[] = [
  {
    es: {
      p: '¿Quién se queda a vivir en el pasado al final de Vengadores: Endgame?',
      opciones: ['Steve Rogers', 'Bucky Barnes', 'Sam Wilson', 'Thor'],
      explica: 'Steve devuelve las Gemas del Infinito y se queda en los años cuarenta con Peggy Carter. Vuelve, ya anciano, para despedirse.',
    },
    en: {
      p: 'Who stays behind to live in the past at the end of Avengers: Endgame?',
      opciones: ['Steve Rogers', 'Bucky Barnes', 'Sam Wilson', 'Thor'],
      explica: 'Steve returns the Infinity Stones and stays in the forties with Peggy Carter. He comes back, now old, to say goodbye.',
    },
    buena: 0,
    ficha: 'vengadores-endgame',
  },
  {
    es: {
      p: '¿A quién le da Steve Rogers su escudo al final de Endgame?',
      opciones: ['Bucky Barnes', 'Sam Wilson', 'Scott Lang', 'Peter Parker'],
      explica: 'Se lo da a Sam Wilson, que acaba aceptando ser el nuevo Capitán América.',
    },
    en: {
      p: 'Who does Steve Rogers give his shield to at the end of Endgame?',
      opciones: ['Bucky Barnes', 'Sam Wilson', 'Scott Lang', 'Peter Parker'],
      explica: 'He gives it to Sam Wilson, who eventually accepts becoming the new Captain America.',
    },
    buena: 1,
    ficha: 'vengadores-endgame',
  },
  {
    es: {
      p: '¿Quién interpreta a Doctor Doom en Vengadores: Doomsday?',
      opciones: ['Pedro Pascal', 'Robert Downey Jr.', 'Benedict Cumberbatch', 'Jonathan Majors'],
      explica: 'Robert Downey Jr., el Iron Man de 2008 a 2019. Marvel lo anunció en la Comic-Con de San Diego de 2024.',
    },
    en: {
      p: 'Who plays Doctor Doom in Avengers: Doomsday?',
      opciones: ['Pedro Pascal', 'Robert Downey Jr.', 'Benedict Cumberbatch', 'Jonathan Majors'],
      explica: 'Robert Downey Jr., Iron Man from 2008 to 2019. Marvel announced it at San Diego Comic-Con 2024.',
    },
    buena: 1,
    ficha: '/marvel/personajes/doctor-doom/',
  },
  {
    es: {
      p: '¿En qué película se ve por primera vez a Doctor Doom en el Universo Marvel, aunque sin mostrarle la cara?',
      opciones: ['Thunderbolts*', 'Deadpool & Wolverine', 'Los Cuatro Fantásticos: Primeros pasos', 'Capitán América: Brave New World'],
      explica: 'En la escena poscréditos de Los Cuatro Fantásticos: Primeros pasos, de 2025.',
    },
    en: {
      p: 'In which film does Doctor Doom first appear in the Marvel Cinematic Universe, without showing his face?',
      opciones: ['Thunderbolts*', 'Deadpool & Wolverine', 'The Fantastic Four: First Steps', 'Captain America: Brave New World'],
      explica: 'In the post-credits scene of The Fantastic Four: First Steps, from 2025.',
    },
    buena: 2,
    ficha: 'los-cuatro-fantasticos-primeros-pasos',
  },
  {
    es: {
      p: '¿Qué actor es Reed Richards, Mr. Fantástico, en Los Cuatro Fantásticos: Primeros pasos?',
      opciones: ['Miles Teller', 'Ioan Gruffudd', 'Pedro Pascal', 'John Krasinski'],
      explica: 'Pedro Pascal. Ioan Gruffudd fue Reed en 2005, Miles Teller en 2015 y John Krasinski hizo una versión breve en otra película del multiverso.',
    },
    en: {
      p: 'Which actor plays Reed Richards, Mister Fantastic, in The Fantastic Four: First Steps?',
      opciones: ['Miles Teller', 'Ioan Gruffudd', 'Pedro Pascal', 'John Krasinski'],
      explica: 'Pedro Pascal. Ioan Gruffudd played Reed in 2005, Miles Teller in 2015, and John Krasinski played a brief version in another multiverse film.',
    },
    buena: 2,
    ficha: 'los-cuatro-fantasticos-primeros-pasos',
  },
  {
    es: {
      p: '¿Con qué nombre presenta Valentina al equipo de Yelena al final de Thunderbolts*?',
      opciones: ['Los Jóvenes Vengadores', 'Los Nuevos Vengadores', 'Los Defensores', 'Los Illuminati'],
      explica: 'Como los Nuevos Vengadores, y con ese nombre llegan a Doomsday.',
    },
    en: {
      p: 'What name does Valentina give Yelena’s team at the end of Thunderbolts*?',
      opciones: ['The Young Avengers', 'The New Avengers', 'The Defenders', 'The Illuminati'],
      explica: 'The New Avengers, the name they carry into Doomsday.',
    },
    buena: 1,
    ficha: 'thunderbolts',
  },
  {
    es: {
      p: '¿Quién se convierte en la nueva Black Panther en Black Panther: Wakanda Forever?',
      opciones: ['Okoye', 'Nakia', 'Shuri', 'Ramonda'],
      explica: 'Shuri, la hermana de T’Challa. Letitia Wright vuelve al papel en Doomsday.',
    },
    en: {
      p: 'Who becomes the new Black Panther in Black Panther: Wakanda Forever?',
      opciones: ['Okoye', 'Nakia', 'Shuri', 'Ramonda'],
      explica: 'Shuri, T’Challa’s sister. Letitia Wright returns to the role in Doomsday.',
    },
    buena: 2,
    ficha: 'black-panther-wakanda-forever',
  },
  {
    es: {
      p: '¿Qué reino submarino gobierna Namor en Wakanda Forever?',
      opciones: ['La Atlántida', 'Talokan', 'Lemuria', 'Latveria'],
      explica: 'Talokan, inspirado en la cultura maya. Latveria es el país de Doctor Doom.',
    },
    en: {
      p: 'Which undersea kingdom does Namor rule in Wakanda Forever?',
      opciones: ['Atlantis', 'Talokan', 'Lemuria', 'Latveria'],
      explica: 'Talokan, inspired by Maya culture. Latveria is Doctor Doom’s country.',
    },
    buena: 1,
    ficha: 'black-panther-wakanda-forever',
  },
  {
    es: {
      p: '¿En qué película se estrena el Gambito de Channing Tatum?',
      opciones: ['X-Men orígenes: Lobezno', 'Deadpool 2', 'Logan', 'Deadpool & Wolverine'],
      explica: 'En Deadpool & Wolverine, de 2024. En X-Men orígenes: Lobezno, Gambito era Taylor Kitsch.',
    },
    en: {
      p: 'In which film does Channing Tatum’s Gambit debut?',
      opciones: ['X-Men Origins: Wolverine', 'Deadpool 2', 'Logan', 'Deadpool & Wolverine'],
      explica: 'In Deadpool & Wolverine, from 2024. In X-Men Origins: Wolverine, Gambit was played by Taylor Kitsch.',
    },
    buena: 3,
    ficha: 'deadpool-y-wolverine',
  },
  {
    es: {
      p: '¿Qué otras dos películas de los Vengadores dirigieron Anthony y Joe Russo, los directores de Doomsday?',
      opciones: ['Los Vengadores y La era de Ultrón', 'Infinity War y Endgame', 'La era de Ultrón e Infinity War', 'Los Vengadores y Endgame'],
      explica: 'Infinity War (2018) y Endgame (2019). Antes habían dirigido El soldado de invierno y Civil War.',
    },
    en: {
      p: 'Which two other Avengers films did Anthony and Joe Russo, Doomsday’s directors, make?',
      opciones: ['The Avengers and Age of Ultron', 'Infinity War and Endgame', 'Age of Ultron and Infinity War', 'The Avengers and Endgame'],
      explica: 'Infinity War (2018) and Endgame (2019). Before that they directed The Winter Soldier and Civil War.',
    },
    buena: 1,
    ficha: 'vengadores-infinity-war',
  },
];
