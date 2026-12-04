/**
 * Where we film: the row in hand lights its zone on the diagram.
 * The rows are not controls and take no tab stop, so this listens to the pointer only.
 */
export function initRadius(): void {
  const w = document.querySelector<HTMLElement>('[data-where]');
  const map = w?.querySelector<HTMLElement>('.map');
  if (!w || !map) return;
  const zones = [...w.querySelectorAll<HTMLElement>('.zone')];
  const set = (z: string | undefined) => {
    if (!z) return;
    map.dataset.active = z;
    zones.forEach((el) => el.classList.toggle('on', el.dataset.zone === z));
  };
  zones.forEach((el) => (['pointerenter', 'click'] as const).forEach((type) => el.addEventListener(type, () => set(el.dataset.zone))));
}
