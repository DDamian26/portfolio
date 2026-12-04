/**
 * Before and after with the stand-in slates: press and hold the reel to see the original; the
 * switch sets the resting version, so it is also the complete keyboard path.
 * A finger waits 140ms before the flip, so scrolling past the phone never flashes the original.
 * (A mouse flips at once here because a slate has nothing to pause. Real video splits tap and hold.)
 */
type Version = 'raw' | 'edit';

export function initCompare(): void {
  const cmp = document.querySelector<HTMLElement>('[data-cmp]');
  if (!cmp) return;
  const screen = cmp.querySelector<HTMLElement>('[data-screen]');
  const tag = cmp.querySelector<HTMLElement>('[data-tag]');
  const idx = cmp.querySelector<HTMLElement>('[data-idx]');
  if (!screen || !tag || !idx) return;
  const vers = [...cmp.querySelectorAll<HTMLButtonElement>('[data-ver]')];
  const samples = [...cmp.querySelectorAll<HTMLElement>('[data-sample]')];
  const picks = [...cmp.querySelectorAll<HTMLButtonElement>('[data-pick]')];
  const nums = [...cmp.querySelectorAll<HTMLElement>('[data-slate-n]')];
  let sticky: Version = 'edit';
  let hold = 0;

  const show = (v: Version) => {
    cmp.classList.toggle('is-raw', v === 'raw');
    tag.textContent = cmp.dataset[v] ?? '';
    vers.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ver === v)));
  };
  vers.forEach((b) =>
    b.addEventListener('click', () => {
      sticky = b.dataset.ver === 'raw' ? 'raw' : 'edit';
      show(sticky);
    }),
  );
  screen.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    try {
      screen.setPointerCapture(e.pointerId);
    } catch {
      /* the pointer may already be gone */
    }
    const flip = () => show(sticky === 'raw' ? 'edit' : 'raw');
    if (e.pointerType === 'mouse') flip();
    else hold = window.setTimeout(flip, 140);
  });
  (['pointerup', 'pointercancel', 'lostpointercapture'] as const).forEach((type) =>
    screen.addEventListener(type, () => {
      clearTimeout(hold);
      show(sticky);
    }),
  );
  screen.addEventListener('contextmenu', (e) => e.preventDefault());
  picks.forEach((b) =>
    b.addEventListener('click', () => {
      const i = Number(b.dataset.pick);
      const n = String(i + 1).padStart(2, '0');
      samples.forEach((s, k) => {
        s.hidden = k !== i;
      });
      picks.forEach((p) => p.setAttribute('aria-pressed', String(p === b)));
      idx.textContent = n;
      nums.forEach((el) => {
        el.textContent = n;
      });
      sticky = 'edit';
      show('edit');
    }),
  );
}
