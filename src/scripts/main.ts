import { initMotionUI } from './motion-ui';

interface ModelContextTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<unknown>;
}

interface NavigatorWithModelContext extends Navigator {
  modelContext?: {
    registerTool?: (tool: ModelContextTool) => void;
  };
}

function registerWebMcpTools() {
  const nav = navigator as NavigatorWithModelContext;
  if (!nav.modelContext?.registerTool) return;

  nav.modelContext.registerTool({
    name: 'schedule_school_tour',
    description:
      'Agenda un tour escolar gratuito de 45 minutos en Luma Kinder (CDMX) para familias con niños de 2 a 5 años.',
    inputSchema: {
      type: 'object',
      properties: {
        parentName: { type: 'string', description: 'Nombre completo del padre, madre o tutor' },
        phone: { type: 'string', description: 'Teléfono o WhatsApp de contacto' },
        email: { type: 'string', description: 'Correo electrónico de contacto' },
        childAge: {
          type: 'string',
          enum: ['2 años', '3 años', '4 años', '5 años'],
          description: 'Edad del menor',
        },
        visitDate: { type: 'string', description: 'Fecha preferida en formato YYYY-MM-DD' },
        privacyConsent: { type: 'boolean', description: 'Aceptación de política de privacidad' },
      },
      required: ['parentName', 'phone', 'email', 'childAge', 'visitDate', 'privacyConsent'],
    },
    execute: async (input) => {
      const response = await fetch('/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });
      return response.json();
    },
  });

  nav.modelContext.registerTool({
    name: 'select_program_tab',
    description:
      'Cambia la pestaña activa de programas educativos en la página (prekinder, kindergarten o actividades).',
    inputSchema: {
      type: 'object',
      properties: {
        programId: { type: 'string', enum: ['prekinder', 'kindergarten', 'actividades'] },
      },
      required: ['programId'],
    },
    execute: async (input) => {
      const id = String(input.programId ?? 'prekinder');
      const tab = document.querySelector<HTMLButtonElement>(`[data-program-tab="${id}"]`);
      tab?.click();
      return { ok: Boolean(tab), activeProgram: id };
    },
  });
}

/**
 * Performance-first boot sequence:
 * 1. Motion UI boots immediately for instant interactive responsiveness (tabs, FAQ, sheets, form).
 * 2. GSAP + ScrollTrigger loads asynchronously on idle or first scroll/pointer interaction
 *    to keep Mobile FCP/LCP/TBT ultra-fast without delaying above-the-fold paint.
 * 3. Lenis.js is only fetched on desktop fine-pointer devices (0 bytes downloaded on mobile).
 */
function boot() {
  initMotionUI();
  registerWebMcpTools();

  let scrollEnginesLoaded = false;
  const loadScrollEngines = () => {
    if (scrollEnginesLoaded) return;
    scrollEnginesLoaded = true;

    import('./gsap-scroll').then(({ initGsapScrollEngine }) => {
      initGsapScrollEngine();
    });

    const isDesktopFine = window.matchMedia('(min-width: 768px) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isDesktopFine && !reduceMotion) {
      import('./lenis-desktop').then(({ initDesktopSmoothScroll }) => {
        initDesktopSmoothScroll();
      });
    }
  };

  const triggerEvents = ['scroll', 'pointerdown', 'keydown', 'touchstart'] as const;
  const onFirstIntent = () => {
    triggerEvents.forEach((ev) => window.removeEventListener(ev, onFirstIntent));
    document.getElementById('app-scroll')?.removeEventListener('scroll', onFirstIntent);
    loadScrollEngines();
  };

  triggerEvents.forEach((ev) => window.addEventListener(ev, onFirstIntent, { passive: true }));
  document.getElementById('app-scroll')?.addEventListener('scroll', onFirstIntent, { passive: true });

  if ('requestIdleCallback' in window) {
    (window as unknown as { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => void })
      .requestIdleCallback(loadScrollEngines, { timeout: 1800 });
  } else {
    window.setTimeout(loadScrollEngines, 1200);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
