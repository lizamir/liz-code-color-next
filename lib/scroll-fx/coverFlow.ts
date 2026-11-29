import { motionIsOff, type Cleanup } from "@/lib/effects/shared";
import { onScrollFrame, progressThrough } from "./loop";

/**
 * The project gallery at the top of the curtain (components/features/work-gallery): while you scroll past it the
 * row slides sideways, and every tile turns in 3D by its distance from the middle of the screen, like a
 * carousel seen from the side. The pointer leans the whole row a little. Writes --shift on the track and
 * --turn / --near on each tile; the CSS does the rest.
 */
export function coverFlow(): Cleanup {
  const root = document.querySelector<HTMLElement>("[data-gallery]");
  const track = root?.querySelector<HTMLElement>("[data-gallery-track]");
  if (!root || !track || motionIsOff() || matchMedia("(max-width: 900px)").matches) return () => {};
  const tiles = [...track.querySelectorAll<HTMLElement>("[data-tile]")];

  const off = onScrollFrame(() => {
    const p = progressThrough(root, 1, 0);
    const extra = Math.max(0, track.scrollWidth - root.clientWidth);
    // RTL: the row starts at the right edge and travels left, so it moves in the reading direction
    track.style.setProperty("--shift", `${(p * extra).toFixed(1)}px`);
    const mid = innerWidth / 2;
    tiles.forEach((t) => {
      const r = t.getBoundingClientRect();
      const d = Math.max(-1, Math.min(1, (r.left + r.width / 2 - mid) / mid));
      t.style.setProperty("--turn", d.toFixed(3));
      t.style.setProperty("--near", (1 - Math.abs(d)).toFixed(3));
    });
  });

  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const lean = (e: PointerEvent) => {
    const r = root.getBoundingClientRect();
    root.style.setProperty("--lean-x", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    root.style.setProperty("--lean-y", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  const rest = () => {
    root.style.setProperty("--lean-x", "0");
    root.style.setProperty("--lean-y", "0");
  };
  if (fine) {
    root.addEventListener("pointermove", lean, { passive: true });
    root.addEventListener("pointerleave", rest);
  }
  return () => {
    off();
    root.removeEventListener("pointermove", lean);
    root.removeEventListener("pointerleave", rest);
  };
}
