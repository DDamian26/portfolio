/**
 * One green button on screen at a time. While a green button of the page itself is in view, the one
 * in the header turns into an outline and the phone bar stays away. The bar also waits until the
 * first screen's buttons are gone, and never covers the form.
 */
export function initBar(): void {
  const bar = document.querySelector<HTMLElement>('[data-bar]');
  const cta = document.querySelector('.mast-cta');
  const first = document.querySelector('[data-hero-actions]');
  const audit = document.querySelector('#audit');
  if (!bar || !first || !audit || !('IntersectionObserver' in window)) return;
  const green = [...document.querySelectorAll('main .btn-acc')];
  const seen = new Set<Element>();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      const busy = green.some((b) => seen.has(b));
      cta?.classList.toggle('quiet', busy);
      bar.classList.toggle('show', !busy && !seen.has(first) && !seen.has(audit));
    },
    { rootMargin: '-68px 0px 0px' },
  );
  [first, audit, ...green].forEach((el) => io.observe(el));
}
