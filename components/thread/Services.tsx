"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { NIGHT_SERVICES } from "@/content";
import DemoTag from "@/components/night/DemoTag";
import ServiceExample from "@/components/night/ServiceExample";
import Turn from "@/components/thread/Turn";
import { isle, tab, tabLit } from "@/components/ui/controls";
import { cn } from "@/lib/ui/cn";
import { pastOf, useScrollSteps } from "@/lib/hooks/useScrollSteps";
import { glide } from "@/lib/thread/frames";
import { hang, type Hanging } from "@/lib/thread/hang";

const COUNT = NIGHT_SERVICES.length;

/**
 * The services on one long thread. Scrolling pulls the thread sideways, from the shop sign of the past to a whole
 * system. Every old tool swings on it, and the same scrolling turns it into what does its job today;
 * next to it that thing can be tried.
 */
export default function Services() {
  const { step, go, flat, motionOff, scene, stage, within } = useScrollSteps(COUNT, 0.85);
  const track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const api = useRef<Hanging | null>(null);
  const now = useRef({ step, at: 0 });

  useEffect(() => {
    now.current.step = step;
    api.current?.light(step);
  }, [step]);

  useEffect(() => {
    const el = track.current;
    const st = stage.current;
    if (!el || !st || !canvas.current) return;
    const sec = el.closest("section")!;
    const place = () => {
      const n = now.current;
      const goal = flat ? n.step : glide(pastOf(sec, st, COUNT), COUNT);
      n.at += (goal - n.at) * (motionOff ? 1 : 0.24);
      if (Math.abs(goal - n.at) < 0.0005) n.at = goal;
      return n.at * st.clientWidth;
    };
    const h = hang(el, canvas.current, { still: motionOff, track: place });
    api.current = h;
    h.light(now.current.step);
    return () => {
      h.stop();
      el.style.transform = "";
    };
  }, [flat, motionOff, stage]);

  return (
    <section id="services" data-hour="dusk" aria-labelledby="services-title" className="scene pull-scene" {...scene}>
      <div ref={stage} className="scene-stage pull-stage wall">
        <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
        <h2 id="services-title" className="pull-title">
          <span className="block">מתחילים מאתר.</span> <span className="block">מגיעים עד מערכת שלמה.</span>
        </h2>
        <div role="group" aria-label="השירותים, לאורך החוט" className={cn("pull-tabs", isle)}>
          {NIGHT_SERVICES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={cn(tab, tabLit)}
              aria-pressed={i === step}
              onClick={() => go(i)}
            >
              <Image src={`/thread/${s.id}.webp`} alt="" width={60} height={64} sizes="60px" />
              <span>{s.name}</span>
            </button>
          ))}
        </div>
        <div ref={track} className="pull-track">
          {NIGHT_SERVICES.map((s, i) => {
            return (
              <div key={s.id} className="pull-room" inert={i !== step}>
                <Turn
                  id={s.id}
                  index={i}
                  active={i === step}
                  near={Math.abs(i - step) < 2}
                  motionOff={motionOff}
                  within={flat ? null : within}
                />
                <div className="pull-new">
                  <h3>
                    <span className="sr-only">היום: </span>
                    {s.name}
                  </h3>
                  <p>{s.text}</p>
                  <div className="pull-try">
                    <DemoTag className="mb-4 flex mobile:mb-2.5">דוגמה, בחרו ונסו</DemoTag>
                    <ServiceExample id={s.id} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
