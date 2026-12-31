import { reducedMotion, tell } from './util';

/** Packages: one month board, three levels. The last level chosen goes with the visitor to the form. */
export function initPackages(): void {
  const pk = document.querySelector<HTMLElement>('[data-pk]');
  if (!pk) return;
  const items = [...pk.querySelectorAll<HTMLElement>('[data-pk-item]')];
  items.forEach((it) => it.querySelectorAll<HTMLElement>('.tile:not(.off)').forEach((t, i) => t.style.setProperty('--i', String(i))));
  pk.addEventListener('change', (e) => {
    const r = e.target as HTMLInputElement;
    if (r.type !== 'radio') return;
    items.forEach((it) => {
      const on = it.dataset.pkItem === r.value;
      it.toggleAttribute('data-off', !on);
      it.classList.toggle('dev', on && !reducedMotion());
    });
    tell('package', r.value);
  });
  pk.querySelectorAll<HTMLElement>('[data-package]').forEach((a) =>
    a.addEventListener('click', () => tell('package', a.dataset.package ?? '')),
  );
}
