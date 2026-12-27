"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { CREDENTIALS } from "@/content";
import { itemTitle, mainButton } from "@/components/night/look";
import { useScrollSteps } from "@/lib/hooks/useScrollSteps";
import { cn } from "@/lib/ui/cn";

/** The path so far as one thread with five knots: scrolling carries the light from the first degree to today. */
export default function Path() {
  const { step, go, scene, stage } = useScrollSteps(CREDENTIALS.length);
  return (
    <section id="experience" data-hour="night" aria-labelledby="path-title" className="scene" {...scene}>
      <div ref={stage} className="scene-stage path-stage overflow-clip">
        <h2 id="path-title" className="path-title">
          <span className="block">מהנדסת חשמל</span> <span className="block">לסוכני AI.</span>
        </h2>
        <div className="path-say">
          {CREDENTIALS.map((c, i) => (
            <div key={c.title} data-on={i === step ? "" : undefined}>
              <h3 className={itemTitle}>{c.title}</h3>
              <p className="mt-1.5 text-[1.1rem] text-accent-ink">{c.sub}</p>
              <p className="mt-2 max-w-[42ch] text-[length:clamp(1.05rem,1.4vw,1.3rem)] leading-[1.5] text-muted">
                {c.text}
              </p>
              {i === CREDENTIALS.length - 1 && (
                <Link className={cn(mainButton, "mt-5 mobile:mt-3")} href="/resume/">
                  לקורות החיים המלאים
                </Link>
              )}
            </div>
          ))}
        </div>
        <div
          role="group"
          aria-label="התחנות, מהתואר ועד היום"
          className="path"
          style={{ "--at": step, "--n": CREDENTIALS.length } as CSSProperties}
        >
          {CREDENTIALS.map((c, i) => (
            <button
              key={c.title}
              type="button"
              aria-pressed={i === step}
              data-lit={i < step ? "" : undefined}
              onClick={() => go(i)}
            >
              {c.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
