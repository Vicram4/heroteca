/**
 * Datos de los próximos estrenos que no da TMDB (o que da mal) y que se escriben a mano, sobre todo el día del estreno.
 * La página de Próximamente de cada película los muestra en «Preguntas rápidas». src/lib/proximamente.ts aplica
 * `cines` y `duracion` al cargar datos/proximamente.json, así que la sincronización semanal no los pisa.
 *
 * Clave: id de TMDB de la película (el mismo de datos/proximamente.json → tmdb.id).
 *
 * cines: corrige la fecha de estreno en cines de un país cuando TMDB va retrasado (con la fuente en un comentario).
 *   Cuando TMDB ya tenga la fecha buena, se puede borrar.
 *
 * duracion: sustituye la de TMDB. `oficial: false` la presenta como aproximada («según…», con `fuente`).
 *
 * postCreditos:
 *  - Sin escribir: antes del estreno la página dice que se sabrá ese día; después, que aún no hay datos confirmados.
 *  - escenas: 0 → «No tiene escenas poscréditos».
 *  - escenas: n → «Sí: n escenas», y cada texto de es/en se muestra oculto tras un aviso de spoiler (uno por escena).
 *
 * Ejemplo para el día del estreno:
 *   1003596: { postCreditos: { escenas: 2, es: ['Una escena a mitad de créditos…', 'Al final…'], en: ['…', '…'] } },
 */
export interface ExtraEstreno {
  cines?: Partial<Record<'ES' | 'US', string>>;
  duracion?: { minutos: number; oficial: boolean; fuente?: { es: string; en: string } };
  postCreditos?: { escenas: number; es?: string[]; en?: string[] };
}

export const EXTRAS_ESTRENOS: Record<number, ExtraEstreno> = {
  // Vengadores: Doomsday. España: jueves 17 de diciembre (Disney España adelantó el estreno en octubre de 2026;
  // el tráiler final español lo dice: «Jueves 17 de diciembre solo en cines»). TMDB seguía con el 18 el 29 de noviembre.
  // Duración: TMDB daba 165 minutos; Joe Russo habló de unos 150 en noviembre de 2026 (no hay cifra oficial).
  1003596: {
    cines: { ES: '2026-12-17' },
    duracion: { minutos: 150, oficial: false, fuente: { es: 'Joe Russo, uno de sus directores', en: 'co-director Joe Russo' } },
  },
};
