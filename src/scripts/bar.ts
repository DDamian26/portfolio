/** Phone bar: shows once the hero button is gone, hides while the audit section is on screen. */
export function initBar(): void {
  const bar = document.querySelector<HTMLElement>('[data-bar]');
  const cta = document.querySelector('[data-hero-actions]');
  const audit = document.querySelector('#audit');
  if (!bar || !cta || !audit || !('IntersectionObserver' in window)) return;
  const seen = new Map<Element, boolean>();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => seen.set(e.target, e.isIntersecting));
    bar.classList.toggle('show', seen.get(cta) === false && !seen.get(audit));
  });
  io.observe(cta);
  io.observe(audit);
}
