import type { Cleanup } from "@/lib/effects/shared";
import { onScrollFrame } from "@/lib/scroll-fx/loop";

/**
 * Things that hang on a thread.
 *
 * The layout decides where everything rests. This only adds the movement: every `[data-hang]` element is a weight on
 * a spring, a scroll or a passing pointer makes it swing, and it can be pulled. Its thread is drawn on the canvas
 * behind it.
 *   data-hang="0.5"        where the thread is tied, as parts of the width ("0.04,0.96" for two threads)
 *   data-hang-y="0.03"     how far down the element the tie is, as a part of its height
 *   data-drop="70"         how far below the main thread it hangs
 */
type Weight = {
  el: HTMLElement;
  ties: { x: number; y: number }[];
  drop: number;
  h: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  mass: number;
  held: { x: number; y: number } | null;
};
type Knot = { x: number; y: number; w?: Weight; tie?: number };
type Row = { knots: Knot[]; hum: number[]; speed: number[] };

const STIFF = 34;
const DRAG = 1.9;

/** `fibre` lights the whole thread. `track` moves the whole place sideways: it is asked on every frame, and gets the canvas (which stands still) along. */
type Options = { still: boolean; track?: () => number; fibre?: boolean };

export type Hanging = {
  wake: () => void;
  stop: Cleanup;
  light: (index: number | null) => void;
  nudge: (index: number, by: number) => void;
};

export function hang(root: HTMLElement, canvas: HTMLCanvasElement, { still, track, fibre = false }: Options): Hanging {
  const ctx = canvas.getContext("2d")!;
  let weights: Weight[] = [];
  let rows: Row[] = [];
  /** the canvas: as wide as the place, or as the window onto a moving track */
  let view = 0;
  let shift = 0;
  let drop = 0;
  let W = 0;
  let H = 0;
  let thick = 6;
  let scale = 1;
  let lit: number | null = null;
  let litX = 1e5;
  let raf = 0;
  let last = 0;
  let seen = false;

  /** Where everything rests, from the layout (offsets ignore the swing's own transforms). */
  const measure = () => {
    W = root.offsetWidth;
    H = root.offsetHeight;
    view = canvas.offsetWidth;
    drop = track ? root.offsetTop : 0;
    thick = view < 700 ? 4 : 6;
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = view * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    scale = dpr;
    const old = new Map(weights.map((w) => [w.el, w]));
    weights = [...root.querySelectorAll<HTMLElement>("[data-hang]")].map((el, i) => {
      let x = 0;
      let y = 0;
      for (let n: HTMLElement | null = el; n && n !== root; n = n.offsetParent as HTMLElement | null) {
        x += n.offsetLeft;
        y += n.offsetTop;
      }
      const ty = y + el.offsetHeight * Number(el.dataset.hangY ?? 0.03);
      const was = old.get(el);
      return {
        el,
        ties: (el.dataset.hang || "0.5").split(",").map((p) => ({ x: x + el.offsetWidth * Number(p), y: ty })),
        drop: Number(el.dataset.drop ?? 60) * (view < 700 ? 0.6 : 1),
        h: el.offsetHeight,
        x: was?.x ?? 0,
        y: was?.y ?? 0,
        vx: was?.vx ?? 0,
        vy: was?.vy ?? 0,
        mass: 0.75 + ((i * 7) % 5) * 0.12,
        held: null,
      };
    });
    // everything at about the same height shares one thread
    const groups: Weight[][] = [];
    for (const w of [...weights].sort((a, b) => a.ties[0].y - a.drop - (b.ties[0].y - b.drop))) {
      const g = groups.at(-1);
      const y = w.ties[0].y - w.drop;
      if (g && y - (g[0].ties[0].y - g[0].drop) < 90) g.push(w);
      else groups.push([w]);
    }
    rows = groups.map((g, r) => {
      const knots: Knot[] = g
        .flatMap((w) => w.ties.map((t, tie) => ({ x: t.x, y: t.y - w.drop, w, tie })))
        .sort((a, b) => a.x - b.x);
      const lean = (r % 2 ? -1 : 1) * Math.min(46, view * 0.04);
      const all = [{ x: -30, y: knots[0].y - 26 + lean }, ...knots, { x: W + 30, y: knots.at(-1)!.y - 26 - lean }];
      return { knots: all, hum: all.map(() => 0), speed: all.map(() => 0) };
    });
    // an empty root is one loose thread, from side to side
    if (!weights.length) {
      const mid = { x: W / 2, y: H / 2 };
      rows = [
        {
          knots: [
            { x: -30, y: H * 0.34 },
            { x: W * 0.26, y: H * 0.6 },
            mid,
            { x: W * 0.77, y: H * 0.42 },
            { x: W + 30, y: H * 0.62 },
          ],
          hum: [0, 0, 0, 0, 0],
          speed: [0, 0, 0, 0, 0],
        },
      ];
    }
    wake();
  };

  /** The main thread gives a little where something is pulled. */
  const at = (k: Knot) => (k.w ? { x: k.x + k.w.x * 0.22, y: k.y + k.w.y * 0.3 } : k);

  const spin = (path: Path2D, glow: boolean) => {
    if (glow) {
      ctx.save();
      ctx.shadowColor = "#ff6a3d";
      ctx.shadowBlur = 26;
      ctx.strokeStyle = "#ff9d7e38";
      ctx.lineWidth = thick * 2;
      ctx.stroke(path);
      ctx.strokeStyle = "#ffc4b0";
      ctx.lineWidth = thick * 0.85;
      ctx.stroke(path);
      ctx.restore();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = thick * 0.32;
      ctx.stroke(path);
      return;
    }
    // cotton: a shadow on the wall, the round body, and the twist of its strands
    ctx.save();
    ctx.shadowColor = "#0008";
    ctx.shadowBlur = 9;
    ctx.shadowOffsetX = 9 * scale;
    ctx.shadowOffsetY = 13 * scale;
    ctx.strokeStyle = "#6d0d1c";
    ctx.lineWidth = thick;
    ctx.stroke(path);
    ctx.restore();
    ctx.strokeStyle = "#ad1a30";
    ctx.lineWidth = thick * 0.68;
    ctx.stroke(path);
    ctx.setLineDash([thick * 0.55, thick * 0.75]);
    ctx.strokeStyle = "#d8475a";
    ctx.lineWidth = thick * 0.5;
    ctx.stroke(path);
    ctx.setLineDash([]);
  };

  const draw = () => {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, view, canvas.height);
    ctx.translate(shift, drop);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const main = new Path2D();
    for (const row of rows) {
      const p = row.knots.map(at);
      main.moveTo(p[0].x, p[0].y);
      for (let i = 1; i < p.length; i++) {
        const a = p[i - 1];
        const b = p[i];
        const loose = weights.length ? Math.min(view * 0.05, Math.abs(b.x - a.x) * 0.07) : 0;
        if (weights.length) {
          main.quadraticCurveTo((a.x + b.x) / 2, (a.y + b.y) / 2 + loose + row.hum[i] * 2, b.x, b.y);
        } else {
          // no weights: one soft line through the knots
          const mx = (a.x + b.x) / 2;
          main.bezierCurveTo(mx, a.y + row.hum[i - 1], mx, b.y + row.hum[i], b.x, b.y + row.hum[i]);
        }
      }
    }
    const lines = weights.map((w) => {
      const line = new Path2D();
      for (const row of rows)
        for (const k of row.knots) {
          if (k.w !== w) continue;
          const a = at(k);
          const t = w.ties[k.tie!];
          line.moveTo(a.x, a.y);
          line.lineTo(t.x + w.x, t.y + w.y);
        }
      return line;
    });
    spin(main, fibre);
    lines.forEach((l, i) => i !== lit && spin(l, fibre));
    if (litX < W + 40) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(litX, -400, W + 60, H + 400);
      ctx.clip();
      spin(main, true);
      ctx.restore();
    }
    if (lit !== null && lines[lit]) spin(lines[lit], true);

    for (const w of weights) {
      const lean = w.ties.length > 1 ? w.x * 0.012 : Math.max(-38, Math.min(38, (-w.x / (w.drop + w.h * 0.55)) * 46));
      const turn = Math.max(-26, Math.min(26, w.vx * 0.03));
      w.el.style.transform = still
        ? ""
        : `translate3d(${w.x.toFixed(2)}px,${w.y.toFixed(2)}px,0) rotate(${lean.toFixed(3)}deg) perspective(900px) rotateY(${turn.toFixed(2)}deg)`;
    }
  };

  const step = (t: number) => {
    raf = 0;
    const dt = Math.min(0.032, last ? (t - last) / 1000 || 0.016 : 0.016);
    let energy = 0;
    if (track) {
      const x = track();
      const now = x + root.offsetLeft;
      // what hangs stays behind a little when its thread is pulled along
      const moved = seen && last ? now - shift : 0;
      shift = now;
      root.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      if (Math.abs(moved) > 0.05) energy = 1;
      if (!still && Math.abs(moved) < view * 0.4)
        weights.forEach((w) => (w.vx -= Math.max(-30, Math.min(30, moved)) * 2.4));
    }
    last = t;
    weights.forEach((w, i) => {
      const pull = ((weights[i - 1]?.x ?? 0) + (weights[i + 1]?.x ?? 0)) * 1.6;
      if (w.held) {
        const nx = w.x + (w.held.x - w.x) * Math.min(1, dt * 16);
        const ny = w.y + (w.held.y - w.y) * Math.min(1, dt * 16);
        w.vx = (nx - w.x) / dt;
        w.vy = (ny - w.y) / dt;
        w.x = nx;
        w.y = ny;
      } else {
        w.vx += ((-STIFF * w.x + pull) / w.mass - DRAG * w.vx) * dt;
        w.vy += ((-150 * w.y) / w.mass - 7 * w.vy) * dt;
        // on a phone the words are close by: it swings less, so it never covers them
        const reach = view < 700 ? 22 : 95;
        w.x = Math.max(-reach, Math.min(reach, w.x + w.vx * dt));
        w.y += w.vy * dt;
      }
      energy += Math.abs(w.x) + Math.abs(w.y) + (Math.abs(w.vx) + Math.abs(w.vy)) * 0.1;
    });
    for (const r of rows)
      for (let i = 1; i < r.hum.length; i++) {
        r.speed[i] += (-420 * r.hum[i] - 5 * r.speed[i]) * dt;
        r.hum[i] += r.speed[i] * dt;
        energy += Math.abs(r.hum[i]) + Math.abs(r.speed[i]) * 0.05;
      }
    const goal = lit === null || !weights[lit] ? W + 60 : weights[lit].ties[0].x + weights[lit].x * 0.22;
    if (litX > W + 60) litX = W + 60;
    litX += (goal - litX) * (still ? 1 : Math.min(1, dt * 7));
    draw();
    if (energy > 0.35 || Math.abs(goal - litX) > 0.6) wake();
    else last = 0;
  };
  const wake = () => {
    if (!raf && seen) raf = requestAnimationFrame(step);
  };

  // ── what moves it ──
  let y0 = scrollY;
  const offScroll = onScrollFrame(() => {
    const d = Math.max(-90, Math.min(90, scrollY - y0));
    y0 = scrollY;
    if (track) wake();
    if (still || !seen || !d) return;
    weights.forEach((w, i) => {
      w.vx += d * (i % 2 ? -0.55 : 0.7);
      w.vy -= d * 0.5;
    });
    rows.forEach((r) => (r.speed = r.speed.map((s, i) => s + d * (i % 2 ? 1.4 : -1.1))));
    wake();
  });

  let from: { w: Weight; x: number; y: number; id: number; moved: boolean } | null = null;
  let px = 0;
  let py = 0;
  const down = (e: PointerEvent) => {
    const el = (e.target as Element).closest<HTMLElement>("[data-hang]");
    const w = weights.find((k) => k.el === el);
    // a finger scrolls the page; it only taps. A mouse or a pen can pull.
    if (!w || still || e.button !== 0 || e.pointerType === "touch") return;
    if ((e.target as Element).closest("a, input, textarea")) return;
    from = { w, x: e.clientX - w.x, y: e.clientY - w.y, id: e.pointerId, moved: false };
  };
  const move = (e: PointerEvent) => {
    const box = root.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const dx = x - px;
    const dy = y - py;
    px = x;
    py = y;
    if (from) {
      const hx = e.clientX - from.x;
      const hy = e.clientY - from.y;
      if (!from.moved && Math.hypot(hx - from.w.x, hy - from.w.y) < 5) return;
      from.moved = true;
      root.setAttribute("data-pulling", "");
      const far = Math.hypot(hx, hy);
      const soft = far > 0 ? (170 * (1 - Math.exp(-far / 170))) / far : 1;
      from.w.held = { x: hx * soft, y: hy * soft };
      wake();
      return;
    }
    if (still || Math.abs(dx) + Math.abs(dy) > 200) return;
    for (const r of rows)
      for (let i = 1; i < r.knots.length; i++) {
        const a = at(r.knots[i - 1]);
        const b = at(r.knots[i]);
        if (x < a.x || x > b.x) continue;
        const line = a.y + ((b.y - a.y) * (x - a.x)) / (b.x - a.x);
        // the pointer crossed the thread: it is plucked
        if ((y - line) * (y - dy - line) < 0 || Math.abs(y - line) < 8) {
          r.speed[i] += Math.max(-420, Math.min(420, dy * 24 || 90));
          wake();
        }
      }
  };
  const up = () => {
    if (!from) return;
    from.w.held = null;
    if (from.moved) {
      // letting go is not a click
      const stopClick = (e: Event) => {
        e.stopPropagation();
        e.preventDefault();
      };
      root.addEventListener("click", stopClick, { capture: true, once: true });
      setTimeout(() => root.removeEventListener("click", stopClick, { capture: true }), 60);
    }
    root.removeAttribute("data-pulling");
    from = null;
    wake();
  };
  root.addEventListener("pointerdown", down);
  root.addEventListener("dragstart", preventDrag);
  addEventListener("pointermove", move, { passive: true });
  addEventListener("pointerup", up);
  addEventListener("pointercancel", up);

  const size = new ResizeObserver(measure);
  size.observe(root);
  const io = new IntersectionObserver((all) => {
    const e = all[all.length - 1]; // several reports can come at once: the last one is now
    const now = e.isIntersecting;
    if (now && !seen && !still) weights.forEach((w, i) => (w.vx += i % 2 ? -160 : 190));
    seen = now;
    if (seen) wake();
  });
  io.observe(root);

  return {
    wake,
    light(i) {
      lit = i;
      wake();
    },
    nudge(i, by) {
      if (still || !weights[i]) return;
      weights[i].vx += by;
      weights[i].vy += 140;
      wake();
    },
    stop() {
      cancelAnimationFrame(raf);
      offScroll();
      size.disconnect();
      io.disconnect();
      root.removeEventListener("pointerdown", down);
      root.removeEventListener("dragstart", preventDrag);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
      weights.forEach((w) => (w.el.style.transform = ""));
    },
  };
}

const preventDrag = (e: Event) => e.preventDefault();
