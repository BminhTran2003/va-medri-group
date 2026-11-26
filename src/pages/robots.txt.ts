import type { APIRoute } from 'astro';
import { withBase } from '../i18n/routes';

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nDisallow: ${withBase('/admin/')}\n\nSitemap: ${new URL(withBase('/sitemap-index.xml'), site)}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
