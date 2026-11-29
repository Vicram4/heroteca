/**
 * Imagen para compartir de cada página de estreno: /proximamente/<ruta>/og.png (inglés /en/coming-soon/<ruta>/og.png).
 * La dibuja src/lib/imagenEstreno.ts al compilar; la usa [estreno].astro como og:image.
 */
import type { APIRoute } from 'astro';
import { conIdiomas, idiomaDe } from '../../../../i18n';
import { todosLosEstrenos, type Estreno } from '../../../../lib/proximamente';
import { universosActivos } from '../../../../lib/datos';
import { imagenEstreno } from '../../../../lib/imagenEstreno';

export function getStaticPaths() {
  return conIdiomas(
    todosLosEstrenos()
      .filter((e) => !e.ficha)
      .map((e) => ({ params: { proximamente: 'proximamente', estreno: e.ruta.es }, props: { e } })),
    (r) => ({ proximamente: 'coming-soon', estreno: (r.props as { e: Estreno }).e.ruta.en }),
  );
}

export const GET: APIRoute = async ({ props, url }) => {
  const { e } = props as { e: Estreno };
  const u = (await universosActivos()).find((x) => x.id === e.universo);
  const png = await imagenEstreno(e, idiomaDe(url), u?.data.tema?.acento);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
