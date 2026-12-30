import { defineMiddleware } from 'astro:middleware';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { SITE, PROGRAMS, METHODOLOGY_PILLARS, FAQS } from '@/data/site';

let cachedHomeHtml: string | null = null;

async function getPrerenderedHomeHtml(): Promise<string | null> {
  if (cachedHomeHtml) return cachedHomeHtml;

  const candidates = [
    path.resolve(process.cwd(), 'client/home-static/index.html'),
    path.resolve(process.cwd(), 'dist/client/home-static/index.html'),
    path.resolve(process.cwd(), 'public_html/client/home-static/index.html'),
  ];

  for (const candidate of candidates) {
    try {
      const html = await readFile(candidate, 'utf-8');
      if (html && html.includes('<!DOCTYPE html') || html.includes('<!doctype html')) {
        cachedHomeHtml = html;
        return html;
      }
    } catch {
      // Try next candidate path
    }
  }

  return null;
}

function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const lower = acceptHeader.toLowerCase();
  if (!lower.includes('text/markdown')) return false;
  if (!lower.includes('text/html')) return true;

  const parseQ = (mime: string): number => {
    const match = lower.match(new RegExp(`${mime.replace('/', '\\/')}(?:[^,]*;\\s*q=([0-9.]+))?`));
    if (!match) return 0;
    return match[1] ? Number.parseFloat(match[1]) : 1;
  };
  return parseQ('text/markdown') >= parseQ('text/html');
}

function buildHomepageMarkdown(): string {
  const programLines = PROGRAMS.map(
    (p) =>
      `### ${p.label} (${p.ageRange})\n- Horario: ${p.schedule}\n- Grupo: ${p.groupSize}\n- Colegiatura: ${p.tuition}\n- Enfoque: ${p.description}\n- Objetivos: ${p.objectives.join(' · ')}`,
  ).join('\n\n');

  const pillarLines = METHODOLOGY_PILLARS.map(
    (m) => `- **${m.title}**: ${m.description} (${m.highlight})`,
  ).join('\n');

  const faqLines = FAQS.map((f) => `### ${f.question}\n${f.answer}`).join('\n\n');

  return `# ${SITE.name} — ${SITE.tagline}

> Educación preescolar bilingüe (español–inglés) y sensorial con pedagogía Montessori para niños de 2 a 5 años en Ciudad de México. Grupos reducidos (proporción 1:6), cocina orgánica propia y 650 m² de jardín educativo.

- Sitio web: ${SITE.url}
- Nosotros: ${SITE.url}/nosotros
- Contacto y admisiones: ${SITE.url}/contacto
- Folleto y colegiaturas: ${SITE.url}/folleto-luma-kinder.html
- Política de privacidad: ${SITE.url}/privacidad
- Resumen LLMs: ${SITE.url}/llms.txt

## Programas y Colegiaturas

${programLines}

## Metodología Pedagógica

${pillarLines}

## Seguridad e Instalaciones

- Acceso biométrico exclusivo para tutores acreditados y circuito cerrado en áreas comunes.
- Aulas ventiladas con luz natural y mobiliario ergonómico de madera certificada.
- Enfermería pediátrica en sitio y cocina orgánica propia avalada por nutrióloga.
- Dirección Pedagógica: Mtra. Sofía Valdés (16 años en educación inicial).

## Preguntas Frecuentes

${faqLines}

## Contacto y Admisiones

- Teléfono / WhatsApp: ${SITE.phoneDisplay}
- Correo: ${SITE.email}
- Dirección: ${SITE.address}
- Horario: ${SITE.hours}
`;
}

const DISCOVERY_LINK_HEADER = [
  '</llms.txt>; rel="describedby"; type="text/markdown"',
  '</sitemap.xml>; rel="sitemap"; type="application/xml"',
  '</.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"',
].join(', ');

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  const method = context.request.method.toUpperCase();

  if (!context.isPrerendered && (pathname === '/home-static' || pathname === '/home-static/')) {
    return Response.redirect(new URL('/', context.url.origin), 301);
  }

  if ((pathname === '/' || pathname === '') && (method === 'GET' || method === 'HEAD')) {
    if (prefersMarkdown(context.request.headers.get('accept'))) {
      const body = method === 'HEAD' ? null : buildHomepageMarkdown();
      return new Response(body, {
        status: 200,
        headers: {
          'Content-Type': 'text/markdown; charset=utf-8',
          Vary: 'Accept',
          Link: DISCOVERY_LINK_HEADER,
          'Cache-Control': 'public, max-age=300',
        },
      });
    }

    const staticHtml = await getPrerenderedHomeHtml();
    if (staticHtml) {
      return new Response(method === 'HEAD' ? null : staticHtml, {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          Vary: 'Accept',
          Link: DISCOVERY_LINK_HEADER,
          'Cache-Control': 'public, max-age=0, s-maxage=300, stale-while-revalidate=600',
        },
      });
    }
  }

  const response = await next();
  const contentType = response.headers.get('content-type') ?? '';

  if (contentType.includes('text/html')) {
    const headers = new Headers(response.headers);
    headers.set('Link', DISCOVERY_LINK_HEADER);
    headers.append('Vary', 'Accept');
    if (pathname === '/' && !headers.has('Cache-Control')) {
      headers.set('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=600');
    }
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  return response;
});
