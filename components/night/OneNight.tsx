"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { TALKS, type Talk } from "@/content";
import DemoTag from "@/components/night/DemoTag";
import Window from "@/components/night/Window";
import { onScrollFrame } from "@/lib/scroll-fx/loop";
import { useA11y, useMotionOff } from "@/lib/stores/a11y";
import { cn } from "@/lib/ui/cn";

const DAWN = "05:30";
/** Minutes since midnight of the evening, so the night only ever counts up. */
const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m + (h < 12 ? 1440 : 0);
};
const toClock = (min: number) => {
  const m = Math.round(min) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};
const STOPS = [...TALKS.map((t) => t.time), DAWN].map(toMinutes);
/** Each conversation holds the clock for this much of its stretch; the rest rolls to the next one. */
const HOLD = 0.6;

function Chat({ talk }: { talk: Talk }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
      {talk.lines.map((l) => (
        <li
          key={l.text}
          className={cn(
            "w-fit max-w-[88%] rounded-[20px] px-4 py-2.5 text-[length:clamp(1.1rem,1.55vw,1.5rem)] leading-[1.35] mobile:text-[1rem]",
            l.from === "client"
              ? "self-start rounded-ss-[5px] bg-cream-2 text-navy"
              : "self-end rounded-ee-[5px] bg-accent font-bold text-on-accent",
          )}
        >
          <span className="sr-only">{l.from === "client" ? "לקוחה: " : "הסוכן: "}</span>
          {l.text}
        </li>
      ))}
    </ul>
  );
}

const Heading = () => (
  <h2
    id="night-title"
    className="font-heading text-[length:clamp(1.9rem,3.8vw,3.7rem)] leading-[1.1] font-black [text-wrap:balance]"
  >
    העסק סגור. הסוכן עונה.
  </h2>
);

const LOW = "(max-height: 480px)";
const watchLow = (l: () => void) => {
  const m = matchMedia(LOW);
  m.addEventListener("change", l);
  return () => m.removeEventListener("change", l);
};

/** The big moment: scrolling moves a giant clock through one night, and every conversation lights a window. */
export default function OneNight() {
  const motionOff = useMotionOff();
  const { size } = useA11y();
  const low = useSyncExternalStore(
    watchLow,
    () => matchMedia(LOW).matches,
    () => false,
  );
  // a pinned screen cannot be scrolled, so when a conversation may not fit in it the night is laid out flat
  const flat = motionOff || low || size === 3;
  const root = useRef<HTMLElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el || flat) return;
    return onScrollFrame(() => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight) return;
      const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      const s = Math.min(p * TALKS.length, TALKS.length - 1e-6);
      const i = Math.floor(s);
      const f = Math.max(0, (s - i - HOLD) / (1 - HOLD));
      const roll = f * f * (3 - 2 * f);
      if (clock.current) clock.current.textContent = toClock(STOPS[i] + (STOPS[i + 1] - STOPS[i]) * roll);
      el.style.setProperty("--t", i === TALKS.length - 1 ? roll.toFixed(3) : "0");
      setAt(Math.min(TALKS.length - 1, f > 0.75 ? i + 1 : i));
    });
  }, [flat]);

  // The whole night at once, four hours side by side, nothing pinned
  if (flat) {
    return (
      <section id="night" data-hour="night" aria-labelledby="night-title" className="px-[clamp(18px,4vw,64px)] py-24">
        <Heading />
        <DemoTag className="mt-4 text-muted" />
        <ol className="mt-12 grid list-none grid-cols-4 gap-8 p-0 tablet:grid-cols-2 small:grid-cols-1">
          {TALKS.map((t) => (
            <li key={t.time}>
              <b dir="ltr" className="mb-4 block w-fit font-heading text-[3.4rem] leading-none font-black text-accent">
                {t.time}
              </b>
              <Chat talk={t} />
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section
      ref={root}
      id="night"
      data-hour="night"
      aria-labelledby="night-title"
      className="night-sky relative h-[340svh]"
    >
      <div className="sticky top-0 grid h-svh grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] grid-rows-[auto_1fr_auto] gap-x-[4vw] overflow-hidden px-[clamp(18px,4vw,64px)] pt-[clamp(92px,13svh,130px)] pb-[clamp(20px,5svh,56px)] mobile:grid-cols-1 mobile:grid-rows-[auto_auto_auto_1fr] mobile:gap-y-[1.6svh] wide:pe-[92px]">
        <div className="col-span-full flex items-start justify-between gap-6 mobile:items-center mobile:gap-3">
          <Heading />
          <div className="flex flex-none items-center gap-4 mobile:flex-col-reverse mobile:items-end mobile:gap-1.5">
            <DemoTag className="text-muted" />
            <a
              href="#morning"
              className="inline-flex min-h-[44px] items-center border-b-2 border-accent text-[1.05rem] font-bold whitespace-nowrap"
            >
              דלגו לבוקר
            </a>
          </div>
        </div>

        <span
          ref={clock}
          dir="ltr"
          aria-hidden="true"
          className="self-center justify-self-start font-heading text-[length:min(15vw,36svh)] leading-[1.05] font-black whitespace-nowrap tabular-nums mobile:justify-self-center mobile:text-[length:min(26vw,17svh)]"
        >
          {TALKS[0].time}
        </span>

        <ol
          data-layout-ok="four conversations share one place, only one is shown"
          className="row-span-2 m-0 grid list-none content-center p-0 mobile:order-last mobile:row-span-1 mobile:content-start"
        >
          {TALKS.map((t, i) => (
            <li
              key={t.time}
              className={cn(
                "col-start-1 row-start-1 self-center mobile:self-start",
                i === at
                  ? "opacity-100 [transition:opacity_0.3s_0.16s,translate_0.5s_var(--ease-out)_0.16s]"
                  : "opacity-0 [transition:opacity_0.14s,translate_0.3s]",
                i < at && "[translate:0_-28px]",
                i > at && "[translate:0_28px]",
              )}
            >
              <span className="sr-only">{`בשעה ${t.time}, ${t.result}`}</span>
              <Chat talk={t} />
            </li>
          ))}
        </ol>

        <div aria-hidden="true" className="flex gap-[clamp(10px,2vw,32px)] mobile:[@media(max-height:700px)]:hidden">
          {TALKS.map((t, i) => (
            <span
              key={t.time}
              className="flex items-end gap-3 tablet:flex-col tablet:items-start mobile:flex-1 mobile:gap-1.5"
            >
              <Window
                room={[2, 0, 4, 1][i]}
                on={i <= at}
                className="aspect-[0.7] w-[clamp(56px,min(7.6vw,13svh),132px)] mobile:w-[min(17vw,9svh)]"
              />
              <span
                className={cn(
                  "max-w-[6.5em] text-[1.05rem] leading-[1.2] font-bold transition-opacity duration-500 mobile:text-[0.95rem]",
                  i <= at ? "opacity-100" : "opacity-0",
                )}
              >
                {t.result}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
