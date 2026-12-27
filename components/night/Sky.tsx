"use client";

import { useEffect, useRef } from "react";
import { onScrollFrame, progressThrough } from "@/lib/scroll-fx/loop";
import { useMotionOff } from "@/lib/stores/a11y";

/** The windows of the row of houses: [x, y], in the order in which they light up. */
const PANES = [
  [252, 176],
  [918, 126],
  [96, 214],
  [640, 196],
  [1180, 206],
  [448, 146],
  [1336, 170],
  [760, 236],
  [292, 236],
  [958, 206],
  [488, 226],
  [1100, 246],
];

/**
 * The hour between two parts of the page, drawn like the story: a row of houses in the color of what comes next.
 * In the evening the sun goes down behind them and their windows light up; at sunrise it comes up. Scrolling moves it.
 * `start` and `end` are the papers of its neighbours, when they differ from the usual ones.
 */
export default function Sky({ to, start, end }: { to: "evening" | "sunrise"; start?: string; end?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const motionOff = useMotionOff();
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (motionOff) {
      el.style.setProperty("--p", "0.7");
      return;
    }
    return onScrollFrame(() => el.style.setProperty("--p", progressThrough(el, 1, 0.35).toFixed(3)));
  }, [motionOff]);
  return (
    <div
      ref={root}
      aria-hidden="true"
      className={`sky sky-${to}`}
      style={{ ["--sky-start" as string]: start, ["--sky-end" as string]: end }}
    >
      <i />
      <svg viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice">
        <path d="M0 200h40v-20h150v20h20v-70h150v64h50v-94h140v110h50v-60h150v80h60v-150h170v90h70v40h70v-60h170v-20h160v170H0z" />
        <path d="M232 106h50a9 9 0 0 1 0 18h-50a9 9 0 0 1 0-18z M240 122h4v12h-4z M272 122h4v12h-4z M430 78h50a9 9 0 0 1 0 18h-50a9 9 0 0 1 0-18z M438 94h4v10h-4z M470 94h4v10h-4z M520 60h4v42h-4z M504 68h36v3h-36z M510 77h24v3h-24z M842 54h60a9 9 0 0 1 0 18h-60a9 9 0 0 1 0-18z M850 70h4v12h-4z M890 70h4v12h-4z M950 38h4v44h-4z M934 46h36v3h-36z M940 55h24v3h-24z M650 124h50a9 9 0 0 1 0 18h-50a9 9 0 0 1 0-18z M658 140h4v12h-4z M688 140h4v12h-4z M1304 102h60a9 9 0 0 1 0 18h-60a9 9 0 0 1 0-18z M1312 118h4v14h-4z M1352 118h4v14h-4z" />
        {PANES.map(([x, y], i) => (
          <rect key={x} x={x} y={y} width="24" height="32" rx="3" style={{ ["--i" as string]: i }} />
        ))}
      </svg>
    </div>
  );
}
