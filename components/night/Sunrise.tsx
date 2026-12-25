"use client";

import { useEffect, useRef } from "react";
import { ROOMS, type RoomName } from "@/components/night/MorningRooms";
import Window from "@/components/night/Window";
import { onScrollFrame } from "@/lib/scroll-fx/loop";
import { useMotionOff } from "@/lib/stores/a11y";

/** The building at 08:00, window by window (five across on a computer, three on a phone). */
const FLOORS: RoomName[] = [
  "laptop",
  "salon",
  "curtains",
  "cafe",
  "pilates",
  "blinds",
  "phone",
  "groomer",
  "cat",
  "hands",
  "florist",
  "drapes",
  "photographer",
  "optician",
  "piano",
];
/** The windows that were lit all night, by their place in the building, and the shadow in each (see Window). */
const LATE: Record<number, number> = { 0: 3, 8: 4, 10: 1 };
const START = 5 * 60 + 30;
const END = 8 * 60;
/** The sun is up after this much of the scroll; the rest is time to look at the windows. */
const RISEN = 0.72;

const clock = (t: number) => {
  const m = Math.round(START + (END - START) * t);
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};

/**
 * Where the night ends: the same building, from 05:30 to 08:00. Scrolling lifts the sun behind it and each window
 * opens on a business that has started its day (--t, 0 to 1). With motion off it is simply morning.
 */
export default function Sunrise() {
  const motionOff = useMotionOff();
  const root = useRef<HTMLDivElement>(null);
  const sign = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const set = (t: number) => {
      el.style.setProperty("--t", t.toFixed(3));
      if (sign.current) sign.current.textContent = clock(t);
    };
    if (motionOff) return set(1);
    // the people move only while someone can see them
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-live", e.isIntersecting));
    io.observe(el);
    const stop = onScrollFrame(() => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight * 1.2) return;
      // it starts while the scene is still coming in, so the first full view already has light in it
      const p = (innerHeight * 0.35 - r.top) / (r.height - innerHeight * 0.65);
      const t = Math.min(1, Math.max(0, p / RISEN));
      set(t * t * (3 - 2 * t));
    });
    return () => {
      io.disconnect();
      stop();
    };
  }, [motionOff]);

  return (
    <div ref={root} className="sunrise" data-still={motionOff ? "" : undefined} aria-hidden="true">
      <div className="sunrise-stage">
        <div className="sunrise-dawn" />
        <div className="sunrise-day" />
        <div className="sunrise-sun" />
        <svg className="sunrise-city" viewBox="0 0 1440 460" preserveAspectRatio="none">
          <path d="M0 460V210h70v-60h90v110h60V90h26V50h8v40h46v140h80V170h110v90h560v-60h90V110h100v90h54V60h70v130h76v270z" />
        </svg>
        <div className="sunrise-house">
          <b ref={sign} dir="ltr" className="sunrise-clock">
            {clock(1)}
          </b>
          {FLOORS.map((name, i) => (
            <i key={i} className="sunrise-window" style={{ ["--i" as string]: (i * 7) % FLOORS.length }}>
              <svg viewBox="0 20 200 200" preserveAspectRatio="xMidYMax slice" focusable="false">
                {ROOMS[name]}
              </svg>
              {i in LATE && <Window room={LATE[i]} on className="sunrise-late" />}
            </i>
          ))}
        </div>
        <div className="sunrise-ground" />
      </div>
    </div>
  );
}
