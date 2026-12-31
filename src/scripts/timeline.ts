import { onView, reducedMotion } from './util';

/**
 * Month timeline: one playhead, nine columns, six stages: the four weeks are one. As in editing software, the playhead is where the
 * pointer is, with nothing easing in between: a mouse moves it by hovering or dragging, a finger by
 * pressing or dragging sideways (vertical scroll stays free). The stage it stands on shows in the
 * inspector. The keyboard moves it stage by stage through a visually hidden range input.
 * One tour of the stages, under five seconds, when the panel is 55% in view; any input stops it for good.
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
  const starts = insps.map((el) => Number(el.dataset.insp));
  /** Columns on the tracks. */
  const N = insps.reduce((sum, el) => sum + Number(el.dataset.span), 0);
  /** The stage that a column belongs to. */
  const stageOf = (c: number) => starts.filter((from) => from <= c).length - 1;
  /** Where the playhead stands, in stages from the start: 3.5 is halfway through the fourth. */
  let pos = 0;
  let stage = -1;
  let touched = false;
  let timer = 0;

  // The tracks on screen, in px. Two stages meet in the middle of the gap between their clips.
  let left = 0;
  let start = 0;
  let step = 1;
  const measure = () => {
    const r = grid.getBoundingClientRect();
    const h = head.getBoundingClientRect().width;
    left = r.left;
    start = h + (parseFloat(getComputedStyle(grid).columnGap) || 0) / 2;
    step = (r.width - h) / N;
  };
  const place = () => ph.style.setProperty('--x', `${start + pos * step}px`);
  const refit = () => {
    measure();
    place();
  };
  /** Puts the playhead at `next` and shows the stage under it. `follow`: a pointer is moving it. */
  const move = (next: number, follow = false) => {
    pos = Math.max(0, Math.min(N, next));
    grid.classList.toggle('scrub', follow);
    place();
    const s = stageOf(Math.min(N - 1, Math.floor(pos)));
    if (s === stage) return;
    stage = s;
    range.value = String(s);
    range.setAttribute('aria-valuetext', insps[s]?.querySelector('.insp-when b')?.textContent ?? '');
    insps.forEach((el, i) => {
      el.hidden = i !== s;
    });
    clips.forEach((el) => el.classList.toggle('on', stageOf(Number(el.dataset.col)) === s));
  };
  const stop = () => {
    touched = true;
    clearInterval(timer);
  };
  const follow = (e: PointerEvent) => {
    stop();
    move((e.clientX - left - start) / step, true);
  };

  grid.classList.add('live');
  measure();
  move(0);
  range.addEventListener('input', () => {
    stop();
    move(starts[Number(range.value)] ?? 0);
  });
  grid.addEventListener('pointerenter', measure);
  grid.addEventListener('pointerdown', (e) => {
    grid.setPointerCapture(e.pointerId); // held down, it keeps following outside the tracks
    follow(e);
  });
  grid.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse' || e.buttons) follow(e);
  });
  addEventListener('resize', refit);
  if ('ResizeObserver' in window) new ResizeObserver(refit).observe(grid);
  if (!reducedMotion())
    onView(
      tl,
      () => {
        if (touched) return;
        let s = 0;
        timer = window.setInterval(() => {
          s++;
          if (s >= insps.length) clearInterval(timer);
          move(starts[s] ?? 0);
        }, 800);
      },
      0.55,
    );
}
