"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ONCE } from "@/content";
import { useSlide } from "@/lib/hooks/useSlide";
import { onScrollFrame } from "@/lib/scroll-fx/loop";
import { playReel, thrift } from "@/lib/thread/frames";

const COUNT = 28;
/** a whole turn takes at least this long, however fast the page is scrolled (seconds) */
const TIME = 1.1;
/** sliding the thing itself this far turns it all the way, in pixels */
const REACH = 150;
const src = (id: string, i: number) => `/thread/spin/${id}/${String(i).padStart(3, "0")}.webp`;

type Props = {
  id: keyof typeof ONCE;
  index: number;
  active: boolean;
  near: boolean;
  motionOff: boolean;
  /** how far the page is inside a step; null when scrolling does not move the scene */
  within: ((i: number) => number) | null;
};

/**
 * One old tool on the thread. Scrolling through its step turns it into what does its job today, and scrolling back
 * brings it back. The switch below says where it is, and moves it with a press or a slide; so does the thing itself.
 * Without motion it simply is the new thing.
 */
export default function Turn({ id, index, active, near, motionOff, within }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reel = useRef<ReturnType<typeof playReel> | null>(null);
  /** 0 is the old thing, 1 is today's: where it is, and where it is going */
  const at = useRef(0);
  const goal = useRef(0);
  const raf = useRef(0);
  const [seen, setSeen] = useState(false);
  const [close, setClose] = useState(false);
  const [ready, setReady] = useState(false);
  const [past, setPast] = useState(false);
  /** the visitor chose a side; it holds until they leave the room */
  const [asked, setAsked] = useState(false);
  const [wasActive, setWasActive] = useState(active);
  if (wasActive !== active) {
    setWasActive(active);
    setAsked(false);
  }

  const draw = useCallback((k: number) => {
    at.current = k;
    reel.current?.seek(k);
    // the light is strongest half way, where the old thing is no longer and the new one not yet
    box.current?.parentElement?.style.setProperty("--leap", Math.sin(Math.PI * k).toFixed(3));
    strip.current?.style.setProperty("--k", k.toFixed(4));
    setPast(k >= 0.5);
  }, []);

  const turn = useCallback(
    (to: number) => {
      goal.current = to;
      if (raf.current) return;
      let last = 0;
      const run = (t: number) => {
        const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016;
        last = t;
        const left = goal.current - at.current;
        const most = dt / TIME;
        const by = Math.max(-most, Math.min(most, left * Math.min(1, dt * 9)));
        const there = Math.abs(left) < 0.004;
        draw(there ? goal.current : at.current + by);
        raf.current = there ? 0 : requestAnimationFrame(run);
      };
      raf.current = requestAnimationFrame(run);
    },
    [draw],
  );

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const load = new IntersectionObserver((all) => all.some((e) => e.isIntersecting) && setClose(true), {
      rootMargin: "120% 0px",
    });
    // (several reports can come at once: the last one is where it is now)
    const look = new IntersectionObserver((all) => setSeen(all[all.length - 1].intersectionRatio > 0.85), {
      threshold: [0, 0.85, 0.9],
    });
    load.observe(el);
    look.observe(el);
    return () => {
      load.disconnect();
      look.disconnect();
    };
  }, []);

  const wanted = close && near && !motionOff;
  useEffect(() => {
    if (!wanted || reel.current || !canvas.current) return;
    const every = Math.max(thrift(), innerWidth < 900 ? 2 : 1);
    reel.current = playReel(canvas.current, { dir: `spin/${id}`, count: COUNT, every }, () => setReady(true));
    reel.current.seek(at.current);
  }, [wanted, id]);
  useEffect(
    () => () => {
      cancelAnimationFrame(raf.current);
      raf.current = 0;
      reel.current?.stop();
      reel.current = null;
    },
    [],
  );

  // scrolling turns it
  useEffect(() => {
    if (motionOff || !active || !ready || asked || !within) return;
    let idle: ReturnType<typeof setTimeout>;
    // the first room is already in place when its step begins; the others slide in first
    const from = index ? 0.2 : 0.08;
    const read = () => {
      const k = Math.min(1, Math.max(0, (within(index) - from) / (0.48 - from)));
      turn(k);
      clearTimeout(idle);
      // the page stopped half way: it finishes by itself
      if (k > 0 && k < 1) idle = setTimeout(() => turn(k < 0.35 ? 0 : 1), 260);
    };
    read();
    const off = onScrollFrame(read);
    return () => {
      off();
      clearTimeout(idle);
    };
  }, [motionOff, active, ready, asked, within, index, turn]);

  // where scrolling does not move the scene, it turns by itself once it is on the screen
  useEffect(() => {
    if (motionOff || within || !active || !seen || !ready || asked) return;
    const t = setTimeout(() => turn(1), 1200);
    return () => clearTimeout(t);
  }, [motionOff, within, active, seen, ready, asked, turn]);

  useEffect(() => {
    if (!motionOff) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      draw(1);
    });
  }, [motionOff, draw]);

  const choose = (today: boolean) => {
    setAsked(true);
    if (motionOff || !ready) {
      goal.current = today ? 1 : 0;
      draw(goal.current);
    } else turn(today ? 1 : 0);
  };
  /** Sliding: left is today, like the page reads. */
  const start = useRef<number | null>(null);
  const slide = (dx: number, reach: number) => {
    start.current ??= at.current;
    cancelAnimationFrame(raf.current);
    raf.current = 0;
    setAsked(true);
    draw(Math.min(1, Math.max(0, start.current - dx / reach)));
  };
  const end = () => {
    start.current = null;
    choose(at.current >= 0.5);
  };
  const onStrip = useSlide({
    off: motionOff,
    move: (_, dx) => slide(dx, (strip.current?.offsetWidth ?? 300) / 2),
    end,
  });
  const onThing = useSlide({ off: motionOff, move: (_, dx) => slide(dx, REACH), end });

  const once = ONCE[id];
  const moving = ready && !motionOff;
  return (
    <figure className="pull-old">
      <div
        ref={box}
        data-hang={once.ring}
        data-hang-y="0.055"
        data-drop="74"
        className="pull-thing"
        {...onThing}
        // a mouse swings it on its thread (lib/thread/hang.ts); a finger turns it
        onPointerDown={(e) => e.pointerType === "touch" && onThing.onPointerDown(e)}
        onClick={() => choose(!past)}
      >
        {!moving && (
          // eslint-disable-next-line @next/next/no-img-element -- the first or the last picture of the reel, as it is
          <img src={src(id, past ? COUNT - 1 : 0)} alt="" loading="lazy" draggable={false} />
        )}
        <canvas ref={canvas} aria-hidden="true" hidden={!moving} />
      </div>
      <figcaption>
        <div ref={strip} className="turn-switch" role="group" aria-label="פעם והיום" {...onStrip}>
          <button type="button" aria-pressed={!past} onClick={() => choose(false)}>
            <small>פעם</small> <span>{once.was}</span>
          </button>
          <button type="button" aria-pressed={past} onClick={() => choose(true)}>
            <small>היום</small> <span>{once.now}</span>
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
