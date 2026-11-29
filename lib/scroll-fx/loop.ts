import type { Cleanup } from "@/lib/effects/shared";

/** A scroll-linked effect: called on every frame the page scrolled or resized. */
export type Updater = () => void;

const updaters = new Set<Updater>();
let raf = 0;

const tick = () => {
  raf = 0;
  updaters.forEach((u) => u());
};
const schedule = () => {
  if (!raf) raf = requestAnimationFrame(tick);
};

/**
 * Runs `update` once per frame while the page scrolls or resizes (one shared listener for all effects).
 * Lenis scrolls the real window, so the native scroll event covers smooth scrolling too.
 */
export function onScrollFrame(update: Updater): Cleanup {
  if (updaters.size === 0) {
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
  }
  updaters.add(update);
  schedule();
  return () => {
    updaters.delete(update);
    if (updaters.size === 0) {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
}

/**
 * How far an element has travelled through the viewport: 0 when its top meets `start` (a fraction of the
 * viewport height from the top), 1 when its bottom meets `end`. Clamped to 0..1.
 */
export function progressThrough(el: Element, start = 1, end = 0) {
  const r = el.getBoundingClientRect();
  const vh = innerHeight;
  const from = vh * start; // top of the element at this line → 0
  const to = vh * end - r.height; // bottom of the element at this line → 1
  const p = (from - r.top) / (from - to || 1);
  return Math.min(1, Math.max(0, p));
}
