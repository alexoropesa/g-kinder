import { animate } from 'motion';

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const isMobileViewport = () => window.matchMedia('(max-width: 767px)').matches;

const notifyLayoutChange = () => {
  window.dispatchEvent(new CustomEvent('luma:layout-changed'));
};

/**
 * Motion Engine (Motion One)
 * Strictly owns interactive UI transitions, physical tab indicators,
 * swipeable carousel gestures, FAQ physical accordions, bottom sheets & tactile feedback.
 */
export function initMotionUI() {
  /* =========================================================================
     1. Mobile App Shell Anchor & Scroll Spy
     ========================================================================= */
  const appScroll = document.getElementById('app-scroll');

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href.length < 2) return;
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      if (isMobileViewport() && appScroll) {
        e.preventDefault();
        const top =
          target.getBoundingClientRect().top -
          appScroll.getBoundingClientRect().top +
          appScroll.scrollTop;
        appScroll.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
    });
  });

  const observedSections = [
    'inicio',
    'programas',
    'enfoque',
    'instalaciones',
    'testimonios',
    'faq',
    'admisiones',
  ]
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el));

  const mobileTabMap: Record<string, string> = {
    inicio: 'inicio',
    confianza: 'inicio',
    programas: 'programas',
    enfoque: 'enfoque',
    instalaciones: 'enfoque',
    testimonios: 'enfoque',
    faq: 'admisiones',
    admisiones: 'admisiones',
  };

  const setActiveSection = (id: string) => {
    document.querySelectorAll<HTMLElement>('[data-nav-link]').forEach((link) => {
      link.setAttribute('data-active', link.getAttribute('href') === `#${id}` ? 'true' : 'false');
    });
    const mobileTarget = mobileTabMap[id] || 'inicio';
    document.querySelectorAll<HTMLElement>('[data-mobile-tab]').forEach((tab) => {
      if (tab.getAttribute('data-mobile-tab') === mobileTarget) {
        tab.setAttribute('aria-current', 'page');
      } else {
        tab.removeAttribute('aria-current');
      }
    });
  };

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        root: isMobileViewport() ? appScroll : null,
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.4],
      },
    );
    observedSections.forEach((sec) => observer.observe(sec));
  }

  /* =========================================================================
     2. FR-03 Programs: Physical GPU Clip-Path Sliding Pill Indicator + Panel Crossfade
     ========================================================================= */
  const tabList = document.querySelector<HTMLElement>('[data-program-tablist]');
  const tabIndicator = document.getElementById('program-tab-indicator');
  const programTabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-program-tab]'));
  const programPanels = Array.from(document.querySelectorAll<HTMLElement>('[data-program-panel]'));
  let activeProgramIdx = 0;

  const moveProgramIndicator = (tab: HTMLElement, instant = false) => {
    if (!tabList || !tabIndicator) return;
    const listWidth = tabList.clientWidth;
    const listHeight = tabList.clientHeight;
    if (!listWidth || !listHeight) return;

    const top = tab.offsetTop;
    const left = tab.offsetLeft;
    const right = Math.max(0, listWidth - (left + tab.offsetWidth));
    const bottom = Math.max(0, listHeight - (top + tab.offsetHeight));
    const targetClip = `inset(${top}px ${right}px ${bottom}px ${left}px round 12px)`;

    if (instant || prefersReducedMotion()) {
      tabIndicator.style.clipPath = targetClip;
      return;
    }

    animate(
      tabIndicator,
      { clipPath: targetClip },
      { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
    );
  };

  const activateProgram = (id: string) => {
    const nextIdx = programTabs.findIndex((t) => t.getAttribute('data-program-tab') === id);
    if (nextIdx === -1) return;
    const direction = nextIdx >= activeProgramIdx ? 1 : -1;
    activeProgramIdx = nextIdx;

    programTabs.forEach((tab, idx) => {
      const active = idx === nextIdx;
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) moveProgramIndicator(tab, false);
    });

    programPanels.forEach((panel) => {
      const active = panel.getAttribute('data-program-panel') === id;
      panel.hidden = !active;
      if (active && !prefersReducedMotion()) {
        const inner = panel.querySelector<HTMLElement>('[data-motion-program-content]') || panel;
        animate(
          inner,
          { opacity: [0, 1], x: [direction * 18, 0] },
          { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
        );
      }
    });

    notifyLayoutChange();
  };

  if (programTabs[0]) {
    requestAnimationFrame(() => moveProgramIndicator(programTabs[0], true));
    window.addEventListener('resize', () => {
      const current = programTabs[activeProgramIdx];
      if (current) moveProgramIndicator(current, true);
    });
  }

  programTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      const id = tab.getAttribute('data-program-tab');
      if (id) activateProgram(id);
    });
    tab.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const nextIdx =
        e.key === 'ArrowRight'
          ? (index + 1) % programTabs.length
          : (index - 1 + programTabs.length) % programTabs.length;
      const nextTab = programTabs[nextIdx];
      nextTab.focus();
      const id = nextTab.getAttribute('data-program-tab');
      if (id) activateProgram(id);
    });
  });

  /* =========================================================================
     3. Methodology Expanding Panels (Motion state reveal + ScrollTrigger refresh)
     ========================================================================= */
  const methodPanels = Array.from(document.querySelectorAll<HTMLElement>('[data-method-panel]'));
  methodPanels.forEach((panel) => {
    const trigger = panel.querySelector<HTMLButtonElement>('[data-method-trigger]');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const targetId = panel.getAttribute('data-method-panel');
      methodPanels.forEach((item) => {
        const open = item.getAttribute('data-method-panel') === targetId;
        item.setAttribute('data-expanded', open ? 'true' : 'false');
        const btn = item.querySelector<HTMLButtonElement>('[data-method-trigger]');
        if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');

        if (open && !prefersReducedMotion()) {
          const content = item.querySelector<HTMLElement>('[data-motion-method-content]');
          if (content) {
            animate(
              content,
              { opacity: [0, 1], y: [14, 0] },
              { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
            );
          }
        }
      });

      notifyLayoutChange();
    });
  });

  /* =========================================================================
     4. Instalaciones (#instalaciones) — Sticky 4-Step Full-Bleed Transitions (Motion)
     ========================================================================= */
  const instalacionesBgs = Array.from(
    document.querySelectorAll<HTMLElement>('[data-instalaciones-bg]'),
  );
  const instalacionesCopies = Array.from(
    document.querySelectorAll<HTMLElement>('[data-instalaciones-copy]'),
  );
  let activeInstalacionesIdx = 0;

  const setInstalacionesStep = (nextIdx: number) => {
    if (nextIdx === activeInstalacionesIdx || nextIdx < 0 || nextIdx >= instalacionesBgs.length) {
      return;
    }
    const prevIdx = activeInstalacionesIdx;
    activeInstalacionesIdx = nextIdx;

    instalacionesBgs.forEach((bg, i) => {
      const isTarget = i === nextIdx;
      const isPrev = i === prevIdx;
      bg.setAttribute('data-active', isTarget ? 'true' : 'false');

      if (prefersReducedMotion()) {
        bg.style.opacity = isTarget ? '1' : '0';
        bg.style.transform = 'none';
        return;
      }

      if (isTarget) {
        animate(
          bg,
          { opacity: [0, 1], scale: [1.05, 1] },
          { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
        );
      } else if (isPrev) {
        animate(bg, { opacity: [1, 0] }, { duration: 0.55, ease: [0.22, 1, 0.36, 1] });
      } else {
        bg.style.opacity = '0';
      }
    });

    instalacionesCopies.forEach((copy, i) => {
      const isTarget = i === nextIdx;
      copy.hidden = !isTarget;
      if (isTarget && !prefersReducedMotion()) {
        animate(
          copy,
          { opacity: [0, 1], y: [18, 0] },
          { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
        );
      }
    });
  };

  window.addEventListener('luma:instalaciones-step', (event) => {
    const detail = (event as CustomEvent<{ index: number }>).detail;
    if (typeof detail?.index === 'number') {
      setInstalacionesStep(detail.index);
    }
  });

  /* =========================================================================
     5. FAQ Physical Accordion (Motion reveal + icon spring + ScrollTrigger refresh)
     ========================================================================= */
  const faqTriggers = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-faq-trigger]'));
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      const iconCircle = trigger.querySelector<HTMLElement>('.faq-toggle-icon');

      trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');

      if (iconCircle && !prefersReducedMotion()) {
        animate(
          iconCircle,
          { scale: [0.9, 1], rotate: expanded ? [-15, 0] : [15, 0] },
          { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
        );
      }

      if (panel) {
        if (!expanded) {
          panel.hidden = false;
          if (!prefersReducedMotion()) {
            animate(
              panel,
              { opacity: [0, 1], y: [-6, 0] },
              { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
            );
          }
        } else {
          panel.hidden = true;
        }
      }

      notifyLayoutChange();
    });
  });

  /* =========================================================================
     6. Accessible Modals & Mobile Bottom Sheets (Motion Spring Entrance/Exit)
     ========================================================================= */
  let lastFocused: HTMLElement | null = null;

  const openSheet = (sheet: HTMLElement, opener: HTMLElement) => {
    lastFocused = opener;
    sheet.hidden = false;
    const backdrop = sheet.querySelector<HTMLElement>('.sheet-backdrop');
    const panel = sheet.querySelector<HTMLElement>('.sheet-panel');

    if (!prefersReducedMotion()) {
      if (backdrop) {
        animate(backdrop, { opacity: [0, 1] }, { duration: 0.22 });
      }
      if (panel) {
        if (isMobileViewport()) {
          animate(
            panel,
            { y: ['100%', '0%'], opacity: [0.8, 1] },
            { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
          );
        } else {
          animate(
            panel,
            { scale: [0.95, 1], y: [12, 0], opacity: [0, 1] },
            { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
          );
        }
      }
    }

    const closeBtn = sheet.querySelector<HTMLButtonElement>('button[data-close-sheet]');
    closeBtn?.focus();
  };

  const closeAllSheets = () => {
    document.querySelectorAll<HTMLElement>('[role="dialog"]:not([hidden])').forEach((dialog) => {
      const backdrop = dialog.querySelector<HTMLElement>('.sheet-backdrop');
      const panel = dialog.querySelector<HTMLElement>('.sheet-panel');

      if (prefersReducedMotion() || !panel) {
        dialog.hidden = true;
      } else {
        if (backdrop) animate(backdrop, { opacity: [1, 0] }, { duration: 0.18 });
        const anim = isMobileViewport()
          ? animate(panel, { y: ['0%', '100%'] }, { duration: 0.22, ease: [0.4, 0, 1, 1] })
          : animate(panel, { scale: [1, 0.96], opacity: [1, 0] }, { duration: 0.18 });
        anim.finished.then(() => {
          dialog.hidden = true;
          panel.style.transform = '';
          panel.style.opacity = '';
          if (backdrop) backdrop.style.opacity = '';
        });
      }
    });

    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
      lastFocused = null;
    }
  };

  document.querySelectorAll<HTMLElement>('[data-open-sheet]').forEach((opener) => {
    opener.addEventListener('click', () => {
      const sheetId = opener.getAttribute('data-open-sheet');
      const sheet = sheetId ? document.getElementById(sheetId) : null;
      if (sheet) openSheet(sheet, opener);
    });
  });

  document.querySelectorAll<HTMLElement>('[data-close-sheet]').forEach((closer) => {
    closer.addEventListener('click', closeAllSheets);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllSheets();
  });

  /* =========================================================================
     7. Tactile Micro-interactions on Split Buttons & WhatsApp Widget
     ========================================================================= */
  if (!prefersReducedMotion()) {
    document.querySelectorAll<HTMLElement>('.btn-split').forEach((btn) => {
      const iconBox = btn.querySelector<HTMLElement>('.btn-split-icon');
      btn.addEventListener('pointerenter', () => {
        if (iconBox) {
          animate(iconBox, { scale: 1.06 }, { duration: 0.2, ease: [0.22, 1, 0.36, 1] });
        }
      });
      btn.addEventListener('pointerleave', () => {
        if (iconBox) {
          animate(iconBox, { scale: 1 }, { duration: 0.2, ease: [0.22, 1, 0.36, 1] });
        }
      });
    });

    const whatsappBtn = document.querySelector<HTMLElement>('[data-motion-whatsapp]');
    if (whatsappBtn) {
      whatsappBtn.addEventListener('pointerenter', () => {
        animate(whatsappBtn, { y: -3, scale: 1.03 }, { duration: 0.22, ease: [0.22, 1, 0.36, 1] });
      });
      whatsappBtn.addEventListener('pointerleave', () => {
        animate(whatsappBtn, { y: 0, scale: 1 }, { duration: 0.22, ease: [0.22, 1, 0.36, 1] });
      });
    }
  }

  /* =========================================================================
     8. FR-01 & NFR-03 Admissions Form + Motion Error Shake / Success Spring
     ========================================================================= */
  const form = document.getElementById('admissions-form') as HTMLFormElement | null;
  const dateInput = document.getElementById('visitDate') as HTMLInputElement | null;
  const alertBox = document.getElementById('admissions-alert');
  const submitBtn = document.getElementById('admissions-submit') as HTMLButtonElement | null;
  const submitLabel = submitBtn?.querySelector('[data-submit-label]');
  const successBox = document.getElementById('admissions-success');
  const successCopy = document.getElementById('admissions-success-copy');
  const refIdEl = document.getElementById('admissions-ref-id');
  const resetBtn = document.getElementById('admissions-reset');

  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  const setFieldError = (field: string, message: string) => {
    const el = form?.querySelector<HTMLElement>(`[data-error-for="${field}"]`);
    const input = form?.querySelector<HTMLElement>(`[name="${field}"]`);
    if (el) {
      el.textContent = message || '';
      el.classList.toggle('hidden', !message);
    }
    if (input) {
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
      input.style.borderColor = message ? 'var(--color-accent-coral)' : '';
    }
  };

  const clearErrors = () => {
    ['parentName', 'phone', 'email', 'childAge', 'visitDate', 'privacyConsent'].forEach((f) =>
      setFieldError(f, ''),
    );
    if (alertBox) {
      alertBox.hidden = true;
      alertBox.textContent = '';
    }
  };

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();

    const formData = new FormData(form);
    const payload = {
      parentName: String(formData.get('parentName') || '').trim(),
      phone: String(formData.get('phone') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      childAge: String(formData.get('childAge') || '').trim(),
      visitDate: String(formData.get('visitDate') || '').trim(),
      privacyConsent: formData.get('privacyConsent') === 'on',
    };

    let hasError = false;
    if (payload.parentName.length < 2) {
      setFieldError('parentName', 'Ingresa tu nombre completo.');
      hasError = true;
    }
    if (payload.phone.replace(/\D/g, '').length < 8) {
      setFieldError('phone', 'Ingresa un número de contacto válido.');
      hasError = true;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setFieldError('email', 'Ingresa un correo electrónico válido.');
      hasError = true;
    }
    if (!payload.childAge) {
      setFieldError('childAge', 'Selecciona la edad de tu hijo o hija.');
      hasError = true;
    }
    if (!payload.visitDate) {
      setFieldError('visitDate', 'Elige una fecha preferida para la visita.');
      hasError = true;
    }
    if (!payload.privacyConsent) {
      setFieldError(
        'privacyConsent',
        'Debes aceptar la política de privacidad de menores y tutores.',
      );
      hasError = true;
    }

    if (hasError) {
      if (alertBox) {
        alertBox.textContent = 'Por favor completa los campos marcados antes de enviar.';
        alertBox.hidden = false;
        if (!prefersReducedMotion()) {
          animate(alertBox, { x: [-6, 6, -4, 4, 0] }, { duration: 0.32 });
        }
      }
      notifyLayoutChange();
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
    }
    if (submitLabel) submitLabel.textContent = 'Enviando solicitud...';

    try {
      const res = await fetch('/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          Object.entries(data.errors).forEach(([k, v]) => setFieldError(k, String(v)));
        }
        if (alertBox) {
          alertBox.textContent = data.message || 'No pudimos registrar la solicitud.';
          alertBox.hidden = false;
        }
        return;
      }

      form.hidden = true;
      if (successBox) {
        successBox.hidden = false;
        if (!prefersReducedMotion()) {
          animate(
            successBox,
            { scale: [0.95, 1], opacity: [0, 1] },
            { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
          );
        }
      }
      if (refIdEl) refIdEl.textContent = data.referenceId || 'LUMA-OK';
      if (successCopy) {
        successCopy.textContent = `Recibimos tu solicitud para el ${payload.visitDate}. Confirmaremos el horario por correo y WhatsApp en menos de 2 horas hábiles.`;
      }
      notifyLayoutChange();
    } catch {
      if (alertBox) {
        alertBox.textContent =
          'Hubo un problema de conexión. Intenta nuevamente o escríbenos por WhatsApp.';
        alertBox.hidden = false;
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.removeAttribute('aria-busy');
      }
      if (submitLabel) submitLabel.textContent = 'Agendar visita guiada';
    }
  });

  resetBtn?.addEventListener('click', () => {
    form?.reset();
    clearErrors();
    if (form) form.hidden = false;
    if (successBox) successBox.hidden = true;
    notifyLayoutChange();
  });
}
