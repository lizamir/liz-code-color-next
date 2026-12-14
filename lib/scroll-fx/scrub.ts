import { motionIsOff, type Cleanup } from "@/lib/effects/shared";
import { onScrollFrame, progressThrough } from "./loop";

/**
 * Hands scroll progress to CSS. Every `[data-scrub]` element gets `--p`, from 0 to 1, while it travels
 * through the screen, and the CSS decides what moves (a laptop lid opening, a device turning to face you).
 *
 * `data-scrub="start end"` sets the two lines, as fractions of the screen height (default "1 0.35": starts
 * when the top enters at the bottom, ends when the bottom reaches 35% from the top).
 * `data-scrub-rest` is the value used when motion is off (default 1, the finished pose).
 */
export function scrub(): Cleanup {
  const els = [...document.querySelectorAll<HTMLElement>("[data-scrub]")];
  if (!els.length) return () => {};
  if (motionIsOff()) {
    els.forEach((el) => el.style.setProperty("--p", el.dataset.scrubRest ?? "1"));
    return () => els.forEach((el) => el.style.removeProperty("--p"));
  }
  const lines = els.map((el) => {
    const [s, e] = (el.dataset.scrub || "1 0.35").split(" ").map(Number);
    return [Number.isFinite(s) ? s : 1, Number.isFinite(e) ? e : 0.35] as const;
  });
  const off = onScrollFrame(() => {
    els.forEach((el, i) => el.style.setProperty("--p", progressThrough(el, ...lines[i]).toFixed(4)));
  });
  return () => {
    off();
    els.forEach((el) => el.style.removeProperty("--p"));
  };
}
