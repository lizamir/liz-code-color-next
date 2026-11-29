import { motionIsOff, type Cleanup } from "@/lib/effects/shared";
import { onScrollFrame } from "./loop";

/**
 * The project cards already stack as you scroll (sticky). This makes the stack feel like a real deck: a card
 * that the next one slides over tips back in 3D, shrinks a little and dims. Writes `--cover` (0 → 1) on each card.
 */
export function deckCards(): Cleanup {
  const cards = [...document.querySelectorAll<HTMLElement>(".pw")];
  if (cards.length < 2 || motionIsOff() || matchMedia("(max-width: 900px)").matches) return () => {};
  const off = onScrollFrame(() => {
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      const a = card.getBoundingClientRect();
      const b = next.getBoundingClientRect();
      // how much of this card the next one already hides
      const cover = Math.min(1, Math.max(0, (a.bottom - b.top) / a.height));
      card.style.setProperty("--cover", cover.toFixed(3));
    });
  });
  return () => {
    off();
    cards.forEach((c) => c.style.removeProperty("--cover"));
  };
}
