import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates numeric KPI counters (0 -> value) using GSAP without layout thrashing.
 */
function formatCounter(el: HTMLElement, value: number): string {
  const decimals = Number(el.dataset.decimals || 0);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const formatted = decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
  return `${prefix}${formatted}${suffix}`;
}

function attachCounters(container: Element | Document, scroller: string | Window) {
  const counters = Array.from(container.querySelectorAll<HTMLElement>('[data-counter]'));
  counters.forEach((el) => {
    const target = Number(el.dataset.counter);
    if (Number.isNaN(target)) return;

    const state = { val: 0 };
    ScrollTrigger.create({
      trigger: el,
      scroller,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        gsap.to(state, {
          val: target,
          duration: 1.25,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = formatCounter(el, state.val);
          },
          onComplete: () => {
            el.textContent = formatCounter(el, target);
          },
        });
      },
    });
  });
}

/**
 * GSAP + ScrollTrigger Engine
 * Strictly owns scroll choreography, scrub parallax, clip-path masks, word reveals & counters.
 * Never animates properties owned by Motion (interactive tabs, carousels, sheets, micro-press).
 */
export function initGsapScrollEngine(): () => void {
  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: '(min-width: 768px)',
      isMobile: '(max-width: 767px)',
      reduceMotion: '(prefers-reduced-motion: reduce)',
    },
    (context) => {
      const { isDesktop, isMobile, reduceMotion } = context.conditions as {
        isDesktop: boolean;
        isMobile: boolean;
        reduceMotion: boolean;
      };

      // Always respect prefers-reduced-motion
      if (reduceMotion) {
        document.querySelectorAll<HTMLElement>('[data-counter]').forEach((el) => {
          const target = Number(el.dataset.counter);
          if (!Number.isNaN(target)) el.textContent = formatCounter(el, target);
        });
        return;
      }

      // Connect GSAP triggers directly to Mobile App Shell internal scroller when < 768px
      const scroller: string | Window = isMobile ? '#app-scroll' : window;

      /* =========================================================================
         1. HERO (#inicio) — Scrub Parallax (opening choreography runs at first paint via CSS)
         ========================================================================= */
      const heroSection = document.getElementById('inicio');
      if (heroSection) {
        const heroMedia = heroSection.querySelector('[data-gsap-hero-media]');
        if (heroMedia) {
          gsap.fromTo(
            heroMedia,
            { yPercent: 0, scale: 1 },
            {
              yPercent: isDesktop ? 10 : 6,
              scale: 1.06,
              ease: 'none',
              scrollTrigger: {
                trigger: heroSection,
                scroller,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        }

        const heroContent = heroSection.querySelector('[data-gsap-hero-content]');
        if (heroContent) {
          gsap.to(heroContent, {
            y: isDesktop ? -26 : -14,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              scroller,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      }

      /* =========================================================================
         2. CONFIANZA (#confianza) — Scrub Word Reveal + Counters + Growth Bars
         ========================================================================= */
      const trustSection = document.getElementById('confianza');
      if (trustSection) {
        const words = trustSection.querySelectorAll('[data-gsap-word]');
        if (words.length > 0) {
          gsap.fromTo(
            words,
            { opacity: 0.58 },
            {
              opacity: 1,
              stagger: 0.06,
              ease: 'none',
              scrollTrigger: {
                trigger: trustSection.querySelector('[data-gsap-word-wrap]') || trustSection,
                scroller,
                start: 'top 86%',
                end: isDesktop ? 'top 38%' : 'top 46%',
                scrub: 0.5,
              },
            },
          );
        }

        const bentoCards = trustSection.querySelectorAll('[data-gsap-bento-card]');
        if (bentoCards.length > 0) {
          gsap.from(bentoCards, {
            scale: 0.94,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: trustSection.querySelector('[data-gsap-bento-grid]') || trustSection,
              scroller,
              start: 'top 82%',
              once: true,
            },
          });
        }

        const bars = trustSection.querySelectorAll('[data-gsap-bar]');
        if (bars.length > 0) {
          gsap.from(bars, {
            scaleY: 0,
            transformOrigin: 'bottom center',
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: trustSection.querySelector('[data-gsap-bars-wrap]') || trustSection,
              scroller,
              start: 'top 86%',
              once: true,
            },
          });
        }

        attachCounters(trustSection, scroller);
      }

      /* =========================================================================
         3. PROGRAMAS (#programas) — Clip-Path Curtain Reveal + Inner Zoom
         ========================================================================= */
      const programsSection = document.getElementById('programas');
      if (programsSection) {
        const mediaFrame = programsSection.querySelector('[data-gsap-program-media]');
        const mediaImg = mediaFrame?.querySelector('img');
        if (mediaFrame) {
          gsap.fromTo(
            mediaFrame,
            { clipPath: 'inset(0% 0% 100% 0% round 24px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 24px)',
              duration: 0.9,
              ease: 'power3.out',
              clearProps: 'clipPath',
              scrollTrigger: {
                trigger: mediaFrame,
                scroller,
                start: 'top 84%',
                once: true,
              },
            },
          );
        }
        if (mediaImg) {
          gsap.fromTo(
            mediaImg,
            { scale: 1.1 },
            {
              scale: 1,
              duration: 1.05,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: mediaFrame,
                scroller,
                start: 'top 84%',
                once: true,
              },
            },
          );
        }

        const programCard = programsSection.querySelector('[data-gsap-program-card]');
        if (programCard) {
          gsap.from(programCard, {
            x: isDesktop ? 28 : 0,
            y: isDesktop ? 0 : 18,
            opacity: 0,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: programCard,
              scroller,
              start: 'top 84%',
              once: true,
            },
          });
        }
      }

      /* =========================================================================
         4. METODOLOGÍA (#enfoque) — Lateral Choreographed Panel Entrance
         ========================================================================= */
      const methodSection = document.getElementById('enfoque');
      if (methodSection) {
        const methodPanels = methodSection.querySelectorAll('[data-gsap-method-panel]');
        if (methodPanels.length > 0) {
          gsap.from(methodPanels, {
            x: isDesktop ? 36 : 0,
            y: isDesktop ? 0 : 20,
            scale: 0.96,
            opacity: 0,
            duration: 0.78,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: methodSection.querySelector('[data-method-group]') || methodSection,
              scroller,
              start: 'top 84%',
              once: true,
            },
          });
        }
      }

      /* =========================================================================
         5. INSTALACIONES (#instalaciones) — Sticky 4-Step Scroll Runway (Auria Pattern)
         ========================================================================= */
      const facilitiesSection = document.getElementById('instalaciones');
      if (facilitiesSection) {
        let lastStep = 0;
        ScrollTrigger.create({
          trigger: facilitiesSection,
          scroller,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            const stepIndex = Math.min(3, Math.max(0, Math.floor(self.progress * 3.999)));
            if (stepIndex !== lastStep) {
              lastStep = stepIndex;
              window.dispatchEvent(
                new CustomEvent('luma:instalaciones-step', { detail: { index: stepIndex } }),
              );
            }
          },
        });
      }

      /* =========================================================================
         6. TESTIMONIOS (#testimonios) — Heading Reveal (Infinite Carousel GPU CSS)
         ========================================================================= */
      const testimonialsSection = document.getElementById('testimonios');
      if (testimonialsSection) {
        const head = testimonialsSection.querySelector('[data-gsap-testimonial-head]');
        if (head) {
          gsap.from(head, {
            y: 22,
            opacity: 0,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: head,
              scroller,
              start: 'top 86%',
              once: true,
            },
          });
        }
      }

      /* =========================================================================
         7. FAQ (#faq) — Sticky Scrub Reading Progress + Staggered Rows
         ========================================================================= */
      const faqSection = document.getElementById('faq');
      if (faqSection) {
        const faqProgress = faqSection.querySelector('[data-gsap-faq-progress]');
        if (faqProgress) {
          gsap.fromTo(
            faqProgress,
            { scaleX: 0 },
            {
              scaleX: 1,
              transformOrigin: 'left center',
              ease: 'none',
              scrollTrigger: {
                trigger: faqSection.querySelector('[data-faq-group]') || faqSection,
                scroller,
                start: 'top 70%',
                end: 'bottom 70%',
                scrub: 0.35,
              },
            },
          );
        }

        const faqItems = faqSection.querySelectorAll('[data-faq-item]');
        if (faqItems.length > 0) {
          gsap.from(faqItems, {
            x: isDesktop ? 20 : 0,
            y: isDesktop ? 0 : 12,
            opacity: 0,
            duration: 0.6,
            stagger: 0.07,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: faqSection.querySelector('[data-faq-group]') || faqSection,
              scroller,
              start: 'top 84%',
              once: true,
            },
          });
        }
      }

      /* =========================================================================
         8. ADMISIONES (#admisiones) — Photo Clip-Path Reveal + Form Surface Rise
         ========================================================================= */
      const admissionsSection = document.getElementById('admisiones');
      if (admissionsSection) {
        const media = admissionsSection.querySelector('[data-gsap-admissions-media]');
        const mediaImg = media?.querySelector('img');
        if (media) {
          gsap.fromTo(
            media,
            { clipPath: 'inset(100% 0% 0% 0% round 24px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 24px)',
              duration: 0.85,
              ease: 'power3.out',
              clearProps: 'clipPath',
              scrollTrigger: {
                trigger: media,
                scroller,
                start: 'top 86%',
                once: true,
              },
            },
          );
        }
        if (mediaImg && media) {
          gsap.fromTo(
            mediaImg,
            { scale: 1.08 },
            {
              scale: 1,
              duration: 1,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: media,
                scroller,
                start: 'top 86%',
                once: true,
              },
            },
          );
        }

        const formCard = admissionsSection.querySelector('[data-gsap-form-card]');
        if (formCard) {
          gsap.from(formCard, {
            scale: 0.97,
            y: 22,
            opacity: 0,
            duration: 0.78,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: formCard,
              scroller,
              start: 'top 84%',
              once: true,
            },
          });
        }
      }

      /* =========================================================================
         9. FOOTER — Staggered Editorial Columns Reveal
         ========================================================================= */
      const footer = document.querySelector('footer');
      const footerCols = footer?.querySelectorAll('[data-gsap-footer-col]');
      if (footer && footerCols && footerCols.length > 0) {
        gsap.from(footerCols, {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: footer,
            scroller,
            start: 'top 90%',
            once: true,
          },
        });
      }
    },
  );

  // Prevention of desynchronized ScrollTriggers (fonts, images, dynamic accordion/tabs)
  let refreshTimer: number | null = null;
  const scheduleRefresh = () => {
    if (refreshTimer) window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);
  };

  document.fonts?.ready.then(scheduleRefresh);
  window.addEventListener('load', scheduleRefresh);
  window.addEventListener('luma:layout-changed', scheduleRefresh);

  return () => {
    if (refreshTimer) window.clearTimeout(refreshTimer);
    window.removeEventListener('load', scheduleRefresh);
    window.removeEventListener('luma:layout-changed', scheduleRefresh);
    mm.revert();
  };
}
