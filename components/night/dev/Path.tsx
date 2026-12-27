"use client";

import Link from "next/link";
import { CREDENTIALS } from "@/content";
import { itemTitle } from "@/components/night/look";
import { useScrollSteps } from "@/lib/hooks/useScrollSteps";

/** What stands on each floor: a bulb, lines of code, two plugs that meet, an agent, the desk of today. */
const FLOORS = [
  "M50 0a26 26 0 0 0-15 47c4 3 5 7 5 11h20c0-4 1-8 5-11A26 26 0 0 0 50 0z M40 62h20v6H40z M42 72h16v6H42z",
  "M8 6h84v62H8z M16 14v46h68V14z M40 22l6 5-10 10 10 10-6 5-15-15z M60 22l-6 5 10 10-10 10 6 5 15-15z M36 68h28v10H36z",
  "M0 34h18V20h22v6h12v8H40v10h12v8H40v6H18V42H0z M100 34H82V20H62v38h20V42h18z",
  "M47 0h6v12h24a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H23a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8h24z M33 28v12h10V28z M57 28v12h10V28z M34 48v6h32v-6z M28 68h44v10H28z",
  "M20 18h52v34H20z M26 24v22h40V24z M10 54h72v6H10z M0 64h100v6H0z M8 70h6v8H8z M86 70h6v8h-6z M86 46h10v18H86z",
];

/** The path so far as one tower: scrolling lights it floor by floor, from the first degree to today. */
export default function Path() {
  const { step, go, scene, stage } = useScrollSteps(CREDENTIALS.length);
  return (
    <section id="experience" data-hour="night" aria-labelledby="path-title" className="scene" {...scene}>
      <div ref={stage} className="scene-stage tower-stage">
        <h2
          id="path-title"
          className="font-heading text-[length:min(4.6vw,8.4svh)] leading-[1.1] font-black mobile:text-[length:min(9.4vw,3.2rem)]"
        >
          <span className="block">מהנדסת חשמל</span> <span className="block">לסוכני AI.</span>
        </h2>
        <div className="tower-say">
          {CREDENTIALS.map((c, i) => (
            <div key={c.title} data-on={i === step ? "" : undefined}>
              <h3 className={itemTitle}>{c.title}</h3>
              <p className="mt-1.5 text-[1.1rem] font-bold text-lamp">{c.sub}</p>
              <p className="mt-2 max-w-[42ch] text-[length:clamp(1.05rem,1.4vw,1.3rem)] leading-[1.5] text-muted">
                {c.text}
              </p>
              {i === CREDENTIALS.length - 1 && (
                <Link className="btn mt-5 rounded-[12px] bg-lamp text-navy mobile:mt-3" href="/resume/">
                  לקורות החיים המלאים
                </Link>
              )}
            </div>
          ))}
        </div>
        <div role="group" aria-label="התחנות, מלמטה למעלה" className="tower">
          {CREDENTIALS.map((c, i) => (
            <button
              key={c.title}
              type="button"
              aria-pressed={i === step}
              data-lit={i < step ? "" : undefined}
              onClick={() => go(i)}
            >
              {c.title}
              <svg viewBox="0 0 100 80" aria-hidden="true" fillRule="evenodd">
                <path d={FLOORS[i]} />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
