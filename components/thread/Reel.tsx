"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { NIGHT_WORK } from "@/content";
import { quietLink } from "@/components/night/look";
import { isle, tab } from "@/components/ui/controls";
import { unit, useScrollSteps } from "@/lib/hooks/useScrollSteps";
import { glide } from "@/lib/thread/frames";
import { cn } from "@/lib/ui/cn";

const COUNT = NIGHT_WORK.length;

/**
 * The works as lit screens on one thread that bends around the visitor. Scrolling, dragging, the arrows and a press
 * on a screen all pull the thread, and the next work comes round to the middle.
 */
export default function Reel() {
  const { step, go, flat, motionOff, scene, stage } = useScrollSteps(COUNT, 0.75);
  const ring = useRef<HTMLDivElement>(null);
  const now = useRef({ step, at: 0, drag: 0, sway: 0, wake: () => {} });

  useEffect(() => {
    now.current.step = step;
    now.current.wake();
  }, [step]);

  useEffect(() => {
    const el = ring.current;
    const st = stage.current;
    if (!el || !st) return;
    const n = now.current;
    const sec = el.closest("section")!;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const goal = (flat ? n.step : glide(-sec.getBoundingClientRect().top / unit(sec, st, COUNT), COUNT)) + n.drag;
      const was = n.at;
      n.at += (goal - n.at) * (motionOff ? 1 : 0.16);
      if (Math.abs(goal - n.at) < 0.0008) n.at = goal;
      // what hangs stays behind a little when its thread is pulled
      n.sway += ((motionOff ? 0 : (n.at - was) * 150) - n.sway) * 0.12;
      if (Math.abs(n.sway) < 0.02) n.sway = 0;
      el.style.setProperty("--sway", n.sway.toFixed(3));
      [...el.children].forEach((c, i) => {
        // the bend closes on itself, so there is a screen on both sides of every work
        const d = ((((i - n.at + COUNT / 2) % COUNT) + COUNT) % COUNT) - COUNT / 2;
        (c as HTMLElement).style.setProperty("--d", d.toFixed(4));
        (c as HTMLElement).style.setProperty("--far", Math.abs(d).toFixed(3));
      });
      if (n.at !== goal || n.sway) wake();
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    n.wake = wake;
    wake();
    // scrolling is followed by frames, so a flick of the wheel never jumps
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", wake);
      removeEventListener("resize", wake);
      n.wake = () => {};
    };
  }, [flat, motionOff, stage]);

  /** Dragging sideways, with a mouse or a finger. */
  const grab = useRef<{ x: number; far: boolean } | null>(null);
  const dragged = useRef(false);
  const release = () => {
    const g = grab.current;
    if (!g) return;
    grab.current = null;
    dragged.current = g.far;
    const by = now.current.drag;
    now.current.drag = 0;
    if (Math.abs(by) > 0.14)
      go(Math.min(COUNT - 1, Math.max(0, step + (by > 0 ? Math.ceil(by - 0.14) : Math.floor(by + 0.14)))));
    now.current.wake();
  };

  return (
    <section id="work" data-hour="dusk" aria-labelledby="work-title" className="scene reel-scene" {...scene}>
      <div ref={stage} className="scene-stage reel-stage wall">
        <div className="reel-top">
          <h2 id="work-title" className="reel-title">
            דברים שבניתי.
          </h2>
          <Link className={quietLink} href="/dev/#dev-projects">
            לכל הפרויקטים
          </Link>
        </div>
        <div
          className="reel-view"
          onPointerDown={(e) => {
            if (e.button) return;
            dragged.current = false;
            grab.current = { x: e.clientX, far: false };
          }}
          onPointerMove={(e) => {
            const g = grab.current;
            if (!g) return;
            const d = e.clientX - g.x;
            if (!g.far && Math.abs(d) > 8) {
              g.far = true;
              e.currentTarget.setPointerCapture(e.pointerId);
            }
            if (!g.far) return;
            // the next work waits on the left: pulling to the right brings it
            now.current.drag = (d / (e.currentTarget.clientWidth * 0.5)) * 1;
            now.current.wake();
          }}
          onPointerUp={release}
          onPointerCancel={release}
          onClickCapture={(e) => {
            if (!dragged.current) return;
            dragged.current = false;
            e.preventDefault();
            e.stopPropagation();
          }}
          onDragStart={(e) => e.preventDefault()}
        >
          <div ref={ring} className="reel-ring">
            {NIGHT_WORK.map((w, i) => (
              <Link
                key={w.slug}
                href={`/work/${w.slug}/`}
                data-title={w.title}
                tabIndex={-1}
                aria-hidden="true"
                data-on={i === step ? "" : undefined}
                className="reel-card"
                style={{ ["--d" as string]: i }}
                onClick={(e) => {
                  if (i === step) return;
                  e.preventDefault();
                  go(i);
                }}
              >
                <span className="reel-hang">
                  <span className="reel-screen">
                    <Image
                      src={w.screen ?? `/mock/${w.mock}-d.webp`}
                      alt=""
                      width={1440}
                      height={900}
                      sizes="(max-width: 900px) 80vw, 720px"
                      draggable={false}
                    />
                  </span>
                  {!w.screen && (
                    <span className="reel-phone">
                      <Image
                        src={`/mock/${w.mock}-m.webp`}
                        alt=""
                        width={560}
                        height={1213}
                        sizes="160px"
                        draggable={false}
                      />
                    </span>
                  )}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="reel-foot">
          <div className="reel-say" aria-live="polite">
            {NIGHT_WORK.map((w, i) => (
              <article key={w.slug} data-on={i === step ? "" : undefined}>
                <div>
                  <p className="text-[1.05rem] font-bold text-accent-ink">{w.kind}</p>
                  <h3 className="mt-1 font-heading text-[length:clamp(1.5rem,2.2vw,2.3rem)] leading-[1.15]">
                    {w.title}
                  </h3>
                </div>
                <p className="max-w-[40ch] text-[1.15rem] leading-[1.45] text-muted mobile:text-[1.05rem]">{w.text}</p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                  {w.link ? (
                    <a className="btn btn-accent" href={w.link.href} target="_blank" rel="noreferrer">
                      {w.link.label}
                    </a>
                  ) : w.soon ? (
                    <span className="inline-flex min-h-[50px] items-center text-[1.1rem]">{w.soon}</span>
                  ) : null}
                  <Link className={quietLink} href={`/work/${w.slug}/`} data-title={w.title}>
                    איך זה נבנה
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div role="group" aria-label="מעבר בין העבודות" className={cn(isle, "reel-nav")}>
            <button
              type="button"
              className={cn(tab, "w-[44px] shrink-0 justify-center px-0")}
              disabled={step === 0}
              onClick={() => go(step - 1)}
              aria-label="העבודה הקודמת"
            >
              <Arrow />
            </button>
            <span className="min-w-[4.4em] text-center text-[1rem]">
              {step + 1} מתוך {COUNT}
            </span>
            <button
              type="button"
              className={cn(tab, "w-[44px] shrink-0 justify-center px-0")}
              disabled={step === COUNT - 1}
              onClick={() => go(step + 1)}
              aria-label="העבודה הבאה"
            >
              <Arrow flip />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

const Arrow = ({ flip }: { flip?: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={cn("size-[22px] shrink-0", flip && "-scale-x-100")}
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
