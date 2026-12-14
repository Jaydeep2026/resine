import Lenis from "lenis";

let instance = null;
let rafId = 0;

/* Smooth scroll start karta hai (ek hi baar) */
export function initLenis() {
  if (instance) return instance;
  instance = new Lenis({ duration: 1.1, smoothWheel: true });

  const raf = (time) => {
    instance.raf(time);
    rafId = requestAnimationFrame(raf);
  };
  rafId = requestAnimationFrame(raf);
  return instance;
}

export function getLenis() {
  return instance;
}

export function destroyLenis() {
  cancelAnimationFrame(rafId);
  if (instance) instance.destroy();
  instance = null;
}
