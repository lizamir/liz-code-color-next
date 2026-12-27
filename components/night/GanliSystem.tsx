"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { GANLI_ROLES } from "@/content";
import { quietLink } from "@/components/night/look";
import { unit, useScrollSteps } from "@/lib/hooks/useScrollSteps";
import { onScrollFrame } from "@/lib/scroll-fx/loop";
import { glide } from "@/lib/thread/frames";

/**
 * A whole system for a real client: three keys, three doors one behind the other. Scrolling turns the key and swings
 * the front screen open on its hinge, exactly as far as the page has moved, and the next one stands behind it.
 */
export default function GanliSystem() {
  const { step: at, go, flat, motionOff, scene, stage } = useScrollSteps(GANLI_ROLES.length, 0.75);
  const doors = useRef<HTMLDivElement>(null);
  const now = useRef({ step: at, at: 0, wake: () => {} });

  useEffect(() => {
    now.current.step = at;
    now.current.wake();
  }, [at]);

  useEffect(() => {
    const el = doors.current;
    const st = stage.current;
    if (!el || !st) return;
    const n = now.current;
    const sec = el.closest("section")!;
    const count = GANLI_ROLES.length;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const goal = flat ? n.step : glide(-sec.getBoundingClientRect().top / unit(sec, st, count), count);
      n.at += (goal - n.at) * (motionOff ? 1 : 0.14);
      if (Math.abs(goal - n.at) < 0.001) n.at = goal;
      [...el.children].forEach((c, i) => {
        const d = n.at - i;
        const door = c as HTMLElement;
        door.style.setProperty("--open", Math.min(1, Math.max(0, d)).toFixed(4));
        door.style.setProperty("--back", Math.min(2, Math.max(0, -d)).toFixed(4));
        door.style.visibility = d >= 0.995 ? "hidden" : "visible";
      });
      if (n.at !== goal) wake();
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    n.wake = wake;
    wake();
    const off = onScrollFrame(wake);
    return () => {
      off();
      cancelAnimationFrame(raf);
      n.wake = () => {};
    };
  }, [flat, motionOff, stage]);

  return (
    <section id="ganli" data-hour="night" aria-labelledby="ganli-title" className="scene" {...scene}>
      <div ref={stage} className="scene-stage ganli-stage">
        <h2 id="ganli-title" className="ganli-title">
          <span className="block">מערכת אחת.</span> <span className="block">כל אחד רואה רק את מה ששלו.</span>
        </h2>

        <div className="ganli-side">
          <p className="ganli-who">
            <b>גנלי</b>, משפחתון ולקוחה אמיתית: אתר, אזור אישי ומערכת ניהול במקום אחד.
          </p>
          <div role="group" aria-label="מי נכנס למערכת" className="ganli-keys">
            {GANLI_ROLES.map((r, i) => (
              <button key={r.id} type="button" aria-pressed={i === at} onClick={() => go(i)} className="ganli-role">
                <Image src="/thread/key.webp" alt="" width={320} height={102} sizes="90px" className="ganli-key" />
                {r.label}
              </button>
            ))}
          </div>
          <div className="ganli-text" aria-live="polite">
            {GANLI_ROLES.map((r, i) => (
              <p key={r.id} data-on={i === at ? "" : undefined}>
                {r.text}
              </p>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-7 gap-y-2">
            <a className="btn btn-accent" href="/demos/ganli/login/">
              <span>לנסות את המערכת</span>
            </a>
            <Link className={quietLink} href="/work/ganli/" data-title="גנלי">
              איך זה נבנה
            </Link>
          </div>
        </div>

        <figure className="ganli-screen">
          <div ref={doors} className="doors">
            {GANLI_ROLES.map((r, i) => (
              <div key={r.id} className="door" style={{ zIndex: GANLI_ROLES.length - i }}>
                <Image
                  src={r.src}
                  alt={`המסך של ${r.label} במערכת גנלי, עם נתוני הדגמה`}
                  aria-hidden={i !== at}
                  width={1600}
                  height={1000}
                  sizes="(max-width: 900px) 94vw, 860px"
                />
              </div>
            ))}
          </div>
          <figcaption className="mt-4 text-[1rem] text-muted mobile:mt-2">
            מסכים אמיתיים מהמערכת, עם נתוני הדגמה.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
