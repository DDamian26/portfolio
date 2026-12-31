/** Header: the menu marks the section on screen and closes after a link, and the language link keeps the section. */
export function initHeader(): void {
  const menu = document.querySelector<HTMLDetailsElement>('[data-menu]');
  menu?.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) menu.open = false;
  });
  // The section on screen is the one that crosses a line a third of the way down the window.
  const links = new Map<Element, HTMLAnchorElement[]>();
  document.querySelectorAll<HTMLAnchorElement>('.mast nav a[href^="#"]:not(.btn)').forEach((a) => {
    const section = document.querySelector(a.hash);
    if (section) links.set(section, [...(links.get(section) ?? []), a]);
  });
  if (links.size && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          links.get(e.target)?.forEach((a) => (e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))),
        ),
      { rootMargin: '-35% 0px -65% 0px' },
    );
    links.forEach((_, section) => io.observe(section));
  }
  // The language link keeps the visitor on the same section: both pages share the section ids.
  document.querySelectorAll<HTMLAnchorElement>('.langs a:not([aria-current])').forEach((a) =>
    a.addEventListener('click', () => {
      if (location.hash) a.href = a.href.split('#')[0] + location.hash;
    }),
  );
}
