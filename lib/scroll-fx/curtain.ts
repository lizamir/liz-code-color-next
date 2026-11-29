import { motionIsOff, type Cleanup } from "@/lib/effects/shared";
import { onScrollFrame } from "./loop";

/**
 * The hero stays in place while the rest of the page slides over it like a curtain (CSS: `.curtain`), and it
 * sinks back in 3D as it gets covered. Writes two variables on the hero:
 *   --hero-stick  the sticky top, so a hero taller than the screen scrolls to its end before it stays
 *   --sink        0 → 1 while the curtain climbs from the bottom of the screen to the top
 */
export function curtain(): Cleanup {
  const hero = document.querySelector<HTMLElement>(".hero");
  const cover = document.querySelector<HTMLElement>(".curtain");
  if (!hero || !cover || motionIsOff()) return () => {};
  const off = onScrollFrame(() => {
    const vh = innerHeight;
    hero.style.setProperty("--hero-stick", `${Math.min(0, vh - hero.offsetHeight)}px`);
    const top = cover.getBoundingClientRect().top;
    const sink = Math.min(1, Math.max(0, (vh - top) / vh));
    hero.style.setProperty("--sink", sink.toFixed(3));
  });
  return () => {
    off();
    hero.style.removeProperty("--sink");
    hero.style.removeProperty("--hero-stick");
  };
}
