import type { APIRoute } from 'astro';
import { SITE, PROGRAMS, FAQS } from '@/data/site';

export const prerender = false;

const SERVER_INFO = {
  name: 'luma-kinder-mcp',
  version: '1.0.0',
};

const TOOLS = [
  {
    name: 'get_programs',
    description:
      'Devuelve los programas educativos de Luma Kinder (Pre-Kinder, Kindergarten y Actividades) con horarios, edades, cupo y colegiaturas mensuales en MXN.',
    inputSchema: {
      type: 'object',
      properties: {
        level: {
          type: 'string',
          enum: ['prekinder', 'kindergarten', 'actividades'],
          description: 'Nivel opcional para filtrar resultados',
        },
      },
    },
  },
  {
    name: 'get_faqs',
    description: 'Devuelve las preguntas frecuentes sobre admisiones, seguridad, adaptación y horarios de Luma Kinder.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
];

const RESOURCES = [
  {
    uri: `${SITE.url}/llms.txt`,
    name: 'Luma Kinder LLMs Summary',
    mimeType: 'text/markdown',
  },
  {
    uri: `${SITE.url}/llms-full.txt`,
    name: 'Luma Kinder Full Institutional Guide',
    mimeType: 'text/markdown',
  },
];

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      serverInfo: SERVER_INFO,
      protocolVersion: '2025-06-18',
      capabilities: { tools: {}, resources: {} },
      tools: TOOLS,
      resources: RESOURCES,
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    },
  );

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = (await request.json()) as {
      jsonrpc?: string;
      id?: string | number | null;
      method?: string;
      params?: Record<string, unknown>;
    };

    const id = body.id ?? null;
    const method = body.method ?? '';

    if (method === 'initialize') {
      return jsonRpcResult(id, {
        protocolVersion: '2025-06-18',
        capabilities: { tools: {}, resources: {} },
        serverInfo: SERVER_INFO,
      });
    }

    if (method === 'tools/list') {
      return jsonRpcResult(id, { tools: TOOLS });
    }

    if (method === 'resources/list') {
      return jsonRpcResult(id, { resources: RESOURCES });
    }

    if (method === 'tools/call') {
      const name = String(body.params?.name ?? '');
      const args = (body.params?.arguments ?? {}) as Record<string, unknown>;

      if (name === 'get_programs') {
        const level = typeof args.level === 'string' ? args.level : null;
        const items = level ? PROGRAMS.filter((p) => p.id === level) : PROGRAMS;
        return jsonRpcResult(id, {
          content: [{ type: 'text', text: JSON.stringify(items, null, 2) }],
        });
      }

      if (name === 'get_faqs') {
        return jsonRpcResult(id, {
          content: [{ type: 'text', text: JSON.stringify(FAQS, null, 2) }],
        });
      }

      return jsonRpcError(id, -32601, `Unknown tool: ${name}`);
    }

    return jsonRpcError(id, -32601, `Method not found: ${method}`);
  } catch {
    return jsonRpcError(null, -32700, 'Parse error');
  }
};

function jsonRpcResult(id: string | number | null, result: unknown) {
  return new Response(JSON.stringify({ jsonrpc: '2.0', id, result }), {
    status: 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

function jsonRpcError(id: string | number | null, code: number, message: string) {
  return new Response(JSON.stringify({ jsonrpc: '2.0', id, error: { code, message } }), {
    status: 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
