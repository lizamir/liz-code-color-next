"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { unit } from "@/lib/hooks/useScrollSteps";
import { onScrollFrame } from "@/lib/scroll-fx/loop";
import { glide, pinTo, playReel, thrift } from "@/lib/thread/frames";
import { cn } from "@/lib/ui/cn";

const REEL = { dir: "s", count: 148 };
/** The moment of the film where each step rests: a tangle, a plan, a loom, and the finished thing: a site at work. */
const REST = [0, 0.187, 0.43, 1];
/** The two glass screens of the last picture, as parts of its size. */
const LAPTOP: [number, number][] = [
  [0.2531, 0.213],
  [0.5406, 0.0667],
  [0.576, 0.398],
  [0.2979, 0.5667],
];
const PHONE: [number, number][] = [
  [0.6677, 0.3194],
  [0.7318, 0.2852],
  [0.8604, 0.4741],
  [0.7865, 0.5213],
];
/** From where to where the laptop and the phone stand, as parts of the width. */
const THING = [0.235, 0.875];
const W = 1200;
const H = 675;
const onto = (w: number, h: number, c: [number, number][]) => ({
  width: w,
  height: h,
  transform: pinTo(
    w,
    h,
    c.map(([x, y]) => [x * W, y * H] as [number, number]),
  ),
});
const soft = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

type Props = {
  step: number;
  flat: boolean;
  motionOff: boolean;
  scene: RefObject<HTMLElement | null>;
  stage: RefObject<HTMLDivElement | null>;
};

/** One thread is worked into a cloth, and the cloth into a machine, while the page scrolls through the steps. Without motion: a photo per step. */
export default function Loom({ step, flat, motionOff, scene, stage }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [on, setOn] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const live = useRef<HTMLDivElement>(null);
  /** the moment of the picture that is really on the canvas */
  const drawn = useRef(1);
  const now = useRef({ step, wake: () => {} });

  /** The picture steps back as the cloth turns into a machine, and at the very end its screens light up. */
  const dress = (at: number) => {
    const el = box.current?.closest<HTMLElement>(".build-stage");
    el?.style.setProperty("--fin", soft((at - 0.66) / 0.26).toFixed(3));
    // only on the picture they were measured on: a late picture must not carry them
    el?.style.setProperty("--live", soft((Math.min(at, drawn.current) - 0.95) / 0.045).toFixed(3));
  };

  // How large the picture is, from the room it has. At the end the laptop and the phone fill the free half and no
  // more, whatever the shape of the window. What is on the screens is scaled with the very same box.
  useEffect(() => {
    const pic = live.current?.parentElement;
    const room = pic?.parentElement;
    if (!pic || !room) return;
    const fit = () => {
      const w = room.clientWidth;
      const h = room.clientHeight;
      const phone = innerWidth <= 900;
      const [from, to] = phone ? [0.03, 0.97] : [0.03, 0.6];
      const start = Math.max(w * (phone ? 1 : 1.18), (h * 16) / 9);
      const end = Math.min(((to - from) * w) / (THING[1] - THING[0]), (h * 16) / 9);
      const x0 = phone ? (w - start) / 2 : -0.2 * start;
      const x1 = ((from + to) / 2) * w - ((THING[0] + THING[1]) / 2) * end;
      const set = (k: string, v: string) => pic.style.setProperty(k, v);
      set("--w", `${start}px`);
      set("--x0", `${x0}px`);
      set("--dx", `${x1 - x0}px`);
      set("--less", String(1 - end / start));
      set("--s", String(start / W));
    };
    const watch = new ResizeObserver(fit);
    watch.observe(room);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (motionOff) dress(REST[step]);
  }, [motionOff, step]);

  useEffect(() => {
    now.current.step = step;
    now.current.wake();
  }, [step]);

  useEffect(() => {
    const state = now.current;
    const el = scene.current;
    if (!el || !canvas.current || motionOff) return;
    let reel: ReturnType<typeof playReel> | null = null;
    let at = -1;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const x = flat
        ? now.current.step
        : glide(-el.getBoundingClientRect().top / unit(el, stage.current, REST.length), REST.length);
      const i = Math.min(REST.length - 2, Math.floor(x));
      const goal = REST[i] + (REST[i + 1] - REST[i]) * (x - i);
      at = at < 0 ? goal : at + (goal - at) * 0.14;
      if (Math.abs(goal - at) < 0.002) at = goal;
      reel?.seek(at);
      dress(at);
      if (at !== goal) raf = requestAnimationFrame(paint);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    now.current.wake = wake;
    const off = onScrollFrame(wake);
    // the pictures are fetched only when the visitor gets near
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || reel || !canvas.current) return;
        near.disconnect();
        drawn.current = 0;
        reel = playReel(
          canvas.current,
          { ...REEL, every: Math.max(thrift(), innerWidth < 900 ? 2 : 1) },
          () => setOn(true),
          (p) => {
            drawn.current = p;
            wake();
          },
        );
        wake();
      },
      { rootMargin: "150% 0px" },
    );
    near.observe(el);
    return () => {
      off();
      near.disconnect();
      cancelAnimationFrame(raf);
      reel?.stop();
      state.wake = () => {};
      setOn(false);
    };
  }, [flat, motionOff, scene, stage]);

  const still = String(Math.round(REST[motionOff ? step : 0] * (REEL.count - 1))).padStart(3, "0");
  return (
    <div ref={box} className="loom" aria-hidden="true">
      <div className="loom-pic">
        {/* eslint-disable-next-line @next/next/no-img-element -- one picture of the film, already made in its size */}
        <img src={`/thread/s/${still}.webp`} alt="" loading="lazy" width={1200} height={675} />
        <canvas ref={canvas} className={cn((!on || motionOff) && "opacity-0")} />
        <div ref={live} className="loom-live">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element -- laid on the photographed screens by a matrix */}
            <img src="/mock/ganli-d.webp" alt="" loading="lazy" style={onto(1440, 900, LAPTOP)} />
            {/* eslint-disable-next-line @next/next/no-img-element -- as above */}
            <img src="/mock/ganli-m.webp" alt="" loading="lazy" style={onto(560, 1213, PHONE)} />
          </div>
        </div>
      </div>
    </div>
  );
}
