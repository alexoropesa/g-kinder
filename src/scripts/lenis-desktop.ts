import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Smooth Scroll Engine (Lenis.js)
 * Strictly restricted to desktop fine-pointer devices without reduced motion.
 * Mobile uses native momentum inside the App Shell (#app-scroll).
 */
export function initDesktopSmoothScroll(): () => void {
  const desktopFineQuery = window.matchMedia('(min-width: 768px) and (pointer: fine)');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  let lenis: Lenis | null = null;
  let rafCallback: ((time: number) => void) | null = null;

  const stop = () => {
    if (rafCallback) {
      gsap.ticker.remove(rafCallback);
      rafCallback = null;
    }
    if (lenis) {
      lenis.destroy();
      lenis = null;
    }
    delete (window as unknown as Record<string, unknown>).__lumaLenis;
  };

  const start = () => {
    stop();
    if (!desktopFineQuery.matches || reducedMotionQuery.matches) return;

    lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    (window as unknown as Record<string, unknown>).__lumaLenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    rafCallback = (time: number) => {
      lenis?.raf(time * 1000);
    };

    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);
  };

  start();

  const onChange = () => {
    start();
    ScrollTrigger.refresh();
  };

  desktopFineQuery.addEventListener('change', onChange);
  reducedMotionQuery.addEventListener('change', onChange);

  // Smooth desktop anchor navigation through Lenis
  const onAnchorClick = (event: MouseEvent) => {
    if (!lenis) return;
    const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href || href.length < 2) return;
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    event.preventDefault();
    lenis.scrollTo(target, { offset: -24, duration: 1.05 });
  };

  document.addEventListener('click', onAnchorClick);

  return () => {
    stop();
    desktopFineQuery.removeEventListener('change', onChange);
    reducedMotionQuery.removeEventListener('change', onChange);
    document.removeEventListener('click', onAnchorClick);
  };
}
