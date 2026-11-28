/**
 * Cómics «leídos»: como «Mi progreso» (src/lib/vistos.ts), solo en este navegador (localStorage), sin cuentas.
 * - Cualquier elemento con data-comic="<id>" recibe data-leido si está leído (tarjetas de la estantería de cómics).
 * - Los botones [data-alternar-leido="<id>"] marcan y desmarcan (aria-pressed).
 * - Los contadores [data-leidos] (con data-ids="id1 id2 …" y data-plantilla con {n} y {total}) muestran cuántos llevas.
 */
const CLAVE = 'heroteca:leidos';
export const EVENTO_LEIDOS = 'heroteca:leidos';

export function leerLeidos(): Set<string> {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE) ?? '[]');
    return new Set(Array.isArray(datos) ? datos.filter((x) => typeof x === 'string') : []);
  } catch {
    return new Set();
  }
}

export function guardarLeidos(leidos: Set<string>) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify([...leidos].sort()));
  } catch {}
  window.dispatchEvent(new CustomEvent(EVENTO_LEIDOS));
}

export function pintarLeidos() {
  const leidos = leerLeidos();
  document.querySelectorAll<HTMLElement>('[data-comic]').forEach((el) => {
    el.toggleAttribute('data-leido', leidos.has(el.dataset.comic!));
  });
  document.querySelectorAll<HTMLButtonElement>('[data-alternar-leido]').forEach((b) => {
    b.setAttribute('aria-pressed', String(leidos.has(b.dataset.alternarLeido!)));
  });
  document.querySelectorAll<HTMLElement>('[data-leidos]').forEach((el) => {
    const ids = (el.dataset.ids ?? '').split(' ').filter(Boolean);
    const n = ids.filter((id) => leidos.has(id)).length;
    el.textContent = (el.dataset.plantilla ?? '{n}/{total}').replace('{n}', String(n)).replace('{total}', String(ids.length));
    el.hidden = n === 0;
  });
}

let iniciado = false;
/** Se puede llamar desde varios componentes de la misma página: solo engancha los botones una vez. */
export function iniciarLeidos() {
  if (iniciado) return pintarLeidos();
  iniciado = true;
  document.querySelectorAll<HTMLButtonElement>('[data-alternar-leido]').forEach((b) => {
    b.addEventListener('click', () => {
      const leidos = leerLeidos();
      const id = b.dataset.alternarLeido!;
      if (leidos.has(id)) leidos.delete(id);
      else leidos.add(id);
      guardarLeidos(leidos);
    });
  });
  window.addEventListener(EVENTO_LEIDOS, pintarLeidos);
  window.addEventListener('storage', (e) => e.key === CLAVE && pintarLeidos());
  pintarLeidos();
}
