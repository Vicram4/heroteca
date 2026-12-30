/**
 * JSON para incrustar en un <script> de la página (datos estructurados y datos de los pasatiempos) sin riesgo.
 *
 * JSON.stringify no basta: si un texto que viene de fuera (TMDB, IGDB, Grand Comics Database…) llevara «</script>»,
 * cerraría la etiqueta y lo que siguiera se ejecutaría como código en la web. Aquí esos caracteres se escriben como
 * \u003c, que significa lo mismo en JSON pero no abre ni cierra etiquetas.
 * Usarlo siempre con set:html; nunca JSON.stringify directamente.
 */
const PELIGROSOS: Record<string, string> = { '<': '\\u003c', '>': '\\u003e', '&': '\\u0026', '\u2028': '\\u2028', '\u2029': '\\u2029' };

export const jsonSeguro = (datos: unknown) => JSON.stringify(datos).replace(/[<>&\u2028\u2029]/g, (c) => PELIGROSOS[c]);
