import { reducedMotion } from './util';

/** Packages: one month board, three levels. The package buttons also preselect the form. */
export function initPackages(): void {
  const pk = document.querySelector<HTMLElement>('[data-pk]');
  if (!pk) return;
  const items = [...pk.querySelectorAll<HTMLElement>('[data-pk-item]')];
  items.forEach((it) => it.querySelectorAll<HTMLElement>('.tile:not(.off)').forEach((t, i) => t.style.setProperty('--i', String(i))));
  pk.addEventListener('change', (e) => {
    const r = e.target as HTMLInputElement;
    if (r.type !== 'radio') return;
    if (r.name === 'niche') {
      pk.querySelectorAll<HTMLElement>('.topics').forEach((ol) => {
        ol.hidden = ol.dataset.niche !== r.value;
      });
      return;
    }
    items.forEach((it) => {
      const on = it.dataset.pkItem === r.value;
      it.toggleAttribute('data-off', !on);
      it.classList.toggle('dev', on && !reducedMotion());
    });
  });
  pk.querySelectorAll<HTMLElement>('[data-package]').forEach((a) =>
    a.addEventListener('click', () => {
      const sel = document.querySelector<HTMLSelectElement>('[data-package-select]');
      if (sel && a.dataset.package) sel.value = a.dataset.package;
    }),
  );
}
