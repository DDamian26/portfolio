/**
 * /sitemap.xml: the pages search engines should list, each with its counterpart in the other
 * language. The thank-you pages, the 404 page and /styleguide/ carry noindex and are left out.
 */
import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { routes } from '../lib/routes';

const listed = [routes.home, routes.privacy];

export const GET: APIRoute = () => {
  const abs = (path: string) => new URL(path, site.url).href;
  const entries = listed.flatMap((page) =>
    (['pl', 'en'] as const).map(
      (lang) =>
        `  <url>\n    <loc>${abs(page[lang])}</loc>\n` +
        `    <xhtml:link rel="alternate" hreflang="pl" href="${abs(page.pl)}"/>\n` +
        `    <xhtml:link rel="alternate" hreflang="en" href="${abs(page.en)}"/>\n` +
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(page.pl)}"/>\n  </url>`,
    ),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
};
