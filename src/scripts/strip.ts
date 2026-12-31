import { tell } from './util';

/**
 * Hero strip: the trade switch and the eight tiles. A press on a tile shows a topic for the chosen
 * trade under the strip. Choosing a trade also tells the form, so it does not ask again.
 */
export function initStrip(): void {
  const strip = document.querySelector<HTMLElement>('[data-strip]');
  const grid = strip?.querySelector<HTMLElement>('.strip-grid');
  if (!strip || !grid) return;
  const trades = [...strip.querySelectorAll<HTMLButtonElement>('[data-trade]')];
  const topics = [...strip.querySelectorAll<HTMLElement>('[data-topic]')];
  let trade = trades[0]?.dataset.trade ?? '';
  let reel = 0;

  // In the HTML the tiles are a picture. Only here do they become something to press.
  grid.setAttribute('role', 'group');
  const tiles = [...grid.querySelectorAll<HTMLElement>('.tile')].map((tile, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = tile.className;
    b.textContent = tile.textContent;
    b.setAttribute('aria-label', `${strip.dataset.reel} ${tile.textContent}`);
    b.addEventListener('click', () => {
      reel = i;
      show();
    });
    tile.replaceWith(b);
    return b;
  });
  const show = () => {
    trades.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.trade === trade)));
    tiles.forEach((b, i) => b.setAttribute('aria-pressed', String(i === reel)));
    topics.forEach((p) => {
      p.hidden = p.dataset.topic !== `${trade}-${reel}`;
    });
  };
  trades.forEach((b) =>
    b.addEventListener('click', () => {
      trade = b.dataset.trade ?? trade;
      show();
      tell('industry', trade);
    }),
  );
  show();
}
