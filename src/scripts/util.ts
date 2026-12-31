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

/**
 * Puts what the visitor pressed elsewhere on the page into the form, which then does not ask for it.
 * An empty value takes back only what the page itself wrote, never what the visitor typed.
 */
export function tell(field: 'industry' | 'town' | 'package', value: string): void {
  const el = document.querySelector<HTMLInputElement | HTMLSelectElement>(`[data-form] [name="${field}"]`);
  if (!el || (!value && el.value !== el.dataset.told)) return;
  el.value = value;
  el.dataset.told = value;
  el.dispatchEvent(new Event('change', { bubbles: true }));
}
