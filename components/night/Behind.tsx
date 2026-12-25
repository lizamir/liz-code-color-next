"use client";

import { useEffect, useRef, useState } from "react";
import { LAYERS } from "@/content";
import NightIcon from "@/components/night/icons";
import { onScrollFrame } from "@/lib/scroll-fx/loop";
import { useMotionOff } from "@/lib/stores/a11y";
import { cn } from "@/lib/ui/cn";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const step = "flex flex-col justify-center";
const tall = "min-h-[46svh] mobile:min-h-[40svh]";

const HANDOFF = "כשהסוכן לא יודע, הוא מעביר אליכם.";

/** 05:30: one booking comes apart into the five things that made it happen, then closes back into one. */
export default function Behind() {
  const motionOff = useMotionOff();
  const stage = useRef<HTMLDivElement>(null);
  const steps = useRef<HTMLOListElement>(null);
  const [at, setAt] = useState(-1);

  useEffect(() => {
    const list = steps.current;
    const box = stage.current;
    if (!list || !box) return;
    if (motionOff) {
      box.style.setProperty("--open", "1");
      return;
    }
    return onScrollFrame(() => {
      const r = list.getBoundingClientRect();
      const vh = innerHeight;
      if (r.bottom < -vh || r.top > vh * 2) return;
      // the reading line: mid screen on a computer, lower on phones where the sheets sit above the text
      const line = vh * (innerWidth > 900 ? 0.5 : 0.72);
      const opened = clamp01((line + vh * 0.35 - r.top) / (vh * 0.45));
      const closed = clamp01((line + vh * 0.05 - r.bottom) / (vh * 0.3));
      box.style.setProperty("--open", (opened * (1 - closed)).toFixed(3));
      const i = Math.floor(((line - r.top) / r.height) * LAYERS.length);
      setAt(Math.min(LAYERS.length, Math.max(-1, i)));
    });
  }, [motionOff]);

  return (
    <section
      id="behind"
      data-hour="dawn"
      aria-labelledby="behind-title"
      className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-[4vw] px-[clamp(18px,4vw,64px)] mobile:grid-cols-1"
    >
      <div className="pt-[14svh] mobile:order-first mobile:pt-24">
        <h2
          id="behind-title"
          className="font-heading text-[length:clamp(2.6rem,5.2vw,5.4rem)] leading-[1.1] font-black [text-wrap:balance] mobile:text-[length:10.6vw]"
        >
          תור אחד. חמישה דברים שקרו לבד.
        </h2>
      </div>

      <div
        ref={stage}
        aria-hidden="true"
        className={cn(
          "sheets relative col-start-2 row-[1/4] grid h-svh place-items-center mobile:z-1 mobile:col-start-1 mobile:row-auto mobile:-mx-[18px] mobile:h-[50svh] mobile:overflow-clip mobile:bg-paper",
          !motionOff && "sticky top-0 mobile:h-svh mobile:grid-rows-[54svh_1fr] mobile:pt-[4svh]",
        )}
      >
        <div className="relative aspect-[1.5] w-[min(27vw,46svh)] [--gap:min(8.6vw,13.6svh)] mobile:w-[min(46vw,25svh)] mobile:[--gap:7.6svh]">
          {LAYERS.map((l, i) => (
            <div
              key={l.name}
              className="sheet flex items-end justify-end gap-[5%] rounded-[16px] px-[6%] pb-[4%]"
              style={{ ["--i" as string]: i }}
              data-on={i === at ? "" : undefined}
            >
              <NightIcon name={l.icon} className="w-[17%]" />
              <b className="font-heading text-[length:clamp(1rem,2.3vw,2.3rem)] leading-tight font-black">{l.name}</b>
            </div>
          ))}
        </div>
        {!motionOff && (
          <div className="hidden w-full self-start px-[18px] mobile:block">
            {at === LAYERS.length ? (
              <b className="block font-heading text-[length:clamp(2.1rem,6vw,3.4rem)] leading-[1.15] font-black">
                {HANDOFF}
              </b>
            ) : (
              <>
                <b className="block font-heading text-[length:clamp(2.2rem,6vw,3.4rem)] leading-[1.1] font-black">
                  {LAYERS[Math.max(0, at)].name}
                </b>
                <span className="mt-3 block max-w-[34ch] text-[1.25rem] leading-[1.5] text-muted">
                  {LAYERS[Math.max(0, at)].text}
                </span>
              </>
            )}
          </div>
        )}
      </div>

      <ol ref={steps} className="col-start-1 m-0 list-none p-0">
        {LAYERS.map((l, i) => (
          <li
            key={l.name}
            className={cn(
              step,
              motionOff ? "py-7" : [tall, "[transition:opacity_0.4s] mobile:opacity-0"],
              at >= 0 && i !== at && "wide:opacity-85",
            )}
          >
            <h3 className="font-heading text-[length:clamp(1.95rem,3.6vw,3.3rem)] leading-[1.1] font-black">
              {l.name}
            </h3>
            <p className="mt-3 max-w-[34ch] text-[1.3rem] leading-[1.5] text-muted">{l.text}</p>
          </li>
        ))}
      </ol>
      <p
        className={cn(
          "col-start-1 flex min-h-[70svh] flex-col justify-center font-heading text-[length:clamp(1.9rem,3.3vw,3.3rem)] leading-[1.15] font-black [text-wrap:balance]",
          !motionOff && "mobile:min-h-[70svh] mobile:opacity-0",
        )}
      >
        {HANDOFF}
      </p>
    </section>
  );
}
