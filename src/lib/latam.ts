/**
 * Títulos de Latinoamérica (datos/titulos-latam.json, de scripts/titulos_latam.mjs): el título con el que se estrenó
 * cada ficha en México y casi toda Latinoamérica, cuando es distinto del de España. Se usa en el buscador, en la ficha
 * española («En Latinoamérica: …») y en los datos estructurados (alternateName).
 */
import datos from '../../datos/titulos-latam.json';

const TITULOS = datos as Record<string, string>;

/** Título latinoamericano de una ficha, si es distinto del español. */
export const tituloLatam = (universo: string, id: string): string | undefined => TITULOS[`${universo}/${id}`];
