import type { APIRoute } from 'astro';
import { SITE } from '@/data/site';

export const prerender = false;

const ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/nosotros', priority: '0.8', changefreq: 'monthly' },
  { path: '/contacto', priority: '0.8', changefreq: 'monthly' },
  { path: '/privacidad', priority: '0.5', changefreq: 'yearly' },
  { path: '/folleto-luma-kinder.html', priority: '0.7', changefreq: 'monthly' },
];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString();
  const urls = ROUTES.map(
    (r) =>
      `  <url>\n    <loc>${SITE.url}${r.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`,
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
