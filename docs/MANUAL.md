# Heroteca · Manual de uso

Enciclopedia personal de películas, series, animación y especiales de superhéroes de Marvel y DC.
Es un proyecto de fans, sin ánimo de lucro y no oficial.

Está hecha con [Astro](https://astro.build) (web 100 % estática) y se publica en Vercel.

## Puesta en marcha

```bash
npm install
npm run dev      # servidor local en http://localhost:4321 (se actualiza al guardar)
npm run build    # genera la web en dist/ y valida todos los datos
npm run preview  # sirve la web ya generada, igual que en Vercel
npm run check    # revisa los tipos del código
```

Para ver la web en tu ordenador: abre una terminal en la carpeta del proyecto, escribe `npm run dev`
y abre http://localhost:4321 en el navegador.

## Cambiar el nombre o el lema

Edita [`src/config/site.ts`](../src/config/site.ts). Se actualizan en toda la web.

## Cambiar el autor o el portfolio

Edita `autor` en [`src/config/site.ts`](../src/config/site.ts): el nombre y la dirección del portfolio en cada idioma.
Se actualizan el pie de todas las páginas, la sección «Quién hay detrás» de «Acerca de» y los datos para buscadores de
la portada.

## Dónde están los datos

```
contenido/
  universos/<id>.yaml               Marvel, DC, Otros… con sus secciones (UMC, Pre-UMC, Animación…)
  sagas/<universo>/<id>.yaml        "Relacionadas": Spider-Man, X-Men, 4 Fantásticos…
  personajes/<universo>/<id>.md
  titulos/<universo>/<id>/index.md  una ficha (película, temporada, One-Shot…) con sus imágenes al lado
  videojuegos/<universo>/<id>.yaml  un videojuego (ver «Videojuegos»)
  comics/<universo>/<id>.yaml       un cómic clave (ver «Cómics»)
```

- El **id** de cada ficha es el **nombre de su carpeta** (`capitan-america-el-primer-vengador`).
  Usa solo minúsculas, números y guiones. El id también forma la URL.
- También vale un archivo suelto (`titulos/marvel/mi-pelicula.md`) si la ficha no tiene imágenes.
- Las subcarpetas `marvel/` y `dc/` solo sirven para ordenar. Lo que cuenta es el campo `universo`.
- Para hacer referencia a otra entrada (una saga, un personaje, otra ficha), escribe su id.

## Añadir o editar una ficha

1. Crea la carpeta `contenido/titulos/marvel/mi-pelicula/` con un `index.md` dentro (puedes copiar uno existente).
2. Pon las imágenes en la misma carpeta (`portada.jpg`, `contraportada.jpg`…).
3. Rellena los datos entre las líneas `---`. Debajo puedes escribir texto libre en Markdown.
4. Ejecuta `npm run build`. Si algo está mal, el error te dirá qué archivo y qué campo revisar.

### Película

```yaml
---
titulo: "Capitán América: El primer Vengador"   # título en España (obligatorio)
tituloOriginal: "Captain America: The First Avenger"
otrosTitulos: []               # otros títulos que también encontrará el buscador
tipo: pelicula                 # pelicula | serie | one-shot | especial | corto | documental
animada: false                 # true si es de animación
universo: marvel
seccion: umc                   # umc | pre-umc | animacion (las de contenido/universos/marvel.yaml)
numero: 1                      # tu número: en UMC el cronológico, en Pre-UMC el de estreno
paginaArchivador: 1            # página de tu Archivador ROJO
calidad: [1080p, 4k]           # 720p | 1080p | 4k | webm
anio: 2011                     # obligatorio
nacionalidad: E.E.U.U.
duracion: 125                  # minutos
direccion: Joe Johnston        # uno o varios: [Nombre 1, Nombre 2]
guion: Christopher Markus
musica: Alan Silvestri          # compositor; si falta, el de TMDB
productora: MARVEL Studios
distribuidora: Paramount Pictures
argumento: |
  Texto del argumento. Deja una línea en blanco
  para separar párrafos.
reparto:
  - { actor: Chris Evans, personaje: Steve Rogers / Capitán América }
sagas: []                      # ids de "Relacionadas"
imagenes:
  - { src: ./portada.jpg, rol: portada }
  - { src: ./contraportada.jpg, rol: contraportada }
trailer: JerVrbLldXw           # id de YouTube
canciones:                     # canciones conocidas que suenan (no la partitura); momento y momentoEn son opcionales
  - { titulo: "Back in Black", artista: "AC/DC", momento: "Escena inicial", momentoEn: "Opening scene" }
conexiones:
  verAntes: []
  verDespues: []
  postCreditos:
    - "Texto de la escena (se oculta como spoiler)"
notas: "Cualquier cosa que no encaje en otro campo"
---
```

### Temporada de una serie

Cada temporada es una ficha propia. `serie` agrupa las temporadas de la misma serie.

```yaml
---
titulo: Agentes SHIELD
tipo: serie
universo: marvel
seccion: umc
serie: agentes-shield
temporada: 1
numero: 15
tramos:                        # solo si la temporada está repartida en la cronología
  - { numero: 15, desde: 1x01, hasta: 1x07 }
  - { numero: 18, desde: 1x08, hasta: 1x15 }
  - { numero: 20, desde: 1x16, hasta: 1x22 }
anio: 2013
anioFin: 2014
capitulos:
  - codigo: 1x01
    titulo: Piloto
    argumento: "…"
    direccion: Joss Whedon
    guion: [Joss Whedon, Jed Whedon]
    duracion: 40
---
```

Los datos de TMDB (reparto, carteles, sinopsis…) **solo rellenan los campos vacíos**. Lo que venga de tus documentos o escribas tú siempre tiene prioridad.

## Datos de TMDB (carátulas, sinopsis, reparto, tráileres)

TMDB **solo rellena lo que falta**: si tu ficha tiene argumento, reparto o carátula, se usa lo tuyo.
En la ficha, lo que viene de TMDB se indica con «de TMDB» o con una ᵀ.

Los datos se guardan en `datos/tmdb/marvel.json`, que **sí se sube** a GitHub: la web lo lee al compilar
y nunca contacta con TMDB al publicarse (Vercel no necesita la clave).

Para actualizarlos (por ejemplo, tras añadir fichas nuevas), en tu ordenador:

```bash
.venv/Scripts/python.exe scripts/sincronizar_tmdb.py marvel             # usa lo ya descargado
.venv/Scripts/python.exe scripts/sincronizar_tmdb.py marvel --refrescar # vuelve a pedirlo todo a TMDB
```

Para que una ficha nueva reciba datos de TMDB, añade su id: `tmdb: { id: 12345, tipo: movie }`
(`tipo: tv` para series). El id es el número de la dirección de la ficha en themoviedb.org.

La clave de TMDB va en el archivo `.env` (no se sube a GitHub): `TMDB_API_TOKEN=…`


**Huecos que se rellenan solos o a mano:**
- **Sinopsis traducidas:** si TMDB solo tiene la sinopsis en inglés, se usa la traducción de
  `datos/sinopsis-traducidas.json` (clave = id de la ficha) y la ficha lo indica («Sinopsis de TMDB traducida del inglés»).
  Si TMDB añade la española, manda la de TMDB.
- **Tráileres:** si no hay en español ni en inglés, se busca cualquier tráiler o teaser de YouTube en TMDB. Unas 50 fichas
  (sobre todo animación antigua y cortos) no tienen ninguno en TMDB.
- **Duración de series completas** (sin temporadas detalladas): la media de los capítulos de su primera temporada. Se
  muestra como «capítulos de unos 22 min» y no cuenta en las horas totales de las estadísticas.

## Banda sonora

Cada ficha tiene, si se encuentra, un apartado **Banda sonora** debajo del tráiler, con tres partes:

- **Compositor:** la línea «Música» de la ficha técnica. Sale de TMDB («Original Music Composer»; en las series, los que
  compusieron más capítulos) al ejecutar `scripts/sincronizar_tmdb.py`. Para ponerlo a mano: campo `musica` de la ficha.
  Así está en las series antiguas o de animación que TMDB no tiene (Gotham, Luke Cage, Batman del futuro…).
- **Álbumes:** hasta dos por ficha, la banda sonora y, si sale aparte, la partitura («Partitura»). Cada uno con
  «Escuchar aquí» (el reproductor de Spotify o, si no está allí, el de Apple Music; solo se carga al pulsar) y enlaces a Apple Music, Spotify y
  YouTube Music. Los busca `scripts/sincronizar_bandas_sonoras.py` en la tienda española de Apple (búsqueda pública de
  iTunes, sin clave) y los guarda en `datos/bandas-sonoras.json`:

  ```bash
  .venv/Scripts/python.exe scripts/sincronizar_bandas_sonoras.py              # Marvel y DC; usa lo ya descargado
  .venv/Scripts/python.exe scripts/sincronizar_bandas_sonoras.py dc --solo the-batman,joker   # solo esas fichas
  .venv/Scripts/python.exe scripts/sincronizar_bandas_sonoras.py --refrescar  # vuelve a preguntarlo todo
  ```

  Un álbum se acepta solo si su nombre (sin lo que va entre paréntesis) es el título original de la ficha, dice que es
  banda sonora o partitura y salió cerca del estreno (o más tarde, si el artista es el compositor o el álbum es de esa
  misma temporada). Tarda más de una hora con todas las fichas, porque iTunes admite unas 20 peticiones por minuto; las
  respuestas se guardan en `cache/musica/`. Al terminar deja en `documentos/extraido/bandas-sonoras-revisar.txt` lo
  encontrado y lo que no. Otras reglas: una serie no acepta álbumes de película ni al revés, se descartan videojuegos,
  versiones para piano y homenajes, y si el álbum no es del año del estreno tiene que ser del compositor (salvo los
  recopilatorios de canciones).
- **Resultado (noviembre de 2026):** 212 de 494 fichas tienen álbum. Casi todas las que faltan son animación antigua,
  cortos y series sin álbum publicado, o álbumes que no están en la tienda española (Iron Man, Deadpool, X2, Superman
  de 1978…: el reproductor no funcionaría en España). En las fichas sin álbum pero con compositor, el apartado ofrece
  buscar «<título original> soundtrack» en Apple Music, Spotify y YouTube Music.
- **Correcciones:** `datos/bandas-sonoras-manual.yaml`, con el id de la ficha y el enlace (o una lista de enlaces) de
  Apple Music; `null` quita los álbumes de esa ficha. Sirve para álbumes con otro nombre («Black Panther: The Album»)
  o para quitar uno equivocado. Después hay que volver a ejecutar el script.
- **Spotify y YouTube Music:** sus enlaces abren la búsqueda del álbum por nombre y artista. Con una clave gratuita de
  Spotify (developer.spotify.com → crear app) en `.env` (`SPOTIFY_CLIENT_ID=…` y `SPOTIFY_CLIENT_SECRET=…`), el script
  busca también el álbum exacto en Spotify: el enlace va directo y «Escuchar aquí» usa el reproductor de Spotify.
  Las claves están puestas desde el 6 de noviembre de 2026 (app «Heroteca» en modo desarrollo): 204 de los 219 álbumes
  tienen su id de Spotify. Solo se acepta un álbum con el mismo nombre y el mismo artista (en los recopilatorios,
  «Various Artists»); las Awesome Mix de Guardianes, por ejemplo, no salen en la búsqueda de Spotify y se quedan con el
  enlace de búsqueda y el reproductor de Apple Music. Las respuestas se guardan en `cache/musica/spotify/`.
  (song.link, que traducía el enlace de Apple Music a los demás servicios, cerró su API pública en 2026.)
- **Canciones que suenan:** campo `canciones` de la ficha, escrito a mano solo en las películas y series donde las
  canciones son parte importante (Guardianes de la Galaxia, Deadpool, Thor: Ragnarok, Joker…). Cada canción enlaza a su
  búsqueda en los tres servicios. `momento` dice dónde suena sin destripar nada («Créditos iniciales»).
- Ningún dato de música se sube a la web: solo enlaces y el reproductor oficial de cada servicio. La página de
  privacidad lo explica.

## Regenerar las fichas desde los documentos

Los scripts de `scripts/` leen las copias de `documentos/originales/` (nunca las modifican).
Necesitan Python con `python-docx`, `python-pptx` y `pyyaml` (en `.venv`) y la clave de TMDB en `.env`.

```bash
# 1. Volcar los documentos a texto (solo para consultarlos)
.venv/Scripts/python.exe scripts/inspeccionar.py documentos/originales/marvel documentos/extraido/marvel/texto
# 2. Fichas de los PowerPoint → fichas.json
.venv/Scripts/python.exe scripts/extraer_fichas.py "documentos/originales/marvel/UMC MARVEL/Los Power Point juntos" documentos/extraido/marvel
# 3. Catálogo completo (índice + videoteca + EL INDICE) → catalogo.json
.venv/Scripts/python.exe scripts/catalogo.py documentos/originales/marvel documentos/extraido/marvel
# 4. Unir y emparejar con TMDB → entradas.json y revisar-tmdb.txt
.venv/Scripts/python.exe scripts/emparejar_tmdb.py documentos/extraido/marvel
# 5. Escribir las fichas y las sagas en contenido/ → cambios.txt con todo lo corregido
.venv/Scripts/python.exe scripts/generar_contenido.py documentos/extraido/marvel contenido
```

- `datos/tmdb-manual.yaml`: correcciones a mano del emparejamiento con TMDB, títulos revisados y notas.
- `datos/agrupaciones-marvel.yaml`: qué fichas forman cada saga, "Relacionada" o fase.
- `generar_contenido.py` **no sobrescribe** las fichas que ya existen, así no se pierden los cambios hechos a mano
  (con `--forzar` las regenera).

### DC

DC sigue la organización de tu disco duro: «001 UDC», «002 DCDU», «UDC Series por orden» (con las 13 carpetas
del RESUMEN de carpetas UDC y las 14-19 añadidas después) y «animacion/Animación».

```bash
# 1. Catálogo de DC (Word del Archivador AZUL + árbol del disco) → catalogo.json y carátulas
.venv/Scripts/python.exe scripts/dc_catalogo.py documentos/originales/dc documentos/extraido/dc
# 2. Fichas, sagas y órdenes capítulo a capítulo → revisar.txt y cambios.txt
.venv/Scripts/python.exe scripts/dc_generar.py documentos/extraido/dc contenido
# 3. Carátulas de «complementos» (portadas de más calidad y contraportadas)
.venv/Scripts/python.exe scripts/dc_caratulas.py documentos/originales/dc/complementos contenido/titulos/dc
# 4. Datos de TMDB
.venv/Scripts/python.exe scripts/sincronizar_tmdb.py dc
```

- `datos/tmdb-manual-dc.yaml`: correcciones a mano del emparejamiento con TMDB y títulos en España.
- `datos/correcciones-tmdb.json`: faltas de ortografía de los textos de TMDB (títulos y sinopsis), separadas por idioma.
  Se aplican al compilar, no en `datos/tmdb/`, y por eso sobreviven a cada sincronización. Para corregir otra falta,
  añade `"error": "correcto"`; distingue mayúsculas y admite frases, y es lo que hay que usar con palabras que solo
  están mal en contexto («el no podrá»). Las tildes partidas y los puntos sin espacio se arreglan solos.
- `contenido/visionados/dc/carpeta-NN.yaml`: tu orden capítulo a capítulo de cada bloque Crossover.
  La carpeta 11 no sale de los documentos (la página 010 era la carpeta 10 a medio empezar): se hizo a mano con las
  fechas de emisión de TMDB, contrastadas con arrowverse.info. La 9 se numeró y se pasó al español a mano, así que
  volver a ejecutar `dc_generar.py` le devolvería los títulos en inglés. Batwoman 1ª se reparte entre las dos,
  como indica el RESUMEN de carpetas: hasta 1x06 en la 9 y desde 1x07 en la 11.
- En la sección Series, cada ficha lleva `visionado: { carpeta, codigo, orden }` (tu código 2.3, 5.1…)
  y `numero` es el de la carpeta del disco (011 Smallville). `enEspera: true` la pone al final, en «En espera».
- Carpetas 20-21 y 22-23 («Clásicas»), y 28 series en Animación (noviembre de 2026): series de DC que no estaban en la
  colección, por fecha de estreno y con TMDB como fuente. Las recientes llevan una ficha por temporada; las clásicas y
  las animadas, una por serie. No están los cortos web, los pódcasts ni las series que aún no se han estrenado.
- Carpetas 14-19 (noviembre de 2026): no salen de los documentos. Colocan por fecha de estreno las 13 fichas que
  estaban «En espera» y 18 temporadas que faltaban (su campo `fuente` lo indica). Ya no queda nada en «En espera»;
  `dc_generar.py --forzar` lo volvería a poner, porque el RESUMEN sigue teniendo esa lista.

## Imagen principal de cada título

`caratulaPrincipal` en `src/config/site.ts` decide qué imagen se ve en estanterías, fichas y portada:

- `'cartel'` (web pública): el cartel oficial de TMDB (español en la versión española, inglés en la inglesa).
  La carátula de la edición de la colección aparece debajo, en la ficha, como «Edición de la colección»,
  y solo es la principal si TMDB no tiene cartel.
- `'coleccion'`: las carátulas de la colección siempre que existan. Pensado para una versión personal de la web
  (por ejemplo, otro proyecto de Vercel con este ajuste y su propia dirección).

La dedicatoria escondida usa siempre las carátulas de la colección.

## Carátulas con márgenes blancos

Algunas carátulas de los documentos traen márgenes blancos alrededor de la caja. Para recortarlos
(por ejemplo, después de añadir fichas nuevas):

```bash
.venv/Scripts/python.exe scripts/recortar_caratulas.py contenido/titulos            # solo muestra cuáles
.venv/Scripts/python.exe scripts/recortar_caratulas.py contenido/titulos --aplicar  # las recorta
```

## Dónde ver (plataformas)

Las fichas muestran dónde ver cada título en España (suscripción, gratis, alquiler y compra), con datos de
JustWatch que da TMDB. Se guardan en `datos/donde-ver.json`.

**México:** la versión española añade debajo un panel «Dónde ver en México» (`datos/donde-ver-mx.json`), para quien
visita la web desde Latinoamérica: plataformas incluidas destacadas, alquiler y compra en una línea y enlace a JustWatch
México. Lo trae la misma tarea semanal, pero sus cambios no se apuntan en Novedades (solo España y EE. UU.). Para bajar
solo un país sin tocar los demás: `.venv/Scripts/python.exe scripts/sincronizar_donde_ver.py --paises MX`.

- **Se actualizan solos cada lunes** con GitHub Actions (`.github/workflows/donde-ver.yml`), que sube el archivo
  nuevo y hace que Vercel vuelva a publicar la web. Necesita el secreto `TMDB_API_TOKEN` en GitHub
  (Settings → Secrets and variables → Actions).
- Para lanzarlo a mano: pestaña **Actions** del repositorio → «Actualizar «Dónde ver» y «Próximamente»» → **Run workflow**.
  También se lanza solo si se sube un cambio en el propio `donde-ver.yml`.
- **Horarios de las tareas:** GitHub no garantiza la hora de las tareas programadas y puede saltarse alguna, sobre todo
  las puestas en punto. Por eso van en minutos poco habituales (lunes a las 05:17 UTC; noticias, a diario a las 06:43).
  Para comprobar si se han ejecutado: pestaña **Actions**, o `https://api.github.com/repos/Vicram4/heroteca/actions/runs`.
- En local: `.venv/Scripts/python.exe scripts/sincronizar_donde_ver.py`
- **Historial de llegadas y salidas** (para la futura sección «Novedades»): cada semana se compara con la anterior y
  se apunta en `datos/novedades-plataformas.json` qué títulos llegan o se van de cada plataforma, por país y en dos
  modos: `plataforma` (suscripción o gratis) y `digital` (alquiler o compra). Se guardan los últimos 120 días.

## Noticias

Página `/noticias/` (`/en/news/`), con filtro por universo, y una por universo en `/marvel/noticias/` (pestaña
«Noticias» del menú de cada universo). La portada y el inicio de cada universo muestran las 4 últimas.

- **De dónde salen:** los RSS públicos de medios especializados (lista `FUENTES` de `scripts/sincronizar_noticias.py`).
  En español: CinemasComics, Espinof, Fotogramas, SensaCine y La Casa de EL; en inglés: ComicBook.com, SuperHeroHype,
  Collider y Screen Rant. Cada versión de la web usa las fuentes de su idioma.
- **Qué se guarda:** solo el titular, un resumen breve (sin coletillas tipo «publicación original de…») y el enlace a la
  noticia original, que se abre en una pestaña nueva. No se copian textos completos ni imágenes.
- **Clasificación:** por palabras clave de cada universo (`CLAVES`): si el titular las menciona, o el resumen al menos
  dos veces. Una noticia puede ser de los dos universos; las que no hablan de ninguno se descartan.
- **Actualización:** cada día a las 06:43 UTC con GitHub Actions (`.github/workflows/noticias.yml`), que sube
  `datos/noticias.json` y hace que Vercel vuelva a publicar la web. Se guardan los últimos 30 días (máximo 200 por
  idioma). Si una fuente falla, las demás siguen. Para lanzarlo a mano: Actions → «Actualizar «Noticias»» → Run workflow.

## Dónde ver por plataforma

Páginas `/donde-ver/` (índice con cuántos títulos tiene cada plataforma) y `/donde-ver/<plataforma>/` (en inglés
`/en/where-to-watch/…`): «Marvel y DC en Netflix», con los títulos incluidos en la suscripción o gratis, por universo y
año. La versión española usa los datos de España y la inglesa los de EE. UU. (los mismos de «Dónde ver» de cada
ficha). Las temporadas de una serie se juntan en una tarjeta («Temporadas 1–3»).

- Las plataformas se configuran en `src/config/plataformas.ts` (`nombres`: cómo salen en los datos, por si cambian de
  nombre). Solo van las que existen en los dos países, para que cada página tenga su pareja en el otro idioma.
- En el «Dónde ver» de cada ficha, el nombre de la plataforma (suscripción o gratis) enlaza a su página.
- Enlace en el pie: «Dónde ver por plataforma». Cálculo en `src/lib/plataformas.ts`.

## Estrenos por mes

Páginas `/estrenos/<mes>-<año>/` (`/estrenos/diciembre-2026/`, en inglés `/en/releases/december-2026/`): películas y
series o temporadas nuevas del mes, con las mismas tarjetas de Próximamente (incluidas las ya estrenadas del mes), y
enlaces al mes anterior y al siguiente. Salen solas de `datos/proximamente.json` (`src/lib/estrenosMes.ts`):

- Hay página para cada mes con algún estreno en España o en EE. UU.; los meses pasados siguen mientras sus estrenos
  estén en el archivo. Un mes sin estrenos en el país del idioma muestra un aviso y no se indexa.
- No entran los episodios sueltos de series en emisión ni lo archivado con fecha futura.
- Próximamente enlaza al final a los meses que vienen («Estrenos por mes»).
- Cada página de mes enlaza en el centro a la página de su año («Todo 2027»), si existe.

## Estrenos por año

Páginas `/estrenos/<año>/` (`/estrenos/2027/`, en inglés `/en/releases/2027/`): todo lo de Marvel y DC de ese año,
agrupado por meses, con cartel, tipo, universo y fecha. El nombre del mes enlaza a su página mensual si la tiene. Título
para buscadores: «Estrenos de Marvel y DC en 2027…» para el año en curso y los siguientes; «Películas y series de Marvel y
DC de 2019…» para los pasados. Se calculan en `src/lib/estrenosAnio.ts` y se pintan en
`src/components/PaginaEstrenosAnio.astro` (comparten ruta con los meses en `[estrenos]/[mes].astro`, que reparte entre
`PaginaEstrenosMes` y `PaginaEstrenosAnio`):

- **Dos fuentes:** las fichas de la colección (fecha de TMDB; en español, la de España si la hay) y, para lo que aún no
  tiene ficha, `datos/proximamente.json` (marcado «próximamente»). Una temporada nueva que Próximamente enlaza a la ficha
  de la serie sí entra si esa temporada todavía no tiene ficha propia.
- **Qué años:** los que tienen al menos `MIN_TITULOS` (3) títulos en algún idioma; ahora van de 1966 a 2028. Las fichas
  sin fecha exacta salen al final, en «Sin fecha exacta».
- **Enlaces:** año anterior y siguiente en cada página; Próximamente enlaza los títulos de año de su lista y, al final,
  «Estrenos por año» (desde hace tres años hasta el último con página).

## Novedades

Página `/novedades/` (en inglés `/en/whats-new/`), con la lógica en `src/lib/novedades.ts`. La española usa los datos
de España y la inglesa los de EE. UU.

- **Recién estrenado:** películas estrenadas en cines del país y series o temporadas nuevas de los últimos 60 días
  (`DIAS_ESTRENO`), de `datos/proximamente.json`. Las series en emisión (próximo episodio) no salen: ya están en Próximamente.
- **Cambios en plataformas:** cada lunes `scripts/sincronizar_donde_ver.py` apunta en `datos/novedades-plataformas.json` lo
  que llega y lo que se va de cada plataforma (suscripción o gratis, y aparte el alquiler o la compra en digital). La
  página lo agrupa por semanas de lunes a domingo, con tarjetas «Llega a», «En digital en» y «Se va de».
- **Solo lo vigente:** si un título llega a una plataforma y luego se va (o al revés), no sale ninguno de los dos
  movimientos. JustWatch tiene muchas idas y venidas, y así la página no se llena de ruido.
- **Filtros** en el navegador: tipo de cambio, plataforma (las cuatro de «Dónde ver» y «Otras») y universo.
- **Nuevo en Heroteca:** las fichas añadidas en los últimos 30 días (`DIAS_NUEVA`) salen en su propio bloque y llevan
  la etiqueta «Nuevo en Heroteca» en la ficha. La fecha de alta está en `datos/fichas-alta.json`, que genera
  `node scripts/fechas_alta.mjs` a partir del historial de git (primer commit que creó la ficha; un renombrado conserva
  la fecha original). No cuenta la carga inicial del catálogo (hasta el 2 de noviembre de 2026, `FIN_CARGA_INICIAL`).
  La tarea diaria de IndexNow lo ejecuta con el historial completo y sube el archivo; Vercel compila con un historial
  incompleto y por eso no se calcula al compilar.
- **Portada:** bloque «Novedades» con 6 llegadas, primero las de Disney+, HBO Max, Netflix y Prime Video.
- Enlazada en el pie, junto a Próximamente. Lleva datos `ItemList` con lo que acaba de llegar.

## Próximamente (próximos estrenos)

Página `/proximamente/` (en inglés, `/en/coming-soon/`), enlazada desde el pie y con una franja de los 4 próximos
estrenos en la portada. Los datos están en `datos/proximamente.json` y los genera
`scripts/sincronizar_proximamente.py` con dos fuentes de TMDB:

- Películas y series con fecha futura de las **productoras** de cada universo (lista `PRODUCTORAS` del script:
  Marvel Studios, Marvel Animation, DC Studios…). Si falta alguna, se busca su número en TMDB y se añade ahí.
- **Series de la colección** con un episodio programado (temporada nueva o en emisión).

Las películas guardan su **fecha de estreno en cines en España y en EE. UU.** (campo `cines`): la versión española
usa la de España y la inglesa la de EE. UU. (si no se conoce, la fecha mundial). El archivo conserva además las
películas **estrenadas en cines en los últimos 60 días** (solo las que pasaron por cines; fuera cortos y pódcasts),
que Próximamente no muestra y servirán para el bloque «En cines» de Novedades.

Arriba, un **contador grande** del próximo estreno de cine (días, horas, minutos y segundos en directo, con el cartel de
fondo; componente `CuentaAtras.astro`, también en la portada). Cada tarjeta lleva un **anillo** con los días que faltan,
que se cierra a medida que se acerca el estreno (y brilla el día del estreno). Las animaciones se desactivan si el
sistema pide reducir el movimiento. Luego salen las series **en emisión** (próximo episodio) y debajo los **estrenos por año**. Si el estreno ya tiene ficha
en la colección, la tarjeta lleva a la ficha; si no, a su página dentro de Heroteca. La cuenta atrás se calcula en el navegador, que además oculta
lo que ya se haya estrenado desde la última actualización.

- **Página de cada estreno:** `/proximamente/<ruta>/` y `/en/coming-soon/<ruta>/`, con cuenta atrás, sinopsis, tráiler oficial
  (si TMDB lo tiene), datos y otros estrenos del universo. Sale sola de los datos, sin escribir nada a mano.
  - La dirección (`ruta`) se fija la primera vez y no cambia aunque cambie el título.
  - Si tiene ficha en la colección, la página redirige a la ficha.
  - Lo que deja de salir en TMDB pasa a `archivo` y su página sigue existiendo. Si la fecha ya pasó, avisa de que está
    estrenado; si era futura, de que puede haberse retrasado o cancelado.
  - **Películas: «Preguntas rápidas»** (título para buscadores «…: estreno, duración y escenas poscréditos»): cuándo se
    estrena, cuánto dura (campo `duracion` de TMDB; antes del estreno se presenta como duración prevista), si tiene
    escenas poscréditos y, si hay guía con `antesDe`, qué ver antes. La duración va también en los datos estructurados
    (`duration`).
  - **Escenas poscréditos, a mano, el día del estreno:** en `src/config/estrenos.ts`, con el id de TMDB de la película,
    `postCreditos: { escenas: n, es: [...], en: [...] }` (un texto por escena; salen ocultos tras aviso de spoiler).
    `escenas: 0` dice que no tiene. Sin escribir, antes del estreno dice «Se sabrá el día del estreno» y después «Todavía
    no hay datos confirmados». Si el estreno tiene especial con el final explicado publicado, las escenas salen de ahí.
  - **Correcciones a TMDB** en el mismo archivo, que `src/lib/proximamente.ts` aplica al cargar los datos (la
    sincronización semanal no las pisa): `cines: { ES: 'AAAA-MM-DD' }` cuando TMDB va retrasado con la fecha de un país, y
    `duracion: { minutos, oficial: false, fuente: { es, en } }` para una duración aproximada, que se presenta como «unas
    2 h 30 min, según…» y no va a los datos estructurados. Doomsday las usa: España el 17 de diciembre (TMDB decía el 18) y
    unos 150 minutos según Joe Russo. Cuando TMDB tenga el dato bueno, se borran (`scripts/comprobar_estreno.mjs` avisa).
  - No se indexan en buscadores las que no tienen sinopsis en ese idioma ni las que redirigen a una ficha.
  - **«Ponlo en tu web»:** cada estreno por llegar ofrece un código `<iframe>` para que blogs y foros pongan su cuenta
    atrás (vista previa y botón «Copiar código» en la propia página). La cuenta atrás está en `/insertar/<ruta>/` (inglés:
    `/en/embed/<ruta>/`, `src/pages/[...idioma]/[insertar]/[estreno].astro`): página suelta de unos 560 × 200 px, con
    enlaces absolutos que se abren en otra pestaña (guía «Qué ver antes» si la hay y página del estreno). No se indexa ni
    sale en el mapa del sitio. Su dirección no cambia al estrenarse: entonces dice «Ya en cines». Sirve para conseguir
    enlaces desde otras webs; las visitas desde los recuadros cuentan en Cloudflare Web Analytics.
- **Avisos de estrenos en el calendario:** `/calendario.ics` (inglés: `/en/calendar.ics`) es un calendario iCalendar con
  los próximos estrenos (fecha de España o de EE. UU. según el idioma) y los de los últimos 90 días, con aviso la víspera.
  En Próximamente y en cada estreno hay botones para suscribirse (Google Calendar o `webcal://` para Apple, Outlook y
  otros) y, en cada estreno, «Añadir a Google Calendar» solo para ese. Las apps de calendario lo recargan solas. Es la
  alternativa gratuita a las notificaciones: avisar desde la web necesitaría un servidor. Código en `src/lib/calendario.ts`
  y `src/components/AvisosCalendario.astro`.
- **Se actualiza sola cada lunes** con la misma tarea de GitHub Actions que «Dónde ver».
- En local: `.venv/Scripts/python.exe scripts/sincronizar_proximamente.py`
- Textos de la página: apartado `proximos` de `src/i18n/textos.ts`.

- **Guía «Qué ver antes de…» en la portada:** si un estreno con guía (`antesDe` en `src/config/guias.ts`) llega en
  menos de 60 días, la portada muestra encima de la cuenta atrás «Faltan N días para X» con el enlace a la guía (los días
  se calculan al compilar; la web se compila a diario). La cuenta atrás grande también enlaza la guía cuando el estreno
  destacado la tiene (`CuentaAtras.astro`).

### Especiales de gran estreno

Para los estrenos que más se buscan hay un especial en `src/config/especiales.ts` (clave: id de TMDB). Lo pinta
`src/components/EspecialEstreno.astro` en la página de Próximamente y, cuando ya hay ficha, en la ficha (así no se pierde
cuando Próximamente pasa a redirigir). El primero es Vengadores: Doomsday (1003596). Contiene:

- **Todo lo que sabemos**: frases con datos confirmados por el estudio o medios fiables, **lo que no está confirmado**
  dicho como tal, la fecha de revisión (`revisado`, se muestra) y las fuentes. Nunca se presenta un rumor como dato.
- **Para llegar preparado**: la guía con `antesDe`, un maratón de su primera ruta ya montado (`/maraton/#t=…`, con las
  horas calculadas), el pasatiempo del estreno (`juego`) y más enlaces (`preparado`).
- **Fecha de estreno por país** (`fechas`): país, fecha, `confirmada` o `sinConfirmar` (las fuentes no coinciden o solo lo
  dice una), nota y fuente. La fila del país del idioma se resalta; en el móvil cada país es un bloque.
- **Quién es quién** (`reparto`): grupos con actor y personaje, enlazados a sus páginas si existen, una nota opcional y
  `vienen` (fichas de las que viene ese grupo). Reparto y dirección (`direccion`) van también a los datos estructurados.
- **Tráileres y avances oficiales** (`videos`): claves de YouTube de cada idioma, sacadas de los vídeos oficiales de TMDB
  (`/movie/<id>/videos` con `language=es-ES` y `en-US`). El más reciente se ve con la fachada de siempre; los demás, en lista.
- **¿Cuándo llega a la plataforma?** (`plataforma`): en «Preguntas rápidas». Sin fecha anunciada, se dice así y se da la
  referencia de las últimas películas sin presentarla como fecha.
- **¿Qué viene después?** (`despues`) y, opcional, **doblaje** (`doblaje`, en castellano y latino, con fuente).
- **Final explicado** (`final`): ver abajo.

Además, mientras el estreno está por llegar, las fichas que salen en su guía o en el `vienen` del reparto muestran «La
historia continúa» con enlaces al especial y a la guía; la guía enlaza «Todo lo que sabemos» y el pasatiempo; y la
portada añade «Todo lo que sabemos» al aviso de la guía. Con el final publicado y hasta 45 días después del estreno, la
portada muestra «Ya en cines» con el final explicado.

**Final explicado:** `/<universo>/<ruta>/final-explicado/` (en inglés `/en/<universo>/<ruta en>/ending-explained/`,
`src/pages/[...idioma]/[universo]/[clave]/[final].astro`). Solo se genera con `final.publicado: true`. Lleva las escenas
poscréditos (`momento` durante o después), cómo acaba, los cameos y qué significa, cada parte oculta tras un aviso de
spoiler; y las fuentes. Se escribe con textos propios a partir de **al menos dos críticas fiables** publicadas ese día.

### Día de un gran estreno: pasos (hechos con Vengadores: Doomsday en diciembre de 2026)

`node scripts/comprobar_estreno.mjs [id de TMDB]` dice en cada momento qué falta (✓ hecho, ! revisar, ✗ falta) y termina
con error si falta algo después del estreno. Sin id comprueba Vengadores: Doomsday, que está completa.

1. **Antes:** revisar el especial (reparto, duración, doblaje, fechas por país) y `revisado`. La ficha se puede preparar como
   borrador fuera de `contenido/`, que así no se publica.
2. **El día del estreno:** con al menos dos fuentes fiables, rellenar `final` en `src/config/especiales.ts` (escenas
   poscréditos, cómo acaba, cameos, qué significa y fuentes, en español e inglés), poner `publicado: true` y
   `publicadoEl`. En `final.sorpresas` van los actores de los cameos con el nombre de TMDB: así no salen en el reparto de la
   ficha ni en las páginas de personajes y actores. Quitar de `sinConfirmar` lo que ya se sabe y pasar los `hechos` a pasado.
3. **Cuando TMDB tenga el reparto:** crear la ficha con `conexiones.postCreditos` (`momento`, `texto` y `textoEn`) y su
   `epoca`. Lo escrito a mano manda: si TMDB marca una escena «durante los créditos» que no lo es, no se cuenta. Si TMDB tiene
   mal la duración, ponerla en `duracion` de la ficha y en `src/config/estrenos.ts`.
4. Sincronizar: `.venv/Scripts/python.exe scripts/sincronizar_tmdb.py marvel` y lo mismo con `--ingles` (sin los datos
   ingleses la ficha inglesa sale con la dirección española), `scripts/sincronizar_proximamente.py` (marca que ya hay ficha)
   y `node scripts/fechas_trailers.mjs`.
5. **Redirecciones:** la página de Próximamente pasa a redirigir a la ficha. Añadir la dirección española y la inglesa en
   `redirects` de `vercel.json`: es una redirección permanente de verdad, y los buscadores pasan a la ficha lo que ya tenía
   ganado la página antigua. Los recuadros para otras webs (`/insertar/`) se siguen generando.
6. Cambiar a `/<universo>/<ficha>/` los enlaces a `/proximamente/<ruta>/` de `contenido/` y las frases en futuro.
7. Después: cuando se anuncie la fecha de la plataforma, actualizar `plataforma`. Pasadas unas semanas, mover el pasatiempo al
   final de la lista en `src/config/juegos.ts` y vaciar `sorpresas` cuando los cameos ya no sean secreto.

## Instalar como aplicación

Heroteca se puede instalar en el móvil o el ordenador («Añadir a pantalla de inicio» o el icono de instalar del
navegador): `public/manifest.webmanifest` con los iconos `public/icono-192.png`, `icono-512.png` e
`icono-maskable-512.png` (generados desde `favicon.svg`; si cambia el logotipo, hay que volver a generarlos). No hay
_service worker_: la app abre la web normal, sin modo sin conexión ni notificaciones. Los avisos de estrenos se dan con el
calendario (ver «Próximamente»).

## Botón «Volver»

Fichas, personajes, sagas, actores, carpetas y guías tienen el botón **«← Volver»** junto a la miga de pan (componente
`BotonVolver.astro`). Si se llega desde otra página de Heroteca en el mismo idioma, vuelve a ella; si no (Google, enlace
directo o recién cambiado de idioma), lleva a la lista a la que pertenece la página.

## Órdenes de las estanterías

Todas las estanterías (secciones, sagas y personajes) tienen estos órdenes; en el móvil van en un desplegable:

- **El propio de la sección** («Orden de la historia» o «Por carpetas»), solo en las secciones que lo tienen.
- **Orden de estreno**, del más antiguo al más reciente.
- **Más recientes**: el de estreno al revés.
- **Mejor valoradas**: por la nota media de TMDB, que se muestra en cada caja («★ 7,6»). Solo cuentan las notas con al
  menos 50 votos (`VOTOS_MIN` en `Caja.astro`); el resto va al final. En las series se usa la nota de cada temporada.

Fuera del orden propio, cada título sale una sola vez (sin repetir los tramos de una temporada), se ocultan las
cabeceras de carpeta y se ve el número de la colección, como ya pasaba en el orden de estreno. El orden elegido se
recuerda al volver desde una ficha.

## ¿Qué veo? (recomendaciones)

Página `/recomendaciones/` (`/en/recommendations/`), enlazada desde la portada («¿No sabes qué ver?») y el pie. Hace
7 preguntas, de una en una y todas opcionales: universo, cuánto tiempo hay (película, algo corto, serie corta o larga),
tono (se pueden marcar varios), imagen real o animación, plataformas, personaje favorito y cuánto conoces los universos.

Cómo decide (`src/lib/recomendar.ts`, en el navegador):

1. **Filtra** por universo, formato, estilo y plataformas, y quita lo marcado como visto en «Mi progreso».
2. **Puntúa** con la nota media de TMDB ponderada por número de votos (con pocos votos cuenta menos), más puntos por
   tono, personaje y nivel («Estoy empezando» favorece películas y primeras temporadas; «Ya he visto bastante», joyas
   con buena nota y pocos votos).
3. Si quedan menos de 6, **suelta filtros** (primero plataformas, luego formato, estilo y universo) y lo avisa.
4. De cada serie propone **una sola temporada**: la primera que no hayas visto.

Los **tonos** salen de los géneros de TMDB y de la **calificación por edades**: «Oscuro y adulto» = +16, terror o
thriller criminal; «Para ver en familia» = género familiar/infantil o calificación para todos o +7. Para ajustarlos,
función `tonosDe` de `src/pages/[...idioma]/[recomendaciones].astro`.

La nota, los votos y la edad están en `datos/tmdb/<universo>.json` (campos `nota`, `votos` y `edad`), que genera
`scripts/sincronizar_tmdb.py`. Textos: apartado `recomendar` de `src/i18n/textos.ts`.

## Por dónde empezar (guías de rutas)

Cada universo tiene una guía «Por dónde empezar» (`/marvel/guias/por-donde-empezar/`, en inglés
`/en/marvel/guides/where-to-start/`), la primera de su lista de guías. Es de tipo `rutas` en `src/config/guias.ts`:
cada ruta tiene título, texto (con su versión `en`) y los **ids de las fichas** en el orden recomendado.

- Las tarjetas muestran carátula, número de paso, año, tipo, duración y nota de TMDB, y se marcan con la ✓ de
  «Mi progreso»; cada ruta tiene su barra «Has visto 3 de 10».
- Cada tarjeta tiene su botón «Marcar como visto» para marcar sin entrar en la ficha (usa `data-alternar-visto`, como
  el botón de la ficha; la barra de la ruta se actualiza al momento).
- Al final, la llamada al test «¿Qué veo?».
- Si un id está mal escrito, **la compilación falla** con un mensaje que dice qué ficha no existe.
- Para cambiar una selección basta con editar la lista `ids` de la ruta.

**Guías «Qué ver antes de…»** para un gran estreno: también son de tipo `rutas`, con el campo `antesDe` (id de TMDB del
estreno). La página de Próximamente de ese estreno muestra entonces el apartado «Para llegar preparado» con el enlace a la
guía. La primera es `/marvel/guias/que-ver-antes-de-vengadores-doomsday/` (`antesDe: 1003596`): rutas «Lo imprescindible»,
«El multiverso», «Los héroes que vuelven» y «Los X-Men de siempre», elegidas según el reparto anunciado. Cuando la película
se estrene y entre en la colección, su página de Próximamente redirige a la ficha y el enlace deja de verse allí; la guía
sigue en la lista de guías. La guía «Por dónde empezar» debe seguir siendo la primera de tipo `rutas` de cada universo
(las preguntas frecuentes la buscan así).

## Series completas (/<universo>/series/<serie>/)

Una página por serie con **más de una temporada** en la colección (32 en noviembre de 2026: 21 de DC y 11 de Marvel),
en `src/pages/[...idioma]/[universo]/[series]/[serie].astro`. Se agrupan por el campo `serie` de las fichas de temporada;
no hay que configurar nada: una serie nueva con dos temporadas tiene página sola. Las de una temporada no la tienen
(su ficha ya hace ese papel).

- **Direcciones:** `/<universo>/series/<serie>/` con el id de `serie` (`/dc/series/lucifer/`). En inglés, el título inglés
  de la primera temporada (`/en/marvel/series/agents-of-shield/`), calculado en `src/i18n/rutas.ts` (tabla `series`).
  Van bajo `series/` porque algunos ids (`the-flash`, `supergirl`, `daredevil`, `agente-carter`) ya son fichas de
  película. `series` está en `RUTAS_RESERVADAS`; en DC, `/dc/series/` sigue siendo la estantería de la sección.
- **Contenido:** tabla de temporadas (año, capítulos, duración sumando cada capítulo de TMDB, plataformas de suscripción
  de España o, en inglés, de Estados Unidos) con fila de totales, «Preguntas rápidas» (cuántas temporadas, cuántos
  capítulos, cuánto se tarda en verla entera, dónde ver, en qué orden, nota de TMDB) y la sinopsis de la primera
  temporada que la tenga. Datos estructurados `TVSeries` con `containsSeason`.
- **Si a la colección le faltan temporadas** (TMDB dice más que las fichas): la página lo dice («tiene 3 de sus 5») y las
  preguntas no dan el total de capítulos ni de horas, para no dar cifras falsas (la tabla suma solo las que hay).
- **Enlace desde las fichas:** en la fila de temporadas de cada ficha, un chip «Toda la serie →».
- Textos en `serie` de `src/i18n/textos.ts`.

## Películas por personaje («Todas las películas de X en orden»)

Guías de tipo `personaje`, definidas aparte en `src/config/guiasPersonaje.ts` (se suman a `GUIAS`). Direcciones:
`/<universo>/guias/peliculas-de-<personaje>-en-orden/` (en inglés `/en/<universo>/guides/<personaje>-movies-in-order/`).
Hay doce: Spider-Man, X-Men, los 4 Fantásticos, Blade, el Castigador, Hulk y Venom/universo Spider-Man de Sony en Marvel;
Batman, Superman, Wonder Woman, Flash y el Joker en DC. Las de héroes con películas solo del UMC (Doctor Strange,
Guardianes de la Galaxia, Ant-Man) tampoco tienen guía: la del orden del UMC ya las cubre. Iron Man, Capitán América y Thor no tienen guía porque casi todas sus películas son del UMC y ya están en la guía
del orden del UMC.

- **`versiones`**: cada continuidad (o actor) con sus películas, por id de ficha, **en el orden de la historia**. Solo
  películas donde el personaje es protagonista o pieza clave; los cameos se nombran en el `texto`. Un id que no exista
  detiene la compilación.
- **`epocas`**: año de la historia para fichas sin `epoca` (las del UMC ya lo traen y se usa solo). Se muestra como
  «transcurre en…».
- **`animacion: true`**: la versión va en «También en animación», al final, y no cuenta en el orden de estreno.
- **`peliculasDe`** («de Spider-Man», «del Joker»; en inglés «Spider-Man») para las preguntas, y **`consejo`** para
  «¿Hace falta verlas todas?».
- `personajes`: páginas de personaje que se enlazan desde la guía y que, a su vez, muestran un botón hacia ella.
- **Enlace desde las fichas:** cada ficha que sale en alguna `versiones` (también las animadas) muestra, bajo «Marcar
  como visto», un botón «Todas las películas de X en orden →» (`guiasDeTitulo` en `src/config/guias.ts`). Sale solo,
  sin configurar nada: 92 fichas por idioma en noviembre de 2026. Sirve para que los buscadores encuentren las guías.

Lo que se calcula solo: el **orden de estreno** (por fecha de estreno de cada ficha, sin repetir), la duración total,
**dónde ver** cada película (plataformas de suscripción de España o, en inglés, de Estados Unidos; si no hay ninguna,
«Alquiler o compra»), el `ItemList` de datos estructurados y las preguntas frecuentes (cuántas hay, la primera, la
última, en qué orden verlas, en qué plataformas hay más y cuántas horas suman). Diferencia con la página de personaje:
esa lista es automática e incluye todo (series, cameos); la guía es una selección hecha a mano con los dos órdenes.

Para añadir otra guía basta con copiar una entrada de `GUIAS_PERSONAJE` con sus textos en los dos idiomas. Superman (2025)
se añadió como ficha para su guía (sección UDC, sin número de la colección).

## Línea temporal del UMC (años de la historia)

Guía `/marvel/guias/linea-temporal/` (`/en/marvel/guides/mcu-timeline/`), de tipo `linea` en `src/config/guias.ts`:
cada título del UMC colocado en el año en que transcurre, de 1943 a 2028, con saltos por año, ✓ de «Mi progreso» y,
al final, los títulos sin año oficial. En cada ficha del UMC aparece el chip **«Transcurre en 1995»**, que enlaza a
su año en la línea temporal.

- **El dato** es el campo `epoca` de cada ficha: un año (`'2016'`), un intervalo (`'2013–2014'`) o `'sin fecha'`
  si la cronología oficial no da año (Agentes de S.H.I.E.L.D., Loki, Runaways…). El orden de la colección no cambia.
- **Fuente:** la cronología oficial de Marvel Studios (libro de 2023) tal como la recoge la Wikipedia
  («Marvel Cinematic Universe timeline»), comprobada en noviembre de 2026.
- **Casos discutidos** (Iron Man, Black Panther, Infinity War…) llevan una nota: lista `NOTAS` de
  `src/lib/lineaTemporal.ts`.
- **Al añadir un título al UMC hay que ponerle `epoca`.** Si falta, el build muestra un aviso (sin detenerse) y el
  resumen semanal por correo lo incluye en «Pendientes». Mientras tanto, el título no sale en la línea temporal.

## Cronológico frente a estreno (guías)

En las guías, cada sección con orden de la historia (UMC, DCEU) tiene un apartado «cronológico frente a estreno»
(componente `ComparaOrden.astro`):

- **Gráfico de pendientes** (en pantallas anchas): a la izquierda el puesto de cada título en el orden de la historia,
  a la derecha en el de estreno, unidos por una línea. En el color del universo, los 6 que más cambian; al pasar el
  ratón se resalta una línea.
- **Los que más cambian**, en tarjetas («5.º en la historia · 50.º en estreno»), visibles también en el móvil.
- **Tabla** con todos los títulos, sus dos puestos y el cambio.

Los tramos de una misma temporada cuentan una sola vez, en su primera aparición. Se genera solo con las fichas.

## Actores y actrices

Índice en `/actores/` (`/en/actors/`, con buscador por nombre o personaje) y una página por intérprete en
`/actores/<nombre>/` (el nombre no se traduce). Se generan solas con `src/lib/actores.ts`:

- **Quién tiene página:** quien aparece en al menos **3 obras distintas** (`MIN_OBRAS`; las temporadas de una serie
  cuentan como una sola obra). Con 2 había más de 300 páginas casi vacías, que no aportan y restan en buscadores.
- **De dónde salen los papeles:** el reparto de TMDB (`datos/tmdb/`, que ahora guarda también el id y la foto de cada
  intérprete) y el reparto escrito en las fichas. El mismo nombre con otra escritura (tildes, mayúsculas) cuenta igual.
- **Cameos:** el reparto de TMDB se corta en 12 personas (`MAX_REPARTO`). `scripts/sincronizar_tmdb.py` guarda aparte, en
  el campo `cameos`, a quien queda fuera (también los invitados de cada temporada) solo si interpreta a un personaje de
  la colección o tiene papel principal en otras 2 obras (`MIN_OBRAS_PRINCIPAL`), sin contar sus voces sueltas. No dan
  derecho a página ni suman a los títulos del actor: salen ocultos como spoiler en «Otras apariciones breves» y cuentan
  en las apariciones de los personajes y en su línea de tiempo. Se calculan con lo ya descargado en `cache/tmdb/`.
- **Personajes:** se limpian las anotaciones de TMDB («(voice)», «(archive footage)»…) y se quitan los papeles
  genéricos («Additional Voices», «Himself»). En inglés se usa el reparto inglés.
- **Enlaces:** en cada ficha, el nombre del intérprete enlaza a su página si la tiene; también el gráfico de actores
  de las estadísticas.
- **«Sobre…»:** un resumen calculado (cuántos títulos, en qué universos y años, su papel más repetido, la primera y la
  última obra), la fecha y el lugar de nacimiento (y de fallecimiento) con la edad, y un extracto de la biografía de TMDB.
  En español la biografía solo sale si TMDB la tiene en español (unas 170 de 332); no se traduce la inglesa. TMDB da el
  lugar solo en inglés: los países y regiones más comunes se traducen con la tabla `PAISES` de la página. Los datos van
  también en el `Person` de schema.org (`birthDate`, `deathDate`, `birthPlace`, `description`).
- **«Con quién ha coincidido más»:** hasta 8 personas con página con las que comparte al menos 2 obras.
- **Datos de TMDB de cada intérprete** (`datos/actores-tmdb.json`): `.venv/Scripts/python.exe scripts/sincronizar_actores.py`
  después de compilar (lee qué actores tienen página en `dist/actores/`). Hay que volver a ejecutarlo cuando aparezcan
  actores nuevos al añadir fichas; los que no estén en el archivo simplemente no muestran nacimiento ni biografía.
  En noviembre de 2026 esto dejó las páginas de actor por encima de las 250 palabras (antes había 304 por debajo).
- **Buscador:** los actores con página salen en la búsqueda (por nombre y, con menos prioridad, por sus personajes).

## Estadísticas

Página `/estadisticas/` (`/en/stats/`), enlazada en el pie. Todo se calcula al compilar con las fichas y
`datos/tmdb/`, así que se actualiza sola al añadir títulos:

- **Cifras:** horas para verlo todo (suma de la duración de cada película y de cada capítulo), títulos, maratón de la
  primera sección (el UMC) y películas con escena poscréditos.
- **Gráficos:** horas por sección, estrenos por década, los 10 personajes que más aparecen y los 10 actores con más
  papeles (repartidos por universo). Componentes `GraficoBarras.astro` y `GraficoColumnas.astro`: cada uno lleva
  leyenda, aviso al pasar el ratón y la misma información en una tabla («Ver los datos en una tabla»).
- **Colores:** el acento de cada universo (rojo Marvel, azul DC), comprobados con el validador de paletas para
  daltonismo y contraste en modo claro y oscuro. Si se añade un universo, conviene volver a comprobarlos.
- **Récords:** película más larga y más corta, temporada con más capítulos, mejor y peor valorada en TMDB (con al menos
  500 votos) y título más antiguo.

## Pasatiempos

**Compartir resultado:** Heroedle, Trivia diaria, Cartel pixelado, Adivina el personaje, Conecta a los actores (solo al
ganar), ¿Qué héroe eres? y ¿Llegas preparado a Doomsday? tienen el botón «Compartir resultado». Usa `src/lib/compartir.ts`: en pantallas táctiles abre
el menú de compartir del sistema (WhatsApp, Telegram…) y, si no lo hay o en el ordenador, copia el texto y muestra
«Resultado copiado.». El texto lleva el nombre del juego, la puntuación, cuadraditos por ronda (🟩 acierto con 4-5
puntos, 🟨 acierto con menos, ⬛ fallo) y el enlace.

Página `/pasatiempos/` (`/en/games/`), siempre a la vista: botón **«Juegos»** en la cabecera (en el móvil, solo el icono) y
bloque **«¿Jugamos?»** en la portada con los cuatro primeros. Doce juegos que funcionan en el navegador, sin cuentas; once
se montan con los datos de la web:

- **Heroedle** (`JuegoHeroedle.astro`): el personaje del día, el mismo para todo el mundo (se calcula con la fecha). Seis
  intentos que comparan universo, primera aparición, títulos e intérpretes, con flechas. La partida del día se guarda en el
  navegador y el resultado se puede copiar con cuadraditos.
- **Adivina el personaje** (`JuegoAdivina.astro`): 5 rondas con pistas que se desvelan y cuatro opciones del mismo universo.
- **Cartel pixelado** (`JuegoPixelado.astro`): títulos con al menos 1000 votos en TMDB; cuanto menos se aclara, más puntos.
- **¿Qué héroe eres?** (`JuegoQuienEres.astro`): preguntas y resultados en `src/config/quien-eres.ts`, redactados en neutro
  porque describen a quien juega.
- **Ordena la cronología** (`JuegoOrdena.astro`): cinco películas del UMC de años distintos, según el orden de la colección.
  Se excluyen las que transcurren en otros universos. Botones subir/bajar, usables con teclado.
- **¿Quién lo interpretó?** (`JuegoInterpretes.astro`): personajes con el mismo intérprete en al menos 3 títulos.
- **¿Cuál se estrenó antes?** y **Duelo de notas** (`JuegoCualAntes.astro`, el mismo duelo con otro criterio; las notas, con
  al menos 500 votos): la mejor racha de cada uno se guarda en el navegador.

- **Conecta a los actores** (`JuegoConecta.astro`): de un actor a otro en 2 o 3 saltos, eligiendo título y luego compañero de
  reparto. Solo actores con página y sus papeles principales: los cameos quedan fuera para no destripar sorpresas. Las parejas
  salen de quienes tienen al menos 5 obras, y al acabar se muestra un camino más corto.
- **Trivia diaria** (`JuegoTrivia.astro`): cinco preguntas al día, iguales para todos y en los dos idiomas (año, dirección,
  duración, la más larga de cuatro y escena de créditos), con películas de al menos 300 votos y la dirección según TMDB. La pregunta de escenas solo usa
  datos seguros: dos momentos confirmados o una escena con fuente en la ficha. Guarda la partida y la racha en el navegador.
- **¿Llegas preparado a Doomsday?** (`JuegoQuiz.astro`): diez preguntas escritas a mano en `src/config/quiz.ts`, sin
  spoilers del estreno, cada una con su explicación y la ficha de la respuesta (`buena` es la posición de la respuesta
  correcta; las opciones se barajan en cada partida). Al final, la puntuación, la guía «Qué ver antes de…», «Compartir
  resultado» y «Jugar otra vez». Va segundo en la lista mientras dure el estreno. Para otro estreno: otra lista en
  `quiz.ts`, otra entrada en `JUEGOS` y sus textos.
- **Bingo de maratón** (`JuegoBingo.astro`): cartón de 5×5 al azar con el centro libre; los momentos están en
  `src/config/bingo.ts` (añade los nuevos al final, porque el cartón se guarda por posición). Avisa de línea y de bingo.

La lista de juegos y su orden están en `src/config/juegos.ts`.

Cada juego tiene en `SEO_JUEGOS` (mismo archivo) su título para buscadores, su descripción y los pasos de **«Cómo se
juega»**, en español y en inglés. Debajo de cada juego salen esos pasos y **«Más pasatiempos»**: los cuatro juegos siguientes de
la lista, dando la vuelta al final, para que quien llega desde Google a un juego descubra los demás. Si cambian las reglas de
un juego (intentos, puntos, número de rondas), repasa sus pasos. Las descripciones deben tener como mucho 160 caracteres, porque
`Base.astro` corta las más largas.

## Rankings

Página `/rankings/` (`/en/rankings/`, enlazada en el pie).

- **Notas de TMDB:** con al menos 100 votos (`MIN_VOTOS` en la página). Se filtra por universo, tipo y década, se puede invertir
  el orden y se ven 25 filas hasta pulsar «Ver todos». Las temporadas de una serie comparten los votos de la serie, así que
  cada serie cuenta una vez, con la media de las notas de sus temporadas y en la década en que empezó.
- **Actores:** los 20 con más títulos; cada temporada cuenta y solo entran los que tienen página propia.
- **Villanos:** los 20 con más títulos entre los personajes marcados con `villano: true` (ver «Añadir un personaje»).

Todo se calcula al compilar. Textos: apartado `rankings` de `src/i18n/textos.ts`.

## Escenas poscréditos

Página `/poscreditos/` (`/en/post-credits/`, enlazada en el pie y desde la etiqueta «Post-créditos» de cada ficha). Dice qué
títulos tienen escena durante o después de los créditos, sin contar qué pasa. Se filtra por universo y momento, y se ordena
por año.

- **De dónde salen los datos:** de las palabras clave de TMDB (`escenasCreditos`, de `scripts/sincronizar_tmdb.py`). Las
  ponen sus usuarios y a veces faltan, por eso la página avisa de que no estar en la lista no significa no tener escena. TMDB
  solo las da para películas, así que las series no aparecen salvo que tengan la escena escrita a mano.
- **Escenas escritas a mano:** si una ficha tiene `conexiones.postCreditos`, aparece aunque TMDB no la marque, y el texto se
  muestra oculto como spoiler. Es la forma de añadir un título que falta. Hay 20 añadidos así (15 películas o cortos y 5
  series), cada uno con su fuente en un comentario de la ficha. Solo se añade lo confirmado en una fuente fiable.
  ```yaml
  conexiones:
    # Fuente: https://…
    postCreditos:
    - momento: durante        # durante o despues; con él funciona el filtro de la página
      texto: "Texto en español"
      textoEn: "Text in English"
  ```

Textos: apartado `poscreditos` de `src/i18n/textos.ts`.

## Planificador de maratones

Página `/maraton/` (`/en/marathon/`, enlazada en el pie). Tiene una lista de títulos, tres opciones (horas por sesión,
descanso entre títulos y sesiones al día) y el plan resultante, además de una tabla con las horas de cada sección.

- **Qué se puede añadir:** un universo, sección, saga (con sus subsagas) o selección de «Por dónde empezar», o un título
  suelto. Los títulos no se repiten y se pueden reordenar. La casilla «Quitar lo que ya he visto» usa Mi progreso.
- **Reparto** (`src/lib/maraton.ts`): las películas no se parten y las temporadas sí, entre capítulos. Lo que no cabe pasa a
  la sesión siguiente; un título más largo que la sesión ocupa una él solo. El descanso cuenta solo entre títulos distintos.
- **Duraciones:** las de TMDB y, si faltan, las de la ficha. Los títulos sin duración quedan fuera del reparto y la página
  avisa de cuántos son.
- **Compartir:** el plan se guarda en la dirección (`#t=id1,id2&h=4&p=15&d=1`), sin servidor. Los ids son los mismos en los
  dos idiomas. Los ids desconocidos se ignoran y los números fuera de rango se ajustan.

Las secciones, sagas y selecciones salen solas de los datos y de `src/config/guias.ts`. Textos: apartado `maraton` de
`src/i18n/textos.ts`.

**Preguntas rápidas** (encima de la tabla): cuántas horas son todo el UMC y cada universo entero, con los datos de la
tabla, redondeadas a horas y con los días que salen a dos horas al día. Responden a búsquedas como «cuántas horas se
tarda en ver todo Marvel».

## Videojuegos

Página general con Marvel y DC juntos (`/videojuegos/`, en inglés `/video-games/`, enlazada en el pie), pestaña
«Videojuegos» de cada universo (`/marvel/videojuegos/`) y una ficha por juego (`/marvel/videojuegos/<id>/`). La pestaña
solo aparece si el universo tiene algún juego.

**Dónde salen los juegos** (todas las listas usan `src/components/EstanteriaJuegos.astro`, con los filtros que tengan
sentido en cada sitio; solo aparecen las opciones con juegos, y personajes y grupos con al menos dos):
- `/videojuegos/`: universo, plataforma, década, saga, personaje y grupo, y orden (salida, más recientes, nota, título).
- Pestaña del universo: lo mismo sin universo.
- Página de cada personaje: sus juegos (campo `personajes`), con filtros a partir de 8 juegos.
- Página de cada grupo o entrada de la Wiki: sus juegos (campo `wiki`), también filtrables por personaje.
- Fichas de películas y series: bloque «Videojuegos» con los juegos basados en ellas, y en la ficha del juego,
  «Películas y series relacionadas». Se emparejan solos (mismo universo, mismo título en español o inglés y un año de
  diferencia como mucho) y con el campo `titulos`. Si un emparejamiento automático es falso (una serie que se llama
  igual que un juego), se quita con `noRelacionar: [id-de-la-ficha]` en el juego.
- Los filtros quedan en la dirección: `/videojuegos/?personaje=batman&plataforma=nintendo`.

**La lista completa** salió de IGDB (franquicias y colecciones de Marvel y DC, más búsqueda por nombre), quitando DLC,
ediciones especiales, versiones idénticas para otra consola, maquinitas LCD, juegos de navegador, apps promocionales, cancelados,
juegos de fans y los que solo coinciden en el nombre. Sí tienen ficha propia (con la plataforma en el título) las versiones
que son otro juego, como las de portátil o móvil, y los juegos educativos. Las sinopsis son propias. Los personajes, los
grupos y la saga se revisaron juego a juego. Para añadir un juego nuevo, crea su archivo con el id de IGDB y ejecuta la sincronización.

**Cada juego** es un archivo `contenido/videojuegos/<universo>/<id>.yaml` con lo que escribimos nosotros:

```yaml
titulo: "Batman: Arkham Asylum"
universo: dc
igdb: 500                 # id del juego en IGDB (sale en la dirección de su página en igdb.com, o búscalo con la API)
steam: 35140              # opcional: app de Steam si la que se vende es otra edición (GOTY, Remastered…)
masPlataformas: [6, 167]  # opcional: plataformas de IGDB que están en otra edición (6 = PC, 167 = PS5, 48 = PS4…)
ediciones: [138949]       # opcional: ediciones que IGDB no enlaza con el juego (las enlazadas se encuentran solas)
anio: 2009
saga: arkham              # una de SAGAS_JUEGO en src/config/videojuegos.ts
proximamente: true        # aún no ha salido: va aparte en la estantería y en Próximamente
retirado: true            # ya no se vende en digital (licencia caducada): la ficha lo avisa y no enseña tiendas
sinopsis: …               # propia, sin spoilers
sinopsisEn: …
destacado: …              # opcional: por qué importa (y destacadoEn)
personajes: [batman, joker]   # ids de personajes del mismo universo
wiki: [arkham, gotham]        # ids de la Wiki
```

**Lo demás** (portada, capturas, tráiler, ediciones especiales, plataformas, estudio, editora, género, valoración y precios) lo trae
`node scripts/sincronizar_videojuegos.mjs` a `datos/videojuegos.json`. Necesita en `.env` `TWITCH_CLIENT_ID` y
`TWITCH_CLIENT_SECRET` (IGDB, desde dev.twitch.tv) e `ITAD_API_KEY` (IsThereAnyDeal). La tarea semanal de GitHub lo
ejecuta si esos tres secretos están en Settings → Secrets and variables → Actions; si no, se lo salta.

- **Precios**: solo de PC, en tiendas oficiales, en euros para España y en dólares para EE. UU. La ficha muestra primero los
  del idioma de la página y debajo los del otro país (hasta 4 tiendas y su mínimo histórico),
  con el mínimo histórico y la fecha. Las tiendas de consola no tienen API de precios: la ficha enlaza a la búsqueda del juego en
  PlayStation Store, Microsoft Store y Nintendo eShop, solo para las plataformas actuales (PS4/PS5, Xbox One/Series, Switch).
- **Plataformas** y familias de los filtros: `PLATAFORMAS_JUEGO` en `src/config/videojuegos.ts` (las que no están van a «Otras»).
- **Jugado**: botón en cada ficha; se guarda en el navegador (`heroteca:jugados`), se ve en la estantería y en Mi progreso, y
  entra en la copia de seguridad.
- Los juegos salen también en el buscador, en la página de cada personaje y de cada entrada de la Wiki que nombran, y los
  anunciados en Próximamente.

### Enlaces de afiliado (apagados)

`AFILIADOS` en `src/config/videojuegos.ts` tiene `activo: false`. Con `true`, los enlaces de tienda pasan por
`AFILIADOS.enlace()` (donde se añadiría el identificador de cada programa), se marcan `rel="sponsored"`, dicen «Comprar en…»
y la ficha muestra el aviso de afiliados. **Antes de activarlo**: la web pasa a ser comercial, y Vercel Hobby no lo permite
(Cloudflare Pages o Vercel Pro); las API gratuitas (TMDB, IGDB) son para uso no comercial; hace falta una página que lo explique
y declarar los ingresos.

## Cómics

Página general con Marvel y DC juntos (`/comics/`, en inglés `/en/comics/`, enlazada en el pie), pestaña «Cómics» de cada
universo (`/marvel/comics/`), una ficha por cómic (`/marvel/comics/<id>/`) y las **rutas de lectura**
(`/comics/rutas-de-lectura/`, en inglés `/en/comics/reading-orders/`). La pestaña solo sale si el universo tiene cómics.

- Filtros: universo, tipo (número histórico, saga, etapa, evento, miniserie, novela gráfica), década, personaje, grupo y
  «Con película o serie»; orden por año, más recientes o título. Quedan en la dirección: `/comics/?universo=dc&tipo=saga`.
- **Sin portadas**: las del GCD no tienen licencia libre y los derechos son de las editoriales. Las tarjetas son un lomo
  tipográfico con el color del universo.
- **Ficha**: de qué va, por qué importa, ediciones en España, datos (tipo, años, números, guion, dibujo), rutas de lectura
  en las que está (con anterior y siguiente), películas y series que inspiró, personajes, Wiki y más cómics del universo.
- **Basada en el cómic**: las fichas de películas y series muestran los cómics que las citan en `adaptaciones`.
- Los cómics salen también en el buscador y en la página de cada personaje y de cada entrada de la Wiki que nombran.
- **Leído**: botón en cada ficha; se guarda en el navegador (`heroteca:leidos`), se ve en las estanterías, en las rutas y en
  Mi progreso, y entra en la copia de seguridad (campo `leidos`).

**Cada cómic** es un archivo `contenido/comics/<universo>/<id>.yaml`:

```yaml
titulo: Civil War                 # título original
tituloEs: Civil War               # título en España, si es distinto (se muestra en español)
universo: marvel
tipo: evento                      # numero, saga, etapa, evento, miniserie o novela-grafica
anio: 2006
anioFin: 2007                     # opcional
numeros: "Civil War #1-7"         # números originales que comprende
guion: [Mark Millar]
dibujo: [Steve McNiven]
sinopsis: …                       # propia, sin spoilers gordos (y sinopsisEn)
destacado: …                      # por qué importa, una frase (y destacadoEn)
personajes: [capitan-america, iron-man]
wiki: [vengadores, shield]
adaptaciones: [capitan-america-civil-war]   # películas y series basadas en él (ids de ficha)
gcd: 17672                        # opcional: id de la serie original en comics.org
gcdBuscar:                        # búsqueda automática de ediciones españolas en el GCD
  consulta: [Civil War]           # lo que se busca en los nombres de las series
  nombres: [Civil War]            # cómo se llama una edición válida (ver abajo)
ediciones:                        # la PRIMERA es la recomendada; luego las anteriores
  - editorial: Panini
    titulo: Marvel Must-Have. Civil War
    anio: 2020
    formato: Cartoné              # opcional (y formatoEn)
    gcd: 36333                    # opcional: id de la serie española en comics.org
```

**Ediciones**: cada una se comprobó en [Tebeosfera](https://www.tebeosfera.com) (el 28-XI-2026). La recomendada es una edición
completa y reciente, no necesariamente la última. Desde 2025 DC la publica Panini en España (ECC quebró); la ficha de DC lo
avisa. Panini y Whakoom no dejan leer su catálogo de forma automática, así que las ediciones nuevas se añaden a mano.

**Precio de portada (EE. UU.)**: cada ficha lleva en `metron` el id en [Metron](https://metron.cloud) de su primer número
(o del número clave). `node scripts/precios_comics.mjs` trae su precio de portada original a `datos/comics-metron.json` (solo los
que faltan: no cambian) y la ficha lo muestra en «Ficha». Necesita `METRON_API_TOKEN` en `.env` (cabecera `Authorization: Bearer`);
la tarea semanal lo ejecuta si existe el secreto con ese nombre. Metron no tiene casi tomos recopilatorios, por eso no hay precio
actual del tomo en EE. UU. Para un cómic nuevo: busca el número en metron.cloud (el id sale en su dirección) y ponlo en `metron`.

**Precio de reventa**: no guardamos cifras. No hay fuente gratuita que lo permita y se actualice sola: la API de ventas
terminadas de eBay solo se concede a socios aprobados; la de anuncios obliga a refrescar los datos cada pocas horas, y las guías
de precios (GoCollect, CovrPrice…) son de pago. La ficha enlaza a las búsquedas de **ventas terminadas en eBay** del número
original (eBay España o EE. UU. según el idioma) y a **Todocolección** con el título de la edición recomendada. `REVENTA` en
`src/config/comics.ts` tiene los afiliados apagados (`activo: false`); con eBay Partner Network se pondría `ebayCampana`.

**Rutas de lectura**: `RUTAS_LECTURA` en `src/config/comics.ts` (id, id inglés, universo, nombre, introducción y `pasos`
con los ids de los cómics en orden). Un cómic puede estar en varias rutas.

**Datos del GCD** (Grand Comics Database, licencia CC BY-SA 4.0): `node scripts/sincronizar_comics.mjs` escribe `datos/comics.json`
y se ejecuta **cada semana** en la tarea de GitHub (paso «Cómics»). Hace dos cosas:

1. Trae los datos de las series citadas en `gcd` (la original y las ediciones): nombre, editorial, años y número de tomos.
   Las que siguen abiertas se refrescan cada mes.
2. **Busca ediciones españolas nuevas** de cada cómic, por turnos (primero los que hace más que no se revisan): pide al GCD
   las series que contienen `gcdBuscar.consulta` y se queda con las españolas cuyo nombre es uno de `gcdBuscar.nombres`
   o termina en «Colección. Nombre» (o «Colección: Nombre» si el nombre lleva dos puntos), y que no son anteriores al cómic.
   Así «Marvel Must-Have. Civil War» cuenta, pero «Iron Man: Civil War» o «Civil War II» no. Salen solas en «Ediciones
   anteriores» con la marca «GCD» y su enlace; si una ya está escrita en la ficha (mismo nombre y año parecido), no se repite.
   Si aparece una que no corresponde, afina `gcdBuscar.nombres` de ese cómic.

La API no pide clave, pero limita mucho: tras unas 60 peticiones responde 429 y pide esperar más de media hora. Por eso el
script tiene un tope (`--peticiones`, 40 por defecto; la tarea usa 50), guarda lo que lleva y sigue la semana siguiente por
donde lo dejó. En local, `--peticiones 600 --esperar` espera cuando el GCD corta y lo hace todo de una vez (tarda horas);
`--todo` vuelve a revisar todos los cómics y series.
La licencia obliga a citar la fuente con enlace (pie de cada ficha, página «Acerca de» y README) y a compartir con la misma
licencia los datos tomados de allí; las sinopsis son nuestras.

## Mi progreso (vistos)

Cada ficha tiene un botón **«Marcar como visto»**. Lo marcado se ve en toda la web:

- **Estanterías:** marca verde ✓ en la carátula, barra «Has visto 12 de 90» y filtro «Vistos y sin ver / Solo sin ver /
  Solo vistos» (junto a los demás desplegables).
- **Guías:** ✓ junto a cada título visto.
- **Página `/mi-progreso/`** (`/en/my-progress/`, enlazada en el pie y en cada barra): avance por universo y sección y el
  **siguiente** título sin ver en el orden de la colección. Tiene **copia de seguridad** (descargar y cargar un archivo
  JSON) y **Borrar todo**. No se indexa en buscadores ni va en el mapa del sitio.

Cómo funciona: los ids de las fichas vistas se guardan en `localStorage` (clave `heroteca:vistos`), solo en ese navegador;
no hay cuentas ni servidor. Son los mismos en español e inglés. El día en que se marca cada título se
guarda aparte (`heroteca:vistos-fechas`, `{ id: 'AAAA-MM-DD' }`) para el resumen del año; lo marcado antes de existir esta
clave no tiene fecha. La copia de seguridad (versión 2) lleva `vistos` y `fechas`, y se
siguen pudiendo cargar las copias antiguas, sin fechas; al cargar, si un título ya tenía fecha, se queda la más antigua. El código está en `src/lib/vistos.ts`: cualquier elemento
con `data-titulo="<id>"` recibe `data-visto` si está visto, los botones `data-alternar-visto` marcan y desmarcan y las barras
son el componente `Progreso.astro`. Textos: apartado `progreso` de `src/i18n/textos.ts`.

### Mi año en Heroteca (Wrapped)

Página `/mi-ano/` (`/en/my-year/`, enlazada desde Mi progreso): resumen de cada año con títulos, horas, mes y día más
intensos, mejor racha, personaje más visto, títulos por mes, por universo, primero, último y más antiguo, y la lista completa.
Tiene selector de año y botón para copiar un resumen. Se calcula en el navegador (`src/lib/wrapped.ts`) y no se indexa.

- **Qué cuenta:** solo lo que sigue marcado como visto y tiene fecha. Lo marcado sin fecha queda fuera y la página dice
  cuántos son. La fecha es el día en que se marcó, no necesariamente cuando se vio.
- **Horas:** es un mínimo: los títulos sin duración conocida no suman, y la página avisa. La duración sale de `partesDe`
  (`src/lib/datos.ts`), la misma del planificador de maratones.
- **Textos:** apartado `miAno` de `src/i18n/textos.ts`.

## Aviso semanal por correo

Cada lunes, después de actualizar los datos, la tarea de GitHub Actions ejecuta `scripts/resumen_semanal.py`.
Si hay algo relevante, publica un **issue** «Resumen semanal de Heroteca» en el repositorio y **GitHub lo manda por
correo** (y a la app de GitHub). Si no hay nada que contar, no se crea.

Qué incluye:

- **Estrenos anunciados nuevos**, **cambios de fecha** y estrenos que **ya no aparecen** en TMDB (comparando
  `datos/proximamente.json` con el de la semana anterior). Próximamente ya los muestra solo.
- **Ya estrenado y sin ficha en la colección**: la pista para decidir si se añade (y dónde).
- **Cambios en plataformas y en digital** en España (del historial de `datos/novedades-plataformas.json`).
- **Pendientes de la colección** (fichas sin TMDB; títulos del UMC sin año para la línea temporal), solo junto a otras
  novedades para no repetir el mismo aviso cada semana.

Las productoras vigiladas están en `PRODUCTORAS` de `scripts/sincronizar_proximamente.py` (incluye Marvel
Entertainment, que recoge las películas de Marvel de Sony). Cuando llegue el aviso, basta con contárselo a Claude en el
proyecto; el issue se puede cerrar al revisarlo. Si un lunes no llega nada, puede ser que no hubiera novedades (se
puede comprobar en la pestaña Actions) o que las notificaciones por correo de GitHub estén desactivadas
(github.com → Settings → Notifications).

**Probar que llegan los correos:** pestaña **Actions** del repositorio → «Actualizar «Dónde ver» y «Próximamente»» →
**Run workflow** → marcar «Mandar un aviso de prueba» → **Run workflow**. En un par de minutos llega el correo.

## Versión en inglés (/en/)

- Todas las páginas están en `src/pages/[...idioma]/` y generan su versión española y la inglesa.
- Los textos fijos de la web están en `src/i18n/textos.ts` (español e inglés, con las mismas claves).
- **Direcciones en inglés:** se calculan solas a partir de los datos (`src/i18n/rutas.ts`), sin tabla que mantener:
  la ficha usa su título en inglés (`/en/marvel/captain-america-the-first-avenger/`), las secciones su `idEn`
  (`/en/marvel/mcu/`), personajes y sagas su `nombreEn`, las guías su `idEn`, y las palabras fijas se traducen
  (`characters`, `folders`, `guides`, `about`, `privacy`). Si dos coinciden, se añade el año.
- En el código, los enlaces se escriben en español (`/marvel/umc/`): al compilar, los de las páginas inglesas pasan a su
  dirección inglesa automáticamente (integración en `astro.config.mjs`). Por eso en `npm run dev` los enlaces de las
  páginas inglesas llevan a las españolas; para revisarlas, usa `npm run build` y `npm run preview`.
- **Datos en inglés:** títulos, carteles, sinopsis, capítulos, géneros, reparto y tráileres salen de TMDB en inglés
  (`datos/tmdb/<universo>.en.json`). Para actualizarlos: `.venv/Scripts/python.exe scripts/sincronizar_tmdb.py marvel --ingles`
  (y lo mismo con `dc`). En inglés, la portada principal es el cartel inglés y la carátula de la colección se muestra aparte.
- **Nombres en inglés:** `nombreEn`, `descripcionEn`, `tituloSeoEn` y `etapaEn` en `contenido/universos/*.yaml`;
  `nombreEn` en sagas y personajes; `notasEn` en las fichas. `scripts/traducir_en.py` traduce las notas nuevas y
  añade los nombres que falten (avisa si una nota no tiene regla de traducción).
- **Dónde ver en inglés:** datos de Estados Unidos (`datos/donde-ver-us.json`), que se actualizan con la tarea semanal.
- Con `inglesPublicado: true` en `src/config/site.ts` (activado), la versión inglesa se indexa, está en el mapa del sitio
  y cada página enlaza con su traducción (hreflang). Si se pone a `false`, las páginas inglesas no se indexan, no están en el
  mapa del sitio y el botón de idioma solo aparece en ellas.

## Guías de visionado

Las guías (/marvel/guias/…, /dc/guias/…) se definen en [`src/config/guias.ts`](../src/config/guias.ts):
título, textos de introducción y qué secciones o carpetas muestran. Las listas se generan solas a partir
de las fichas, así que se actualizan al añadir títulos. Para crear una guía nueva basta con añadir un
elemento a esa lista.

## Textos para buscadores

- **Títulos de Latinoamérica:** `node scripts/titulos_latam.mjs` guarda en `datos/titulos-latam.json` el título con el
  que se estrenó cada ficha en México y casi toda Latinoamérica (la traducción «es-MX» de TMDB, solo si existe y es
  distinta del título de España). Sale en la ficha española («En Latinoamérica: Guasón»), en el buscador y en los datos
  estructurados (`alternateName`). Hay que revisar la lista cada vez: lo que no es un título real (etiquetas «Marvel - …»,
  nombres genéricos, romanizaciones) va en `EXCLUIR` del script, con el motivo, y las erratas de escritura en `CORREGIR`.
  Para una ficha nueva, volver a ejecutarlo.
- **Imagen para compartir de los estrenos:** cada página de Próximamente usa como `og:image` una imagen de 1200 × 630
  hecha al compilar (`/proximamente/<ruta>/og.png`, `src/lib/imagenEstreno.ts`): cartel, título, fecha de estreno del
  país del idioma y, si hay especial, lo que trae la página. Usa satori y @resvg/resvg-js con las fuentes Barlow del
  proyecto (sin fuentes del sistema, para que se vea igual en Vercel); si no puede bajar el cartel, sale sin él.
- Cada universo y cada sección de `contenido/universos/*.yaml` admite `tituloSeo` (el título que muestra Google).
- Los grupos de la página «Relacionadas y sagas» se definen en `gruposSagas` del mismo archivo.
- **Favicon:** el dibujo está en `public/favicon.svg`. Si se cambia, `node scripts/generar_favicon.mjs` rehace
  `favicon.ico` y `apple-touch-icon.png`. Google lo actualiza por su cuenta, y puede tardar días o semanas; se puede
  acelerar pidiendo la indexación de la portada en Search Console (tiene un límite; si salta, basta con volver a
  enviar el mapa del sitio en «Sitemaps» y esperar).
- **Nombre del sitio:** la portada lleva datos `WebSite` con `name: Heroteca` y nada más como nombre. No se usa
  `alternateName`: Google lo reserva para siglas o formas cortas del nombre, no para el lema. Aun así, el nombre que
  muestra Google lo decide él, y en un subdominio compartido (`*.vercel.app`) puede seguir mostrando «Vercel».
- **Bing:** el sitio está dado de alta en Bing Webmaster Tools (importado desde Search Console). Bing también da
  resultados a DuckDuckGo, Ecosia y las búsquedas de ChatGPT y Copilot. Para pedir el rastreo de una página concreta:
  «URL Submission» (admite muchas más al día que Google).
- **Una sola dirección por página:** todas acaban en barra. `vercel.json` redirige `/acerca` y `/acerca/index.html` a
  `/acerca/`, para que Google no vea tres copias. Las páginas con `noindex` se quitan solas del mapa del sitio.
- **Portada:** el título que ve Google es `portada.tituloSeo` y el titular visible `portada.h1`, en `src/i18n/textos.ts`.
- **Carga de la imagen principal:** `Caratula.astro` admite `principal`, que la carga con prioridad. Solo para la imagen
  grande que se ve al abrir la página, porque si se pone en muchas no sirve de nada.
- **IndexNow (aviso automático a Bing, Yandex y otros):** cada día a las 08:17 UTC, `.github/workflows/indexnow.yml`
  primero compila la web (para guardar las fechas de `lastmod`, ver abajo) y después ejecuta `scripts/indexnow.mjs`,
  que lee el mapa del sitio publicado y envía las páginas nuevas o con otra fecha de modificación desde la última vez,
  más la portada, Noticias y Próximamente (en los dos idiomas). La lista anterior (dirección y fecha) se guarda en la
  caché de Actions; si la caché se pierde, se envían todas una vez. La clave es pública a propósito: el
  archivo `public/6b6c45e94d442eb6926b1ec2264b97b4.txt` demuestra que el sitio es nuestro (no borrarlo). Prueba sin
  enviar: `node scripts/indexnow.mjs lista.txt --prueba`. A mano: Actions → «Avisar a los buscadores (IndexNow)» →
  Run workflow. Google no usa IndexNow.


### Textos generados para buscadores

- **Título de las fichas:** «Capitana Marvel (2019): dónde ver, reparto y orden» (temporadas: «…: dónde ver, capítulos y
  reparto»), para encajar con lo que la gente busca. Textos `tituloSeo` en el apartado `ficha` de `src/i18n/textos.ts`.
- **Largo del título:** todas las páginas terminan en « · Heroteca», salvo si así pasan de 60 caracteres (Google corta a partir
  de ahí): entonces se quita la marca para que se lea lo importante (`MAX_TITULO` en `src/layouts/Base.astro`). En fichas y
  series completas el final se elige para caber: «dónde ver, reparto y orden», «dónde ver y reparto» o «dónde ver» según
  lo largo que sea el nombre (función `cabe` al principio de `src/i18n/textos.ts`). Los cómics, videojuegos,
  sagas y estrenos usan fórmulas igual de cortas desde diciembre de 2026.
- **«Preguntas rápidas»** en cada ficha (sustituye al antiguo «En resumen», con los mismos datos): las dudas que la gente
  escribe en los buscadores, como subtítulos con su respuesta. Por ejemplo: «¿Dónde ver X en España?», «¿Cuánto dura X?» (o
  «¿Cuántos capítulos tiene…?» en series), «¿Tiene X escena poscréditos?», «¿En qué orden se ve X?», «¿Qué ver antes de
  X?», «¿En qué año transcurre X?», «¿Cuándo se estrenó X?» y «¿Qué nota tiene X?». Solo sale la pregunta cuyo dato se
  conoce: sin plataformas, poscréditos (escritos a mano o de TMDB), «ver antes» o época, esa pregunta no aparece (nunca se
  responde «no tiene poscréditos», porque los datos de TMDB son incompletos). Así cada ficha tiene texto único además de la
  sinopsis de TMDB. Se genera en `Ficha.astro`, textos en `ficha.resumen` de `src/i18n/textos.ts`. No lleva datos
  estructurados `FAQPage`: Google solo los muestra para webs oficiales y de salud.
- **«Si te gustó, también te puede gustar»** en cada ficha: hasta 6 títulos del mismo universo con cartel y el motivo
  (personajes, saga o dirección en común). Enlaza fichas cercanas entre sí para el visitante y para los buscadores. No
  repite lo que ya sale en «Conexiones» ni otras temporadas de la misma serie. La puntuación (personajes pesados por
  rareza, saga, dirección, formato, técnica, géneros y años) está explicada al principio de `src/lib/parecidos.ts`;
  ahí se cambian `CUANTOS`, `MINIMO` y `GRUPO`.
- **Preguntas frecuentes** al final de las guías con orden de la historia (UMC, DCEU): cuántos títulos hay, el primero,
  el más reciente, cuánto se tarda y por dónde empezar. Las respuestas se calculan con los datos.
- **Descripción de las páginas de personaje:** empieza por lo que ofrece la página («Deadpool: 8 películas y series en
  orden (2009–2024), con sus intérpretes en cada una.») y sigue con el resumen del personaje. Se cambió en noviembre de
  2026 porque Search Console mostraba muchas impresiones y ningún clic en estas páginas. Texto `fichaDescripcionSeo` del
  apartado `personajes` de `src/i18n/textos.ts`.
- **Guías en la portada:** bloque «Guías para empezar» con todas las guías salvo las de carpetas.
- **Fecha de modificación (`lastmod`) en el mapa del sitio:** `fechasEnElMapa` en `astro.config.mjs` calcula al compilar una
  huella del contenido principal (`<main>`) de cada página y la compara con `datos/fechas-paginas.json`. Si no ha cambiado se
  mantiene la fecha guardada; si cambia (o la página es nueva), pasa a ser la de hoy. Así la fecha solo se mueve cuando la
  página cambia de verdad (Google ignora las fechas que no son fiables). La tarea diaria de IndexNow sube el archivo al
  repositorio; si se compila en local antes de un commit, conviene incluirlo. Compilar dos veces seguidas no cambia
  ninguna huella (comprobado).
- **Datos de vídeo de los tráileres:** las fichas y los estrenos con tráiler llevan `trailer` (`VideoObject`) dentro de sus
  datos `Movie`/`TVSeries`/`TVSeason`, con miniatura de YouTube y fecha de subida (`src/lib/video.ts`). Google exige esa
  fecha, que sale de `datos/trailers-fechas.json`: `node scripts/fechas_trailers.mjs` la busca en las respuestas de TMDB de
  `cache/tmdb/` (sin pedir nada) y conserva las ya guardadas. Ejecutarlo después de `sincronizar_tmdb.py`; la tarea
  semanal lo hace sola tras `sincronizar_proximamente.py`. Un tráiler sin fecha no lleva datos de vídeo.

## Wiki

Cada universo tiene una Wiki en `/marvel/wiki/` y `/dc/wiki/`, con pestaña propia. Su índice reúne los personajes que ya
tienen texto y las demás entradas, agrupadas en equipos, lugares, objetos y conceptos, con un filtro por tipo y otro por
texto (busca en el nombre, los alias y el resumen). También salen en el buscador.

En total son 273 textos en los dos idiomas: los 180 personajes (99 de Marvel, 81 de DC) y 93 entradas más (47 de Marvel, 46 de
DC). El alcance se limita a lo que aparece en la colección.

- **Personaje:** el texto español es el cuerpo de `contenido/personajes/<universo>/<id>.md`; aparece en su página de siempre.
  Hay que añadir `resumen` y `resumenEn` (una frase sin spoilers) y `fuentes`.
- **Otra entrada:** `contenido/wiki/<universo>/<id>.md`, con `nombre`, `nombreEn`, `universo`, `tipo` (`equipo`, `lugar`,
  `objeto` o `concepto`), `alias`, `aliasEs`, `resumen`, `resumenEn`, `personajes`, `titulos`, `relacionadas` y `fuentes`.
  Quien aparezca en `personajes` enlaza a la entrada desde su propia página, y cada título de `titulos` lo hace desde su ficha
  (apartado «En la Wiki»). El enlace va por temporada: hay que citar cada una para que salga en todas.
- **Inglés:** el mismo camino bajo `contenido/en/` (`contenido/en/wiki/marvel/vengadores.md`), solo con el texto. La compilación
  falla si un texto no tiene su versión inglesa o su resumen.
- **Forma del texto:** introducción sin spoilers, `## Origen en los cómics` y `## En pantalla`, con un apartado por versión.
  Los giros de la trama van entre `||…||`. Los enlaces se escriben con la dirección española también en el texto inglés
  (`/marvel/iron-man-2008/`): se traducen solos. Un enlace no funciona dentro de `||…||`.
- **Textos originales:** Wikipedia solo sirve como fuente y nunca se copia. En `fuentes` figura solo lo que se ha consultado de
  verdad. Después de escribir, ejecuta `node scripts/comprobar_wiki.mjs [id…]`: busca secuencias de 7 palabras iguales a las
  del artículo de Wikipedia del mismo idioma. Una coincidencia puede ser inocente (un título), pero hay que leerla.

## Añadir un personaje

`contenido/personajes/marvel/thor.md`:

```yaml
---
nombre: Thor
identidad: Thor Odinson
alias: [Dios del Trueno]
universo: marvel
---
Texto de la Wiki (opcional, ver «Wiki»).
```

La página del personaje muestra automáticamente todos los títulos en los que aparece. Añade `villano: true` a los
conocidos sobre todo como villanos, aunque hayan cambiado de bando: entran en el ranking de villanos.

**Cómo se asigna un personaje a una ficha:** se compara cada línea del `reparto` de la ficha
("Steve Rogers / Capitán América") con el `nombre`, la `identidad` y los `alias` de cada personaje.
- Se compara cada parte completa (separadas por `/` o entre paréntesis): "She-Hulk" no cuenta como "Hulk", y
  "Batman (Bruce Wayne)" se lee como "Batman / Bruce Wayne".
- Manda la identidad: "Miles Morales / Spider-Man" se asigna a Miles Morales, no a Peter Parker.
- En una línea con varios papeles, si uno coincide con una identidad, los nombres de héroe de esa línea no cuentan: «Wade Wilson /
  Deadpool / Juggernaut» solo se asigna a Deadpool. Por eso conviene dar `identidad` también a los personajes sin nombre civil.
- Si un personaje no aparece en una ficha donde sí sale, añade su nombre a `alias`, o escríbelo en la ficha:
  `personajes: [thor, loki]`.


**Evolución del personaje** (`src/lib/evolucion.ts`, `EvolucionPersonaje.astro`): la página de cada personaje
muestra una fila por intérprete sobre un eje de años común, separando imagen real y animación, con sus obras debajo y
la primera y la última aparición. Sale sola del reparto; no hay nada que escribir.
- Un título puede sumar varios intérpretes: en *Spider-Man: No Way Home* cuentan los tres.
- Las anotaciones de TMDB se respetan: «(voice)» en imagen real se indica como voz, y «(archive footage)» se dibuja como
  punto hueco y no alarga la etapa del actor ni cuenta como primera o última aparición.
- De TMDB solo se guarda el reparto principal (12 personas), así que pueden faltar cameos, como Ben Affleck en *Flash*.
  La página lo avisa. Para añadir uno, escríbelo en el `reparto` de la ficha.
- No se usan imágenes del personaje ni de sus trajes, por los derechos de imagen.

**Alias en español:** los alias que solo existen en español («Dios del Trueno», «La Masa», «Hombre Araña») van en
`aliasEs`, no en `alias`. En la versión española se ven todos; en la inglesa, solo `alias` (y el buscador inglés sigue
encontrando los españoles). Los dos sirven para reconocer al personaje en el reparto de las fichas.

## Spoilers

- En el texto libre de una ficha (debajo de las líneas `---`), escribe `||texto||` y se mostrará
  difuminado hasta que se pulse: `Al final ||muere alguien importante||.`
- En las fichas y en las páginas de actores, las escenas post-créditos (`conexiones.postCreditos`) y los cameos se ocultan
  como spoiler (salvo que pongas `spoiler: false`). La línea de tiempo de cada personaje, que lo avisa, y el filtro de personajes
  de las estanterías sí muestran los cameos. La página «Acerca de» lo explica.
- Si no has escrito la escena, la ficha avisa de que la hay (sin contar nada) cuando TMDB la marca.
- «Ver antes / ver después»: si la ficha no los tiene, se ponen solos con sus vecinas en tus trilogías y dulogías.
  Si tampoco hay trilogía, se calculan (`src/lib/antesDespues.ts`): la temporada anterior y la siguiente de la misma serie
  y, solo en UMC y DCDU (una sola historia), la entrega anterior y la siguiente de cada protagonista (los 4 primeros del
  reparto, comparados por actor, de modo que un cameo o el mismo personaje con otro actor no cuentan). Los documentales
  como LEYENDAS de Marvel Studios se dejan fuera. Como mucho 3 por lado. Con esto salen también las preguntas rápidas
  «¿Qué ver antes de X?» y «¿Qué ver después de X?» (en noviembre de 2026 pasaron de 25 a unas 175 fichas).

## Añadir una saga o "Relacionada"

`contenido/sagas/marvel/spider-man.yaml`:

```yaml
nombre: Spider-Man
universo: marvel
tipo: multiverso      # multiverso | saga | fase | trilogia | otro
orden: 1
```


**Comprobar que una saga está completa:** las colecciones de TMDB indican qué películas forman cada saga. En la revisión
de noviembre de 2026 se añadieron tres fichas que no estaban en los documentos (su campo `fuente` lo indica):
*Venom: El último baile* (la trilogía de Venom tenía 2) y, para completar el primer arco del DC Animated Movie Universe
(16 películas, 2013-2020, según la Wikipedia), *Jóvenes Titanes: El contrato de Judas* y *Liga de la Justicia Oscura:
La Guerra Apokolips*. Otras cuatro fichas existentes se añadieron a esa continuidad, y *El regreso del Caballero Oscuro*
a la suya. Las fichas añadidas no llevan número de la colección: se colocan por año.

## Añadir un universo nuevo (p. ej. "Otros")

`contenido/universos/otros.yaml` ya existe con `activo: false`. Para mostrarlo:

1. Cambia `activo: true` y añade sus `secciones`.
2. Crea las carpetas `contenido/titulos/otros/`, `contenido/personajes/otros/`, etc.

La portada, la navegación y las rutas se generan solas.

## Publicar en Vercel

La web está en **https://heroteca.vercel.app** (plan Hobby, gratuito).

- Cada `git push` a la rama `main` vuelve a publicarla sola en 1-2 minutos.
- Vercel no necesita ninguna variable de entorno: los datos de TMDB ya van en `datos/tmdb/marvel.json`.
  No subas el `.env` a Vercel.
- Si algún día cambias la dirección, actualiza `url` en [`src/config/site.ts`](../src/config/site.ts).

## Seguridad

La web es estática: no hay servidor propio, base de datos, cuentas ni formularios que envíen datos. No hay nada en lo que
«entrar» desde la web. Lo que hay que proteger es quién puede cambiarla (las cuentas) y que no se cuele código ajeno.

**Las cuentas son la llave.** Quien entre en la cuenta de GitHub puede cambiar la web. En GitHub, Vercel, Cloudflare y el
correo: verificación en dos pasos (mejor con llave de acceso) y contraseñas distintas. En los ajustes del repositorio:

- _Settings → Rules_: regla para `main` que impida borrarla y forzar subidas (sin exigir _pull request_, porque las tareas
  automáticas suben datos ahí).
- _Settings → Actions → General_: permisos por defecto de solo lectura.
- _Settings → Advanced Security_: avisos de Dependabot, _secret scanning_ con _push protection_ y _private vulnerability
  reporting_ (es el contacto que publica `/.well-known/security.txt`).

**Claves.** Solo están en `.env` (no se sube) y en los secretos de GitHub Actions. Ninguna llega a la web. Si alguna se
escapa, se cambia en su servicio y se actualiza en los dos sitios.

**Política de contenido (CSP).** `src/integraciones/seguridad.mjs` añade a cada página una política que solo deja ejecutar
los scripts de Heroteca (por su huella) y cargar cosas de los sitios de la lista `ORIGENES`. **Si se añade un servicio nuevo
(imágenes, vídeo, estadísticas), hay que apuntarlo ahí**; si no, la compilación falla y dice qué página lo usa. También falla
con enlaces `javascript:` y con manejadores en el HTML (`onclick="…"`): los eventos se ponen con `addEventListener`.

**Cabeceras.** En `vercel.json`: nadie puede meter la web en un marco (salvo los recuadros de `/insertar/` y `/en/embed/`,
que están para eso), ni usar la cámara, el micrófono o la ubicación desde ella. Ahí están también las redirecciones.

**Datos de fuera.** Los titulares de los RSS se limpian de etiquetas y solo se aceptan enlaces `https` del propio medio
(`scripts/sincronizar_noticias.py`, y otra vez en `src/lib/noticias.ts`). Los datos que van dentro de un `<script>` pasan
por `jsonSeguro` (`src/lib/json.ts`), nunca por `JSON.stringify` a secas. En el navegador, los textos se ponen con
`textContent`, no con `innerHTML`.

**Dependencias.** `.npmrc` impide que los paquetes ejecuten programas al instalarse. Dependabot propone las versiones nuevas
unos días después de salir, y `.github/workflows/seguridad.yml` revisa cada semana los fallos conocidos y las firmas. A mano:
`npm audit` y `npm audit signatures`. En `overrides` de `package.json` se fuerzan versiones corregidas de paquetes
indirectos; se pueden quitar cuando `npm audit` siga limpio sin ellas.

**Tareas de GitHub Actions.** Las acciones van fijadas por su huella, cada tarea tiene solo los permisos que necesita y las
claves solo se dan al paso que las usa. Los paquetes de Python van con versión y huella en `scripts/requisitos.txt`.

## Aviso legal

Proyecto de fans sin ánimo de lucro y no oficial. No tiene relación con Marvel, DC, Disney ni Warner Bros.
This website uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB.
