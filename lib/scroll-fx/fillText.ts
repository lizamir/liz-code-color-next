import { motionIsOff, type Cleanup } from "@/lib/effects/shared";
import { onScrollFrame, progressThrough } from "./loop";

/**
 * Text that fills in word by word as you scroll through it (markup: components/motion/FillText).
 * Unfilled words use the muted text color, which already passes AA, so the text is readable at every step.
 */
export function fillText(): Cleanup {
  const blocks = [...document.querySelectorAll<HTMLElement>("[data-fill]")];
  if (!blocks.length) return () => {};
  if (motionIsOff()) {
    blocks.forEach((b) => b.querySelectorAll("[data-w]").forEach((w) => w.classList.add("on")));
    return () => {};
  }
  const words = blocks.map((b) => [...b.querySelectorAll<HTMLElement>("[data-w]")]);
  const off = onScrollFrame(() => {
    blocks.forEach((b, i) => {
      // fills while the block travels from 85% of the screen to 35%
      const p = progressThrough(b, 0.85, 0.35);
      const lit = Math.round(p * words[i].length);
      words[i].forEach((w, k) => w.classList.toggle("on", k < lit));
    });
  });
  return off;
}
