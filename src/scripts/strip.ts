import { onView, reducedMotion } from './util';

/** Hero strip: one shoot day becomes eight reels. The rest state is the finished strip. */
export function initStrip(): void {
  const el = document.querySelector<HTMLElement>('[data-strip]');
  if (!el || reducedMotion()) return;
  const grid = el.querySelector<HTMLElement>('.strip-grid');
  const ph = el.querySelector<HTMLElement>('.ph');
  const count = el.querySelector<HTMLElement>('[data-count]');
  if (!grid || !ph || !count) return;
  const tiles = [...grid.querySelectorAll<HTMLElement>('.tile')];
  const total = count.dataset.count ?? '';
  let running = false;
  const play = () => {
    if (running) return;
    running = true;
    const g = grid.getBoundingClientRect();
    const W = g.width;
    const xs = tiles.map((t) => {
      const r = t.getBoundingClientRect();
      return r.left - g.left + r.width / 2;
    });
    tiles.forEach((t) => t.classList.add('off'));
    count.textContent = '0';
    ph.style.opacity = '1';
    const t0 = performance.now();
    const D = 2600;
    const frame = (now: number) => {
      const p = Math.min(1, (now - t0) / D);
      const x = p * W;
      let n = 0;
      ph.style.transform = `translateX(${x}px)`;
      tiles.forEach((t, i) => {
        const on = x >= (xs[i] ?? 0);
        t.classList.toggle('off', !on);
        if (on) n++;
      });
      count.textContent = String(n);
      if (p < 1) {
        requestAnimationFrame(frame);
        return;
      }
      ph.style.opacity = '0';
      count.textContent = total;
      running = false;
    };
    requestAnimationFrame(frame);
  };
  onView(el, () => setTimeout(play, 600), 0.6);
  el.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') play();
  });
}
