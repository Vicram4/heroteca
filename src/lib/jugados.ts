/**
 * Videojuegos «jugados»: como «Mi progreso» (src/lib/vistos.ts), solo en este navegador (localStorage), sin cuentas.
 * - Cualquier elemento con data-juego="<id>" recibe data-jugado si está jugado (tarjetas de la estantería).
 * - Los botones [data-alternar-jugado="<id>"] marcan y desmarcan (aria-pressed).
 * - Los contadores [data-jugados] (con data-ids="id1 id2 …" y data-plantilla con {n} y {total}) muestran cuántos llevas.
 */
const CLAVE = 'heroteca:jugados';
export const EVENTO_JUGADOS = 'heroteca:jugados';

export function leerJugados(): Set<string> {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE) ?? '[]');
    return new Set(Array.isArray(datos) ? datos.filter((x) => typeof x === 'string') : []);
  } catch {
    return new Set();
  }
}

export function guardarJugados(jugados: Set<string>) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify([...jugados].sort()));
  } catch {}
  window.dispatchEvent(new CustomEvent(EVENTO_JUGADOS));
}

export function pintarJugados() {
  const jugados = leerJugados();
  document.querySelectorAll<HTMLElement>('[data-juego]').forEach((el) => {
    el.toggleAttribute('data-jugado', jugados.has(el.dataset.juego!));
  });
  document.querySelectorAll<HTMLButtonElement>('[data-alternar-jugado]').forEach((b) => {
    b.setAttribute('aria-pressed', String(jugados.has(b.dataset.alternarJugado!)));
  });
  document.querySelectorAll<HTMLElement>('[data-jugados]').forEach((el) => {
    const ids = (el.dataset.ids ?? '').split(' ').filter(Boolean);
    const n = ids.filter((id) => jugados.has(id)).length;
    el.textContent = (el.dataset.plantilla ?? '{n}/{total}').replace('{n}', String(n)).replace('{total}', String(ids.length));
    el.hidden = n === 0;
  });
}

export function iniciarJugados() {
  document.querySelectorAll<HTMLButtonElement>('[data-alternar-jugado]').forEach((b) => {
    b.addEventListener('click', () => {
      const jugados = leerJugados();
      const id = b.dataset.alternarJugado!;
      if (jugados.has(id)) jugados.delete(id);
      else jugados.add(id);
      guardarJugados(jugados);
    });
  });
  window.addEventListener(EVENTO_JUGADOS, pintarJugados);
  window.addEventListener('storage', (e) => e.key === CLAVE && pintarJugados());
  pintarJugados();
}
