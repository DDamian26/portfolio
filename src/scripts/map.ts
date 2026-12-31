/**
 * Where we film (6.5). The marker goes where the visitor points, taps or picks a town from the
 * list, and a note says whether travel there is included or charged extra, and how far it is. A tap
 * or a pick also gives the answer in words under the list, and passes the town on to the form.
 * The city limits are read from the drawing and measured with the function that drew the zone
 * (src/lib/geo.ts), so the answer always matches the map.
 */
import { toOutline, type Pt } from '../lib/geo';
import { tell } from './util';

/** A place is named when the marker is this close to its centre, in km. */
const NEAR_KM = 2.5;

export function initMap(): void {
  const root = document.querySelector<HTMLElement>('[data-where]');
  const map = root?.querySelector<HTMLElement>('.map');
  const box = map?.querySelector<HTMLElement>('[data-box]');
  const svg = box?.querySelector('svg');
  const city = box?.querySelector('.m-city');
  const line = box?.querySelector('[data-line]');
  const [name, verdict, away] = box?.querySelectorAll<HTMLElement>('[data-tip]') ?? [];
  const pick = root?.querySelector<HTMLSelectElement>('[data-town]');
  const said = root?.querySelector<HTMLElement>('[data-said]');
  if (!root || !map || !box || !svg || !city || !line || !name || !verdict || !away || !pick || !said) return;

  const words = map.dataset;
  const size = svg.viewBox.baseVal.width;
  const unit = Number(words.unit);
  const free = Number(words.km);
  const ring = (city.getAttribute('d') ?? '').slice(1, -1).split('L').map((p) => p.split(' ').map(Number) as unknown as Pt);
  const dots = box.querySelectorAll('[data-place]');
  const places = [...pick.options].slice(2).map((o, i) => ({ name: o.value, x: Number(o.dataset.x), y: Number(o.dataset.y), dot: dots[i] }));

  let named: (typeof places)[number] | undefined;
  let inCity = false;
  let pin: Pt | null = null;
  /** The town that was tapped or picked. Empty between towns. */
  let town = '';

  const show = ([x, y]: Pt) => {
    const o = toOutline(ring, x, y);
    inCity = o.inside;
    const km = o.inside ? 0 : o.d / unit;
    const extra = km > free;
    named?.dot?.classList.remove('on');
    named = undefined;
    let least = NEAR_KM * unit;
    if (!o.inside)
      for (const p of places) {
        const d = Math.hypot(p.x - x, p.y - y);
        if (d < least) [least, named] = [d, p];
      }
    named?.dot?.classList.add('on');
    box.style.setProperty('--x', `${(100 * x) / size}%`);
    box.style.setProperty('--y', `${(100 * y) / size}%`);
    Object.entries({ x1: x, y1: y, x2: o.inside ? x : o.x, y2: o.inside ? y : o.y }).forEach(([k, v]) => line.setAttribute(k, v.toFixed(1)));
    name.hidden = !named;
    name.textContent = named?.name ?? '';
    verdict.textContent = (extra ? words.extra : words.included) ?? '';
    // The figure never contradicts the answer: where 20 km are included, 20.3 km reads 21.
    const about = extra ? Math.max(free + 1, Math.round(km)) : Math.max(1, Math.round(km));
    away.textContent = (o.inside ? words.inside : words.away?.replace('{n}', String(about))) ?? '';
    box.classList.add('live');
    box.classList.toggle('extra', extra);
    box.classList.toggle('low', y < size * 0.24);
    map.dataset.active = extra ? 'travel' : 'site';
  };
  /** Back to the place that was tapped or picked, or to the map as it loaded. */
  const rest = () => {
    if (pin) return show(pin);
    named?.dot?.classList.remove('on');
    box.classList.remove('live');
    map.dataset.active = 'site';
  };

  /** The answer in words, and the town for the form. */
  const answer = () => {
    tell('town', town);
    if (!pin) return said.replaceChildren();
    const text = verdict.textContent ?? '';
    const small = document.createElement('small');
    small.textContent = away.textContent;
    said.classList.toggle('extra', box.classList.contains('extra'));
    said.replaceChildren(town ? `${town}: ${text.charAt(0).toLowerCase()}${text.slice(1)}` : text, small);
  };

  /** After a tap or a drag: the list shows the town under the marker, if there is one. */
  const settle = () => {
    town = named?.name ?? (inCity ? (pick.options[1]?.value ?? '') : '');
    pick.value = town;
    // On a phone the answer opens above the map. The page moves with it, so the map stays under the finger.
    const top = box.getBoundingClientRect().top;
    answer();
    scrollBy({ top: box.getBoundingClientRect().top - top, behavior: 'instant' });
  };

  const at = (e: MouseEvent): Pt => {
    const r = svg.getBoundingClientRect();
    const on = (v: number, from: number, length: number) => Math.max(0, Math.min(size, ((v - from) / length) * size));
    return [on(e.clientX, r.left, r.width), on(e.clientY, r.top, r.height)];
  };
  // Up and down, a finger scrolls the page and the map stays as it is. It has to move sideways first.
  let from: Pt | null = null;
  box.addEventListener('pointerdown', (e) => {
    from = e.pointerType === 'touch' ? [e.clientX, e.clientY] : null;
  });
  box.addEventListener('pointermove', (e) => {
    if (from) {
      const dx = Math.abs(e.clientX - from[0]);
      if (dx < 8 || dx < Math.abs(e.clientY - from[1])) return;
      from = null;
    }
    if (e.pointerType === 'touch') pin = at(e);
    show(at(e));
  });
  box.addEventListener('pointerup', (e) => {
    if (e.pointerType === 'touch' && !from && pin) settle();
  });
  box.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'touch') rest();
  });
  box.addEventListener('click', (e) => {
    pin = at(e);
    show(pin);
    settle();
  });
  pick.addEventListener('change', () => {
    const o = pick.selectedOptions[0];
    pin = o?.value ? [Number(o.dataset.x), Number(o.dataset.y)] : null;
    town = pin ? (o?.value ?? '') : '';
    rest();
    answer();
  });
}
