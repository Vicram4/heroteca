# Heroteca

**Enciclopedia personal de películas, series y animación de Marvel y DC, construida a partir de un archivo real de documentos Word y PowerPoint.**

🔗 **[heroteca.vercel.app](https://heroteca.vercel.app)** · versión en inglés: **[heroteca.vercel.app/en/](https://heroteca.vercel.app/en/)**

![Portada de Heroteca: elección de universo](docs/capturas/portada.jpg)

Proyecto de fans, sin ánimo de lucro y no oficial.

---

## Qué es

Heroteca nace de un archivo personal: años de colección de superhéroes catalogada en documentos de Word y PowerPoint:
- fichas técnicas;
- índices numerados;
- estanterías con carátulas;
- y, para las series de DC, un orden de visionado **capítulo a capítulo** que alterna Arrow, Flash, Supergirl y Legends.

La web convierte ese archivo en algo navegable y respeta **su propia organización**: no la de una base de datos genérica. Así:
- en Marvel se mantiene su numeración cronológica del UMC (001-100);
- en DC, la estructura de carpetas del disco duro donde está la colección.

## Características

- **497 fichas** (248 de Marvel, 249 de DC), **180 personajes**, **42 sagas y agrupaciones**.
- **Estanterías** con la numeración original y orden alternable (historia o estreno), leyenda de colores y **vista de lista** compacta; en móvil, los filtros se agrupan en un botón.
- **Orden por carpetas** para las series de DC (Pre-Crossover, Crossover…), con páginas que muestran el orden de visionado capítulo a capítulo entre varias series.
- **Cuatro órdenes** en cada estantería: el de la colección (historia o carpetas), estreno, más recientes y mejor valoradas.
- **Filtros** por tipo, década, personaje y saga; **búsqueda instantánea** (atajo `/`) que también encuentra títulos originales y alternativos.
- **Fichas completas**: datos del archivo original, completados con sinopsis, reparto, carteles y tráileres de TMDB. Cada dato de TMDB queda marcado. La imagen principal es el cartel oficial y cada ficha muestra también la carátula de la edición de la colección.
- **Preguntas rápidas**: cada ficha responde a las dudas típicas de los buscadores (dónde verla, cuánto dura, si tiene escena poscréditos, en qué orden va, qué ver antes, cuándo transcurre y cuándo se estrenó), solo cuando el dato se conoce.
- **«Si te gustó…»**: cada ficha propone hasta 6 títulos parecidos del mismo universo, puntuados por personajes en común (pesados por rareza), saga, dirección, formato y géneros, con el motivo a la vista.
- **Banda sonora**: compositor en la ficha técnica, álbum de la banda sonora (y de la partitura) para escuchar en la propia ficha con Apple Music o abrir en Spotify y YouTube Music, y las canciones conocidas que suenan en títulos como Guardianes de la Galaxia o Deadpool.
- **Dónde ver**: plataformas de suscripción, alquiler y compra de cada título (España y México en la versión española,
  EE. UU. en la inglesa), con datos de JustWatch que se **actualizan solos cada semana**. Además, una página por
  plataforma (Disney+, HBO Max, Netflix y Prime Video) con todo lo que incluye su suscripción (`/donde-ver/`).
- **Pasatiempos**: doce juegos, once hechos con los datos de la colección y un test para un gran estreno («¿Llegas
  preparado a Doomsday?», preguntas escritas a mano sin spoilers), entre ellos Heroedle (un personaje al día), trivia
  diaria, conecta a los actores, bingo de maratón, cartel pixelado y ¿qué héroe eres? Seis de ellos tienen botón «Compartir
  resultado» (en el móvil abre el menú de compartir del teléfono; en el ordenador copia el texto). Cada juego explica
  «Cómo se juega» y enlaza a otros cuatro, con títulos pensados para buscadores.
- **Noticias** de Marvel y DC recogidas cada día de medios especializados (RSS), clasificadas por universo y con
  enlace a la fuente original.
- **Aviso semanal**: cada lunes, si hay estrenos anunciados, cambios de fecha, títulos estrenados que faltan en la
  colección o cambios en plataformas, GitHub Actions publica un resumen como issue y llega por correo.
- **Novedades**: lo recién estrenado en cines y lo que llega a cada plataforma (o se va de ella) semana a semana, en España y en EE. UU., con filtros por plataforma y universo, y un bloque en la portada.
- **Próximamente**: calendario con página propia para cada estreno (cuenta atrás, sinopsis, tráiler oficial una cuenta atrás que otras webs pueden insertar con un `<iframe>` y un **calendario .ics** al que suscribirse para recibir los avisos de estreno) de los próximos títulos de Marvel y DC (películas, series y temporadas nuevas) y de las
  series en emisión, con cuenta atrás y filtro por universo. Datos de TMDB que se **actualizan solos cada semana**.
  Las películas responden a «cuándo se estrena», «cuánto dura» y «¿tiene escenas poscréditos?», y hay una página de
  estrenos por mes (`/estrenos/diciembre-2026/`) y otra por año (`/estrenos/2027/`, de 1966 a 2028), que junta lo ya
  estrenado de la colección con lo que viene.
- **Títulos de Latinoamérica**: 165 fichas muestran también el título con el que se estrenaron allí («En
  Latinoamérica: Guasón») y se encuentran por él en el buscador.
- **Especiales de gran estreno** (el primero, Vengadores: Doomsday): en su página de Próximamente, todo lo que se
  sabe con fuentes y fecha de revisión, lo que no está confirmado dicho como tal, **fechas de estreno por país**
  (España, Latinoamérica, EE. UU. y Reino Unido), quién es quién en el reparto enlazado a actores y personajes,
  tráileres oficiales, cuándo llega a la plataforma y qué viene después. Las fichas de lo que lleva al estreno lo
  anuncian, y el día del estreno se publica una página de **final explicado y escenas poscréditos** con avisos de
  spoiler. Un script (`scripts/comprobar_estreno.mjs`) dice qué falta ese día. Cada estreno tiene además su **imagen
  para compartir**, generada al compilar.
- **¿Qué veo?**: encuesta de 7 preguntas (universo, tiempo, tono, imagen real o animación, plataformas, personaje
  favorito y nivel) que recomienda títulos con la nota de TMDB, la calificación por edades y lo que ya has visto.
  Funciona entera en el navegador.
- **Wiki** de Marvel y DC: textos originales en los dos idiomas sobre personajes, equipos, lugares, objetos y conceptos, con cada versión de pantalla por separado y los giros ocultos como spoiler. Son 273 textos: los 180 personajes y 93 entradas más (47 de Marvel, 46 de DC), con filtro por tipo y por texto en su índice y enlaces desde cada ficha relacionada.
- **Actores y actrices**: página para cada intérprete con al menos tres obras en la colección (287), con foto,
  todos sus papeles agrupados por obra y sus personajes, un resumen de su carrera en la colección, nacimiento,
  biografía de TMDB y con quién ha coincidido más; los nombres del reparto de cada ficha enlazan a ella. Los
  cameos van aparte, ocultos como spoiler, y no generan páginas nuevas.
- **Evolución de cada personaje**: línea de tiempo con quién lo ha interpretado y cuándo, separando imagen real y
  animación, generada a partir del reparto de cada ficha y de los cameos filtrados de TMDB.
- **Estadísticas**: horas para verlo todo, maratón del UMC, horas por sección, estrenos por década, personajes y
  actores que más aparecen y récords, con gráficos accesibles (leyenda, tabla de datos y colores comprobados para
  daltonismo en modo claro y oscuro).
- **Rankings**: títulos por nota de TMDB con filtros de universo, tipo y década (cada serie cuenta una vez, con la
  media de sus temporadas) y los actores y villanos con más apariciones.
- **Escenas poscréditos**: qué títulos tienen escena durante o después de los créditos, sin spoilers, con filtros por
  universo y momento.
- **Planificador de maratones**: calcula las horas de una sección, saga o lista propia y las reparte en sesiones con
  descansos, partiendo las temporadas entre capítulos. El plan viaja en el enlace, sin servidor.
- **Instalable** como aplicación en el móvil o el ordenador (manifiesto web con iconos propios).
- **Mi progreso**: marca lo que has visto desde cada ficha; las estanterías y guías lo señalan, se puede filtrar
  por «sin ver» y la página `/mi-progreso/` muestra el avance por sección y el siguiente título. Se guarda solo en el
  navegador (sin cuentas), con el día en que marcaste cada título y copia de seguridad descargable.
- **Mi año en Heroteca**: resumen anual al estilo Wrapped (`/mi-ano/`): títulos, horas, mes más intenso, racha y
  personaje más visto, calculado en el navegador con las fechas guardadas, sin enviar nada a ningún servidor.
- **Línea temporal del UMC**: cada título en el año en que transcurre (cronología oficial), con el dato en cada ficha.
- **Guías de visionado**: «Por dónde empezar» (rutas para quien no ha visto nada, en Marvel y en DC), «Qué ver antes de Vengadores: Doomsday» (enlazada desde su página de Próximamente), orden del UMC (cronológico y de estreno, con un gráfico que compara cuánto cambia cada
  título entre los dos órdenes), películas de DC y Arrowverso capítulo a capítulo. Además, **«Todas las películas de X en orden»**
  para Spider-Man, X-Men, los 4 Fantásticos, Blade, el Castigador, Hulk, Venom (universo Spider-Man de Sony), Batman,
  Superman, Wonder Woman, Flash y el Joker: orden de
  estreno, orden cronológico versión a versión, la animación aparte, dónde ver cada película y preguntas rápidas. Cada
  ficha de esas películas y cada página de personaje enlaza a su guía.
- **Series completas** (`/dc/series/lucifer/`, en inglés `/en/dc/series/lucifer/`): una página por cada serie con más
  de una temporada (32), con una tabla de temporadas (año, capítulos, duración y dónde ver), los totales y preguntas
  rápidas. Cada ficha de temporada enlaza a ella con «Toda la serie →».
- **Bilingüe (español e inglés)**: interfaz, datos (títulos, sinopsis, capítulos y carteles en inglés) y direcciones
  traducidas (`/en/marvel/captain-america-the-first-avenger/`), con `hreflang` para los buscadores.
- **Spoilers ocultos** hasta pulsarlos, aviso de escenas post-créditos y "ver antes / ver después".
- **Videojuegos**: unos 400 juegos de Marvel y DC, de 1979 a hoy (y los anunciados, también en Próximamente), en una
  página general (`/videojuegos/`) y en una pestaña de cada universo, con filtros por universo, plataforma, década, saga,
  personaje y grupo. Cada personaje y cada grupo de la Wiki tienen sus juegos (con filtros si son muchos), y las películas
  y series enlazan con los juegos basados en ellas. Cada ficha tiene tráiler (si existe) y sus ediciones especiales:
  coleccionista, deluxe, del año, remasterizadas… Cada ficha tiene sinopsis propia, plataformas, estudio, valoración,
  tráiler, capturas, personajes enlazados y **dónde jugar hoy**: precios de PC en tiendas oficiales (IsThereAnyDeal, en euros
  y en dólares) y enlaces a PlayStation Store, Xbox y eShop. Se puede marcar cada juego como «jugado». Los datos
  vienen de IGDB y se actualizan cada semana. El hueco para enlaces de afiliado está preparado, pero apagado.
- **Cómics**: 83 cómics clave de Marvel y DC (sagas, etapas, eventos y novelas gráficas) en una página general
  (`/comics/`) y en una pestaña de cada universo, con filtros por universo, tipo, década, personaje, grupo y si tienen
  película o serie. Cada ficha tiene sinopsis propia, por qué importa, autores, **ediciones en España** (la recomendada
  primero y las anteriores) y las películas y series que inspiró; esas fichas muestran a su vez «Basada en el cómic».
  Once **rutas de lectura** ordenadas (`/comics/rutas-de-lectura/`) con anterior y siguiente en cada ficha. Se puede marcar
  cada cómic como «leído». Sin portadas (sus derechos son de las editoriales). Cada semana se buscan solas en el
  Grand Comics Database ediciones españolas nuevas de cada cómic, que aparecen en su ficha marcadas «GCD». Cada ficha
  muestra también el precio de portada original en EE. UU. de su primer número (Metron) y enlaza a su **precio de reventa**
  de hoy: ventas terminadas en eBay y ediciones españolas en Todocolección (enlaces de afiliado preparados, pero apagados).
- **Modo claro y oscuro** (sigue al sistema y recuerda la elección), adaptada a móvil; las estanterías recuerdan
  los filtros al volver desde una ficha.

| | |
|---|---|
| ![Series de DC ordenadas por carpetas](docs/capturas/dc-series-carpetas.jpg) | ![Orden capítulo a capítulo de un Crossover](docs/capturas/dc-orden-crossover.jpg) |
| ![Ficha de una película](docs/capturas/ficha.jpg) | ![Estantería del UMC en modo claro](docs/capturas/marvel-umc-claro.jpg) |
| ![Recomendaciones del test «¿Qué veo?»](docs/capturas/que-veo.jpg) | ![Estantería con los títulos vistos marcados (Mi progreso)](docs/capturas/mi-progreso.jpg) |
| ![Gráfico cronológico frente a estreno del UMC](docs/capturas/cronologico-estreno.jpg) | ![Estadísticas de la colección](docs/capturas/estadisticas.jpg) |
| ![Página de un actor con sus papeles](docs/capturas/actor.jpg) | |

## Cómo está hecha

### Del documento a la web

```
Word / PowerPoint ──► scripts de Python ──► Markdown + YAML ──► Astro ──► HTML estático
  (archivo original)   (extracción y           (contenido/,          (validación
                        emparejado con TMDB)     revisable a mano)     con Zod)
```

1. **Extracción.** Los scripts leen las copias de los documentos con `python-docx` y `python-pptx`. Recogen tablas, cuadros de texto, carátulas e incluso la **calidad de cada copia**, que en los originales es una imagen (insignias 720p, 1080p, 4K, AVI) y se identifica por su huella SHA-1.
2. **Emparejado con TMDB.** Cada título se busca en TMDB y se acepta con un umbral de confianza. Los casos dudosos van a una lista de revisión y a un archivo de correcciones manuales.
3. **Contenido.** Cada ficha es un archivo Markdown con cabecera YAML, legible y editable a mano. Astro valida todo con esquemas Zod y comprobaciones de integridad: referencias rotas, números duplicados, secciones inexistentes. Si un dato está mal, la compilación falla e indica el archivo y el campo.
4. **Compilación.** TMDB solo se consulta al sincronizar, nunca desde el navegador. Los datos se guardan en un JSON compacto dentro del repositorio, así que la web publicada no necesita claves ni hace llamadas externas. Las faltas de los textos de TMDB se corrigen al compilar con `datos/correcciones-tmdb.json`, de modo que no se pierden al sincronizar.
5. **Actualización semanal.** Una tarea de GitHub Actions pide cada lunes los datos de «dónde ver» y los sube al repositorio; Vercel vuelve a publicar la web sola. La clave de TMDB está guardada como secreto de GitHub, nunca en el código.

### Dos idiomas sin duplicar páginas

Cada página vive una sola vez en `src/pages/[...idioma]/` y genera su versión española y la inglesa. Los textos fijos
están en un diccionario (`src/i18n/textos.ts`) y los datos en inglés salen de TMDB. Las direcciones inglesas se
**calculan a partir de los datos** (`src/i18n/rutas.ts`: título inglés de cada ficha, `idEn` de las secciones,
`nombreEn` de personajes y sagas), así que no hay ninguna tabla que mantener. En el código los enlaces se escriben
en español y una integración de Astro los traduce al compilar las páginas inglesas.

### Decisiones

- **Los documentos mandan.** TMDB solo rellena lo que falta y nunca sobrescribe. Las erratas evidentes se corrigen dejando una nota con el texto original.
- **Web 100 % estática** (Astro, sin framework de cliente). Unas pocas islas de JavaScript sin dependencias: buscador, filtros, tema, spoilers y las fachadas del tráiler y del reproductor de la banda sonora. El tráiler usa `youtube-nocookie` y, como el reproductor de Apple Music, solo se carga al pulsar.
- **Preparada para crecer.** Añadir un universo nuevo es crear un archivo YAML; las rutas, la navegación y la portada se generan solas.
- **Coste cero.** Vercel (plan gratuito), TMDB (API gratuita), GitHub Actions, Cloudflare Web Analytics (estadísticas sin cookies), IndexNow (aviso diario de páginas nuevas o modificadas a Bing y otros buscadores), tipografías autoalojadas con Fontsource.

### Seguridad

- Sin servidor, base de datos, cuentas ni formularios: no hay nada que atacar en la web publicada.
- Política de contenido (CSP) por página con la huella de cada script, generada al compilar. La compilación falla si aparece un origen no declarado, un enlace `javascript:` o un manejador en el HTML.
- Cabeceras de seguridad en `vercel.json`, contenido de terceros (RSS, TMDB, IGDB) limpiado al recogerlo y al pintarlo.
- Dependencias sin scripts de instalación, con huella y revisadas cada semana; acciones de GitHub fijadas por su huella y con los permisos justos.
- Para avisar de un fallo: [`SECURITY.md`](SECURITY.md).

### Tecnología

**Astro 7** · TypeScript · Content Collections + Zod · CSS sin frameworks · **Python** (python-docx, python-pptx, PyMuPDF, Pillow) · API de **TMDB** y datos de **JustWatch** · GitHub Actions · Vercel

### Calidad

| Lighthouse | Puntuación |
|---|---|
| Accesibilidad | 100 |
| SEO | 100 |
| Buenas prácticas | 100 |
| Rendimiento | 90–99 |

- Contraste AA en ambos modos, navegación por teclado y foco visible, respeto a `prefers-reduced-motion`.
- Datos estructurados schema.org (`WebSite`, `Movie`, `TVSeries`, `TVSeason`, `VideoObject` de los tráileres, `ItemList`, `BreadcrumbList`), mapa del sitio con fecha real de modificación (`lastmod`) y `hreflang`.
- Comprobación de los ~47.000 enlaces internos y de las 1.340 parejas de idioma en cada cambio importante.

## Estructura

```
contenido/   Fichas, personajes, sagas, universos, videojuegos, cómics y órdenes de visionado (Markdown + YAML)
datos/       Datos de TMDB ya procesados y correcciones manuales
scripts/     Extracción de documentos, emparejado con TMDB y generación de fichas (Python)
src/         Web en Astro: páginas, componentes, esquema, lógica de orden e idiomas (src/i18n)
.github/     Tareas automáticas: datos semanales, noticias, aviso a buscadores y revisión de seguridad
docs/        Manual de uso y capturas
```

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # genera la web y valida todos los datos
```

El manual completo (añadir fichas, regenerar desde los documentos, sincronizar TMDB) está en [`docs/MANUAL.md`](docs/MANUAL.md).

## Créditos y aviso legal

Hecho por [Víctor Ramos](https://victorramos.vercel.app/es).

Proyecto de fans sin ánimo de lucro y no oficial. No tiene relación con Marvel, DC, Disney ni Warner Bros.
Todos los personajes y marcas pertenecen a sus respectivos propietarios.

Datos de videojuegos: [IGDB.com](https://www.igdb.com). Precios de PC: [IsThereAnyDeal](https://isthereanydeal.com).
Datos de series de cómics: [Grand Comics Database](https://www.comics.org); precios de portada: [Metron](https://metron.cloud) (ambos [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)).

<img src="public/tmdb.svg" alt="TMDB" height="14"> This website uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB.
