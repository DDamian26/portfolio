/** Header: the page's own playhead, the menu closing after a link, and the language link keeping the section. */
export function initHeader(): void {
  const prog = document.querySelector<HTMLElement>('[data-progress]');
  const menu = document.querySelector<HTMLDetailsElement>('[data-menu]');
  if (prog) {
    const bar = prog.parentElement as HTMLElement;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.setProperty('--p', String(max > 0 ? Math.min(1, scrollY / max) : 0));
    };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll, { passive: true });
    onScroll();
  }
  menu?.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) menu.open = false;
  });
  // The language link keeps the visitor on the same section: both pages share the section ids.
  document.querySelectorAll<HTMLAnchorElement>('.langs a:not([aria-current])').forEach((a) =>
    a.addEventListener('click', () => {
      if (location.hash) a.href = a.href.split('#')[0] + location.hash;
    }),
  );
}
