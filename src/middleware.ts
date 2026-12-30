import { defineMiddleware } from 'astro:middleware';
import { SITE, PROGRAMS, METHODOLOGY_PILLARS, FAQS } from '@/data/site';

function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const lower = acceptHeader.toLowerCase();
  if (!lower.includes('text/markdown')) return false;
  if (!lower.includes('text/html')) return true;

  // Compare quality weights when both text/markdown and text/html are listed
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
- Tour escolar: Visita guiada individual de 45 minutos sin costo (${SITE.url}/#admisiones)
- Folleto imprimible: ${SITE.url}/folleto-luma-kinder.html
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
  '</sitemap-index.xml>; rel="sitemap"; type="application/xml"',
  '</.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"',
].join(', ');

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  const method = context.request.method.toUpperCase();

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
