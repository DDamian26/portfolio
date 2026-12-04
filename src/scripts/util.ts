/** Shared helpers for the page scripts. */
export const reducedMotion = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Calls back once when the element is at least `threshold` in view. */
export function onView(el: Element, cb: () => void, threshold = 0.5): void {
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          io.disconnect();
          cb();
        }
      }),
    { threshold },
  );
  io.observe(el);
}
