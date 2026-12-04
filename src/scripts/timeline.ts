import { onView, reducedMotion } from './util';

/**
 * Month timeline: one playhead, nine stages. A mouse moves it by hovering, a finger by pressing or
 * dragging sideways (vertical scroll stays free), the keyboard through a visually hidden range input.
 * One tour of the stages when the panel is 55% in view; any input stops it for good.
 */
export function initTimeline(): void {
  const tl = document.querySelector<HTMLElement>('[data-tl]');
  if (!tl) return;
  const grid = tl.querySelector<HTMLElement>('.tl-grid');
  const range = tl.querySelector<HTMLInputElement>('.tl-range');
  const ph = tl.querySelector<HTMLElement>('.tl-ph');
  const head = tl.querySelector<HTMLElement>('.tl-head');
  if (!grid || !range || !ph || !head) return;
  const insps = [...tl.querySelectorAll<HTMLElement>('.insp')];
  const clips = [...grid.querySelectorAll<HTMLElement>('[data-col]')];
  const N = insps.length;
  let col = -1;
  let touched = false;
  let timer = 0;

  const geo = () => {
    const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
    const h = head.getBoundingClientRect().width;
    return { gap, h, w: (grid.clientWidth - h - N * gap) / N };
  };
  // The playhead sits in the gap before the stage in hand, so it never crosses a clip's words.
  const place = () => {
    const q = geo();
    ph.style.setProperty('--x', `${q.h + q.gap / 2 + col * (q.w + q.gap)}px`);
  };
  const set = (next: number) => {
    const c = Math.max(0, Math.min(N - 1, next));
    if (c === col) return;
    col = c;
    range.value = String(c);
    range.setAttribute('aria-valuetext', insps[c]?.querySelector('.insp-when b')?.textContent ?? '');
    insps.forEach((el, i) => {
      el.hidden = i !== c;
    });
    clips.forEach((el) => {
      const a = Number(el.dataset.col);
      const s = Number(el.dataset.span ?? 1);
      el.classList.toggle('on', c >= a && c < a + s);
    });
    place();
  };
  const fromX = (x: number) => {
    const q = geo();
    return Math.floor((x - grid.getBoundingClientRect().left - q.h - q.gap / 2) / (q.w + q.gap));
  };
  const stop = () => {
    touched = true;
    clearInterval(timer);
  };

  grid.classList.add('live');
  set(0);
  range.addEventListener('input', () => {
    stop();
    set(Number(range.value));
  });
  grid.addEventListener('pointerdown', (e) => {
    stop();
    set(fromX(e.clientX));
  });
  grid.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse' || e.buttons) {
      stop();
      set(fromX(e.clientX));
    }
  });
  addEventListener('resize', place);
  if ('ResizeObserver' in window) new ResizeObserver(place).observe(grid);
  if (!reducedMotion())
    onView(
      tl,
      () => {
        if (touched) return;
        let c = 0;
        timer = window.setInterval(() => {
          c++;
          if (c >= N) {
            clearInterval(timer);
            set(0);
          } else set(c);
        }, 850);
      },
      0.55,
    );
}
