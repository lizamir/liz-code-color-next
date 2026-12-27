"use client";

import { useEffect, useRef, useState } from "react";
import { ONCE } from "@/content";
import { playReel, thrift } from "@/lib/thread/frames";

const COUNT = 28;
const TIME = 1900;
/** a full pull of the cord, in pixels */
const PULL = 130;
const src = (id: string, i: number) => `/thread/spin/${id}/${String(i).padStart(3, "0")}.webp`;

const side =
  "min-h-[44px] cursor-pointer px-3 text-[1.1rem] text-muted [transition:color_0.3s] hover:text-ink aria-pressed:text-ink aria-pressed:font-bold";

type Props = { id: keyof typeof ONCE; active: boolean; near: boolean; motionOff: boolean };

/**
 * One old tool on the thread, with a cord under it. Pulling the cord spins it into what does its job today, exactly as
 * far as it is pulled, and pulling again brings it back. The two words beside the cord do the same with a press.
 * Without motion it simply is the new thing.
 */
export default function Turn({ id, active, near, motionOff }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reel = useRef<ReturnType<typeof playReel> | null>(null);
  const at = useRef(0);
  const [seen, setSeen] = useState(false);
  const [close, setClose] = useState(false);
  const [ready, setReady] = useState(false);
  /** what the visitor asked for on this visit to the room; until then it follows its turn */
  const [asked, setAsked] = useState<boolean | null>(null);
  const [wasActive, setWasActive] = useState(active);
  if (wasActive !== active) {
    setWasActive(active);
    setAsked(null);
  }
  /** counts the pulls, so one that was let go half way also runs to its end */
  const [tries, setTries] = useState(0);
  /** nobody pulled yet: after a while the cord shows by itself what it does */
  const [shown, setShown] = useState(false);
  if (shown && !active) setShown(false);
  const today = asked ?? (motionOff || (active && shown));
  /** how far the cord is pulled right now, 0 to 1; null when nobody holds it */
  const cord = useRef<HTMLButtonElement>(null);
  const grab = useRef<{ y: number; from: number; far: boolean } | null>(null);

  useEffect(() => {
    if (!active || !seen || shown || asked !== null || motionOff) return;
    const t = setTimeout(() => !grab.current && setShown(true), 2600);
    return () => clearTimeout(t);
  }, [active, seen, shown, asked, motionOff]);

  const draw = (k: number) => {
    at.current = k;
    reel.current?.seek(k);
    // the light is strongest half way, where the old thing is no longer and the new one not yet
    box.current?.parentElement?.style.setProperty("--leap", Math.sin(Math.PI * k).toFixed(3));
  };
  const pull = (px: number) => cord.current?.style.setProperty("--pull", `${px.toFixed(1)}px`);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const load = new IntersectionObserver((all) => all.some((e) => e.isIntersecting) && setClose(true), {
      rootMargin: "120% 0px",
    });
    // it waits until the whole of it is on the screen, so the change is not missed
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
      reel.current?.stop();
      reel.current = null;
    },
    [],
  );

  useEffect(() => {
    if (motionOff || !ready) return;
    const from = at.current;
    const to = today ? 1 : 0;
    pull(0);
    if (from === to) {
      draw(to);
      return;
    }
    // turned by itself or by a button: the cord moves as if a hand had pulled it
    const el = cord.current;
    const tug = Math.abs(to - from) > 0.6;
    if (tug) el?.setAttribute("data-tug", "");
    let raf = 0;
    let t0 = 0;
    const run = (t: number) => {
      // somebody took hold of the cord: from here on the hand decides
      if (grab.current) return;
      t0 ||= t + (tug ? 240 : 0);
      const k = Math.min(1, Math.max(0, (t - t0) / (TIME * Math.abs(to - from))));
      draw(from + (to - from) * (k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2));
      // the hand lets go of the cord on the way
      if (k > 0.22) el?.removeAttribute("data-tug");
      if (k < 1) raf = requestAnimationFrame(run);
    };
    raf = requestAnimationFrame(run);
    return () => {
      cancelAnimationFrame(raf);
      el?.removeAttribute("data-tug");
    };
  }, [today, ready, motionOff, tries]);

  const once = ONCE[id];
  const moving = ready && !motionOff;
  return (
    <figure className="pull-old">
      <div ref={box} data-hang={once.ring} data-hang-y="0.055" data-drop="74" className="pull-thing">
        {!moving && (
          // eslint-disable-next-line @next/next/no-img-element -- the first or the last picture of the reel, as it is
          <img src={src(id, motionOff && today ? COUNT - 1 : 0)} alt="" loading="lazy" draggable={false} />
        )}
        <canvas ref={canvas} aria-hidden="true" hidden={!moving} />
      </div>
      <figcaption className="pull-when" role="group" aria-label="פעם והיום">
        <button type="button" className={side} aria-pressed={!today} onClick={() => setAsked(false)}>
          <span className="sr-only">פעם: </span>
          {once.was}
        </button>
        <button
          ref={cord}
          type="button"
          className="pull-cord"
          onPointerDown={(e) => {
            if (motionOff || e.button) return;
            grab.current = { y: e.clientY, from: today ? 1 : 0, far: false };
            delete e.currentTarget.dataset.dragged;
            e.currentTarget.setPointerCapture(e.pointerId);
            e.currentTarget.setAttribute("data-held", "");
          }}
          onPointerMove={(e) => {
            const g = grab.current;
            if (!g) return;
            const d = Math.max(0, e.clientY - g.y);
            if (d > 6) g.far = true;
            if (!g.far) return;
            const k = Math.min(1, d / PULL);
            pull(Math.min(d, PULL) * 0.62);
            draw(g.from ? 1 - k : k);
          }}
          onPointerUp={(e) => {
            const g = grab.current;
            grab.current = null;
            e.currentTarget.removeAttribute("data-held");
            if (!g?.far) return;
            e.currentTarget.dataset.dragged = "";
            const moved = Math.abs(at.current - g.from) > 0.35;
            setAsked(moved ? !g.from : !!g.from);
            setTries((n) => n + 1);
          }}
          onPointerCancel={(e) => {
            grab.current = null;
            e.currentTarget.removeAttribute("data-held");
            setTries((n) => n + 1);
          }}
          onClick={(e) => {
            // letting go of a pull is not a press
            if ("dragged" in e.currentTarget.dataset) delete e.currentTarget.dataset.dragged;
            else setAsked(!today);
          }}
        >
          <i aria-hidden="true" />
          <span>{today ? "משכו, חזרה לפעם" : "משכו, קפיצה להיום"}</span>
        </button>
        <button type="button" className={side} aria-pressed={today} onClick={() => setAsked(true)}>
          <span className="sr-only">היום: </span>
          {once.now}
        </button>
      </figcaption>
    </figure>
  );
}
