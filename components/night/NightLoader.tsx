import type { CSSProperties } from "react";
import { cn } from "@/lib/ui/cn";

/** Two walls of windows, one per screen shape: [columns, rows, the windows left out around the logo]. */
const WALLS = [
  { cols: 10, rows: 6, dark: [3, 6, 2, 3], className: "portrait:hidden grid-cols-[repeat(10,1fr)]" },
  { cols: 5, rows: 8, dark: [0, 4, 3, 4], className: "hidden portrait:grid grid-cols-[repeat(5,1fr)]" },
];

function Wall({ cols, rows, dark: [x0, x1, y0, y1], className }: (typeof WALLS)[number]) {
  return (
    <div className={cn("absolute inset-0 grid auto-rows-fr", className)}>
      {Array.from({ length: cols * rows }, (_, i) => {
        const x = i % cols;
        const y = Math.floor(i / cols);
        // how far from the logo, 0 to 1: the light travels outward, and the wall opens the same way
        const far = Math.hypot((x + 0.5) / cols - 0.5, (y + 0.5) / rows - 0.5) / 0.7;
        const free = x >= x0 && x <= x1 && y >= y0 && y <= y1;
        return <i key={i} data-window={free ? undefined : ""} style={{ "--far": far.toFixed(2) } as CSSProperties} />;
      })}
    </div>
  );
}

/**
 * The opening: the logo is written like a line of code, its cursor lights the windows around it, and the wall opens
 * window by window onto the site. Pure CSS (motion/intro.css), so it can never get stuck. The boot script shows it
 * once per visit and lets a click or a key skip it.
 */
export default function NightLoader() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-base" />
      {WALLS.map((w) => (
        <Wall key={w.cols} {...w} />
      ))}
      <div className="intro-logo" dir="ltr">
        <svg viewBox="0 0 40 40">
          <rect width="40" height="40" rx="11" fill="#f6f1e7" />
          <path d="M13 9v22h12" pathLength="1" />
          <rect className="intro-cursor" x="27" y="26.4" width="6.4" height="9.2" rx="1.6" />
        </svg>
        <b>
          {"Liz".split("").map((c, i) => (
            <span key={c} style={{ "--i": i } as CSSProperties}>
              {c}
            </span>
          ))}
        </b>
        <small>CODE &amp; COLOR</small>
      </div>
    </div>
  );
}
