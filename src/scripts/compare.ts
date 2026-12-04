/**
 * Before and after (brief 6.3). Press and hold the reel to see the other version; the switch sets
 * the resting version, so it is also the complete keyboard path.
 *
 * Stand-in slates: a finger waits 140ms before the flip, so scrolling past the phone never flashes
 * the original. A mouse flips at once, because a slate has nothing to pause.
 *
 * Real video ([data-video]): a tap under 200ms plays and pauses, a hold of 200ms or more compares,
 * for every pointer. Nothing loads but the posters until the first press, which starts both videos
 * inside the same handler, muted, as iOS requires; the hidden one stops again at once. Only the
 * version on show is ever audible, and only after the sound button. The held version plays from the
 * matching moment (sync pairs, src/lib/media.ts). One video plays at a time across the page.
 * Versions switch with `visibility` only: nothing else on or around the layers, for iOS video.
 */
import { mapTime, type Timing } from '../lib/media';

type Version = 'raw' | 'edit';

const HOLD_SLATE_MS = 140;
const HOLD_VIDEO_MS = 200;

/** The player that is playing now, so starting another stops it. */
let stopCurrent: (() => void) | null = null;
function claim(stop: () => void) {
  if (stopCurrent && stopCurrent !== stop) stopCurrent();
  stopCurrent = stop;
}

export function initCompare(): void {
  document.querySelectorAll<HTMLElement>('[data-cmp]').forEach(init);
}

function init(cmp: HTMLElement): void {
  const screen = cmp.querySelector<HTMLElement>('[data-screen]');
  const tag = cmp.querySelector<HTMLElement>('[data-tag]');
  const idx = cmp.querySelector<HTMLElement>('[data-idx]');
  if (!screen || !tag || !idx) return;
  const vers = [...cmp.querySelectorAll<HTMLButtonElement>('[data-ver]')];
  const infos = [...cmp.querySelectorAll<HTMLElement>('[data-sample]')];
  const picks = [...cmp.querySelectorAll<HTMLButtonElement>('[data-pick]')];
  const nums = [...cmp.querySelectorAll<HTMLElement>('[data-slate-n]')];
  const video = cmp.hasAttribute('data-video') ? player(cmp, screen) : null;
  let resting: Version = 'edit';
  let shown: Version = 'edit';

  const show = (v: Version) => {
    shown = v;
    cmp.classList.toggle('is-raw', v === 'raw');
    tag.textContent = cmp.dataset[v] ?? '';
    vers.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ver === v)));
  };
  const flip = (v: Version) => {
    if (v === shown) return;
    const from = shown;
    show(v);
    video?.flip(from, v);
  };
  const other = (v: Version): Version => (v === 'raw' ? 'edit' : 'raw');

  vers.forEach((b) =>
    b.addEventListener('click', () => {
      resting = b.dataset.ver === 'raw' ? 'raw' : 'edit';
      flip(resting);
    }),
  );

  // Press and hold. Vertical scroll stays free (touch-action: pan-y); a scroll cancels the pointer.
  let timer = 0;
  let downAt = -1;
  let holding = false;
  let tapped = false;
  screen.addEventListener('pointerdown', (e) => {
    if (e.button || (e.target as Element).closest('button')) return;
    try {
      screen.setPointerCapture(e.pointerId);
    } catch {
      /* the pointer may already be gone */
    }
    tapped = false;
    downAt = e.timeStamp;
    const hold = () => {
      holding = true;
      flip(other(resting));
    };
    if (!video && e.pointerType === 'mouse') hold();
    else timer = window.setTimeout(hold, video ? HOLD_VIDEO_MS : HOLD_SLATE_MS);
  });
  const release = (e: PointerEvent, maybeTap: boolean) => {
    clearTimeout(timer);
    if (holding) {
      holding = false;
      flip(resting);
    } else if (maybeTap && downAt >= 0 && e.timeStamp - downAt < HOLD_VIDEO_MS) {
      tapped = true;
    }
    downAt = -1;
  };
  screen.addEventListener('pointerup', (e) => release(e, true));
  screen.addEventListener('pointercancel', (e) => release(e, false));
  screen.addEventListener('lostpointercapture', (e) => release(e, false));
  // The tap acts in the click that follows it: a click is a user gesture everywhere, iOS included.
  screen.addEventListener('click', (e) => {
    if ((e.target as Element).closest('button') || !tapped) return;
    tapped = false;
    video?.toggle();
  });
  screen.addEventListener('contextmenu', (e) => e.preventDefault());

  picks.forEach((b) =>
    b.addEventListener('click', () => {
      const i = Number(b.dataset.pick);
      const n = String(i + 1).padStart(2, '0');
      infos.forEach((s, k) => {
        s.hidden = k !== i;
      });
      picks.forEach((p) => p.setAttribute('aria-pressed', String(p === b)));
      idx.textContent = n;
      nums.forEach((el) => {
        el.textContent = n;
      });
      video?.pick(i);
      resting = 'edit';
      show('edit');
    }),
  );

  cmp.querySelectorAll<HTMLButtonElement>('[data-at]').forEach((b) =>
    b.addEventListener('click', () => video?.jump(Number(b.dataset.at), shown)),
  );
}

/** The video half: two stacked videos per sample, driven by the gestures above. */
function player(cmp: HTMLElement, screen: HTMLElement) {
  const reels = [...screen.querySelectorAll<HTMLElement>('[data-reel]')];
  const playBtn = cmp.querySelector<HTMLButtonElement>('[data-play]');
  const soundBtn = cmp.querySelector<HTMLButtonElement>('[data-sound]');
  const prog = cmp.querySelector<HTMLElement>('[data-prog]');
  const phone = matchMedia(`(max-width: ${cmp.dataset.phone ?? 767}px)`);
  const pending = new WeakMap<HTMLVideoElement, number>();
  let reel = 0;
  let shown: Version = 'edit';
  let playing = false;
  let sound = false;
  let frame = 0;

  const el = () => reels[reel] as HTMLElement;
  const vid = (v: Version) => el().querySelector<HTMLVideoElement>(`video[data-v="${v}"]`) as HTMLVideoElement;
  const timing = (): Timing => JSON.parse(el().dataset.timing ?? '{}') as Timing;
  const started = () => el().hasAttribute('data-started');

  const setPlaying = (p: boolean) => {
    playing = p;
    cmp.classList.toggle('is-playing', p);
    playBtn?.setAttribute('aria-label', (p ? cmp.dataset.pause : cmp.dataset.play) ?? '');
    cancelAnimationFrame(frame);
    if (p) frame = requestAnimationFrame(tick);
  };
  const progress = () => {
    const v = vid(shown);
    if (prog && v.duration) prog.style.width = `${(100 * v.currentTime) / v.duration}%`;
  };
  const tick = () => {
    progress();
    if (playing) frame = requestAnimationFrame(tick);
  };
  /** Only the version on show is ever audible, and only once the visitor turned sound on. */
  const applySound = () => {
    (['edit', 'raw'] as const).forEach((v) => {
      vid(v).muted = !(sound && v === shown);
    });
    cmp.classList.toggle('has-sound', sound);
    soundBtn?.setAttribute('aria-label', (sound ? cmp.dataset.soundOff : cmp.dataset.soundOn) ?? '');
  };
  /** A seek before the file is known waits for its metadata. */
  const seek = (v: HTMLVideoElement, t: number) => {
    pending.set(v, t);
    try {
      v.currentTime = t;
    } catch {
      /* applied on loadedmetadata */
    }
    if (v.readyState >= 1) pending.delete(v);
  };
  const choose = (v: HTMLVideoElement) => {
    if (v.getAttribute('src')) return;
    const small = v.dataset.srcSmall;
    v.src = (phone.matches && small ? small : v.dataset.src) ?? '';
  };

  const pause = () => {
    reels.forEach((r) => r.querySelectorAll('video').forEach((v) => v.pause()));
    setPlaying(false);
  };
  const play = () => {
    claim(pause);
    applySound();
    const v = vid(shown);
    setPlaying(true);
    v.play().catch((e: unknown) => {
      if (vid(shown) === v) setPlaying(false);
      console.warn('The video could not play.', e);
    });
  };
  /** The first press on this sample. Both videos start inside the visitor's gesture. */
  const start = (at?: number) => {
    claim(pause);
    const cur = vid(shown);
    const hidden = vid(shown === 'edit' ? 'raw' : 'edit');
    [cur, hidden].forEach((v) => {
      choose(v);
      v.preload = 'auto';
      v.muted = true;
    });
    if (at !== undefined) seek(cur, at);
    el().setAttribute('data-started', '');
    hidden
      .play()
      .then(() => {
        if (vid(shown) !== hidden || !playing) hidden.pause();
      })
      .catch(() => {});
    play();
  };

  reels.forEach((r) =>
    r.querySelectorAll('video').forEach((v) => {
      v.addEventListener('loadedmetadata', () => {
        const t = pending.get(v);
        if (t !== undefined) v.currentTime = t;
        pending.delete(v);
      });
      v.addEventListener('loadeddata', () => v.setAttribute('data-ready', ''));
      v.addEventListener('seeked', progress);
      v.addEventListener('ended', () => {
        if (v === vid(shown)) setPlaying(false);
      });
      v.addEventListener('error', () => {
        v.removeAttribute('data-ready');
        if (v === vid(shown)) setPlaying(false);
        console.warn(`The video ${v.currentSrc || v.dataset.src} could not load (error ${v.error?.code ?? '?'}).`);
      });
    }),
  );

  playBtn?.addEventListener('click', () => toggle());
  soundBtn?.addEventListener('click', () => {
    sound = !sound;
    applySound();
  });
  // Stop when the phone leaves the screen or the tab is hidden.
  new IntersectionObserver(([e]) => {
    if (e && !e.isIntersecting && playing) pause();
  }).observe(screen);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && playing) pause();
  });

  const toggle = () => {
    if (!started()) start();
    else if (playing) pause();
    else play();
  };

  return {
    toggle,
    /** Show the other version from the matching moment. */
    flip(from: Version, to: Version) {
      shown = to;
      if (!started()) return;
      const a = vid(from);
      const b = vid(to);
      seek(b, mapTime(timing(), a.currentTime, to));
      a.pause();
      applySound();
      if (playing) b.play().catch(() => {});
      progress();
    },
    /** Choosing another sample stops the current one. */
    pick(i: number) {
      pause();
      reel = i;
      shown = 'edit';
      applySound();
      progress();
      if (prog && !started()) prog.style.width = '0';
    },
    /** A row under "Co się zmieniło": its time is in the edit. */
    jump(at: number, on: Version) {
      shown = on;
      const t = on === 'edit' ? at : mapTime(timing(), at, 'raw');
      if (!started()) return start(t);
      seek(vid(on), t);
      if (!playing) play();
      progress();
    },
  };
}
