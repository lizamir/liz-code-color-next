import type { CSSProperties } from "react";
import { cn } from "@/lib/ui/cn";

/** Every stroke of the name, in the order a hand would lay the thread. */
const STROKES = [
  "M-72 160C-52 168-28 160-8 134C8 112 30 100 54 100A50 50 0 1 1 54 200A50 50 0 0 1 4 150C4 137 7 127 13 118",
  "M84 190C108 172 118 138 134 116",
  "M134 100V200M134 145A43 45 0 0 1 220 145V200",
  "M256 150H352A48 50 0 1 0 304 200C352 200 410 186 412 154C413 134 382 134 382 156C382 186 414 196 440 184C462 174 474 156 476 132",
  "M476 54V168C476 190 488 200 512 199M446 100H512",
  "M548 50V200M548 145A43 45 0 0 1 634 145V200",
  "M676 200V143C676 116 694 100 722 101",
  "M748 150H844A48 50 0 1 0 830 185",
  "M976 150A48 50 0 1 0 880 150A48 50 0 1 0 976 150M976 100V200",
  "M1108 150A48 50 0 1 0 1012 150A48 50 0 1 0 1108 150M1108 50V168C1108 190 1122 200 1146 200",
];

/**
 * The name "one thread" as one line: it comes in as red yarn, makes a loop between the two words, and leaves as a lit
 * fibre that ends in a connection. `draw` lays the thread stroke by stroke (motion/thread.css, once per visit).
 */
export default function Wordmark({ className, draw }: { className?: string; draw?: boolean }) {
  const id = draw ? "wm-draw" : "wm";
  return (
    <svg
      viewBox="-84 36 1262 180"
      className={cn("wordmark block", draw && "wordmark-draw", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="-72" y1="0" x2="1160" y2="0">
          <stop offset="0" stopColor="#dc3643" />
          <stop offset=".42" stopColor="#ee5a4a" />
          <stop offset=".78" stopColor="#ff7a52" />
          <stop offset="1" stopColor="#ff936c" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${id})`} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round">
        {STROKES.map((d, i) => (
          <path key={d} d={d} pathLength={draw ? 1 : undefined} style={{ "--i": i } as CSSProperties} />
        ))}
      </g>
      <circle cx="1160" cy="200" r="15" fill="#ff936c" />
    </svg>
  );
}
