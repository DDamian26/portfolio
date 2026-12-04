/**
 * /robots.txt. The production site invites crawlers and points to the sitemap. Preview builds turn
 * them away, so a preview address never competes with www.damiankaczor.com.
 */
import type { APIRoute } from 'astro';
import { isProduction, site } from '../config/site';

export const GET: APIRoute = () => {
  const body = isProduction
    ? `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${new URL('/sitemap.xml', site.url).href}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
