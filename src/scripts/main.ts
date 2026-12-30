import { initDesktopSmoothScroll } from './lenis-desktop';
import { initGsapScrollEngine } from './gsap-scroll';
import { initMotionUI } from './motion-ui';

/**
 * Bootstraps all 3 cleanly separated motion layers:
 * 1. Motion One -> interactive UI, tabs pill, swipe carousel, accordions, bottom sheets, micro-press
 * 2. GSAP + ScrollTrigger -> scroll choreography, scrub parallax, clip-path masks, word reveals & counters
 * 3. Lenis.js -> smooth scroll strictly on desktop fine-pointer devices
 */
function boot() {
  initMotionUI();
  initGsapScrollEngine();
  initDesktopSmoothScroll();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
