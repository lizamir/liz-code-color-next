import type { Cleanup } from "@/lib/effects/shared";

/** A film cut into numbered pictures, `/thread/<dir>/000.webp` and on. */
export type Reel = { dir: string; count: number; /** take one picture out of `every` */ every?: number };

const name = (r: Reel, i: number) => `/thread/${r.dir}/${String(i).padStart(3, "0")}.webp`;

/**
 * Draws a film on a canvas at any moment, 0 to 1. The pictures arrive coarse to fine (every 16th, every 8th…), so
 * the whole journey can be scrolled long before all of it is here: until then the nearest picture is drawn.
 */
export function playReel(canvas: HTMLCanvasElement, reel: Reel, onReady?: () => void, onShow?: (p: number) => void) {
  const ctx = canvas.getContext("2d");
  const got: (HTMLImageElement | undefined)[] = [];
  let shown = -1;
  let wanted = 0;
  let dead = false;

  const draw = (i: number) => {
    const im = got[i];
    if (!im || !ctx) return;
    if (canvas.width !== im.naturalWidth) {
      canvas.width = im.naturalWidth;
      canvas.height = im.naturalHeight;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height); // the pictures of an object are see-through
    ctx.drawImage(im, 0, 0);
    shown = i;
    onShow?.(i / (reel.count - 1));
  };
  const nearest = (i: number) => {
    for (let d = 0; d < reel.count; d++) {
      if (got[i - d]) return i - d;
      if (got[i + d]) return i + d;
    }
    return -1;
  };
  const show = () => {
    const i = nearest(wanted);
    if (i >= 0 && i !== shown) draw(i);
  };

  const every = reel.every ?? 1;
  const order: number[] = [];
  const seen = new Set<number>();
  for (const step of [16, 8, 4, 2, 1]) {
    for (let i = 0; i < reel.count; i += step) {
      if (step < every || seen.has(i)) continue;
      order.push(i);
      seen.add(i);
    }
    if (step === 16 && !seen.has(reel.count - 1)) {
      order.push(reel.count - 1);
      seen.add(reel.count - 1);
    }
  }
  const next = async () => {
    for (let i = order.shift(); i !== undefined && !dead; i = order.shift()) {
      const im = new Image();
      im.src = name(reel, i);
      try {
        await im.decode();
      } catch {
        continue; // a missing picture: its neighbour is drawn instead
      }
      if (dead) return;
      got[i] = im;
      if (i === 0) onReady?.();
      show();
    }
  };
  for (let k = 0; k < 6; k++) void next();

  return {
    seek(p: number) {
      wanted = Math.round(Math.min(1, Math.max(0, p)) * (reel.count - 1));
      show();
    },
    stop: (() => {
      dead = true;
    }) as Cleanup,
  };
}

/** The CSS matrix that lays a w by h box onto four corners (top left, top right, bottom right, bottom left). */
export function pinTo(w: number, h: number, c: readonly (readonly [number, number])[]) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = c;
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const dy3 = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / det;
  const k = (dx1 * dy3 - dx3 * dy1) / det;
  const m = [
    (x1 - x0 + g * x1) / w,
    (y1 - y0 + g * y1) / w,
    0,
    g / w,
    (x3 - x0 + k * x3) / h,
    (y3 - y0 + k * y3) / h,
    0,
    k / h,
    0,
    0,
    1,
    0,
    x0,
    y0,
    0,
    1,
  ];
  return `matrix3d(${m.map((n) => +n.toFixed(7)).join(",")})`;
}

/** A visitor who asked the browser to save data gets every eighth picture. */
export const thrift = () =>
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ? 8 : 1;

/** From "how many steps were scrolled" to a place between 0 and count - 1 that rests in the middle of every step. */
export function glide(past: number, count: number) {
  const x = Math.min(count - 1, Math.max(0, past - 0.5));
  const i = Math.floor(x);
  const f = Math.min(1, Math.max(0, (x - i - 0.2) / 0.6));
  return i + f * f * (3 - 2 * f);
}
