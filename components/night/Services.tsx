"use client";

import { useState } from "react";
import { NIGHT_SERVICES } from "@/content";
import DemoTag from "@/components/night/DemoTag";
import ServiceExample from "@/components/night/ServiceExample";
import { scrollToElement } from "@/lib/scroll";
import { cn } from "@/lib/ui/cn";

/** Six services in giant type. The chosen one floods with night and opens a small example that works. */
export default function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id="services" data-hour="mist" aria-labelledby="services-title" className="pt-[clamp(80px,11vw,168px)]">
      <h2
        id="services-title"
        className="px-[clamp(18px,4vw,64px)] pb-[clamp(36px,5vw,72px)] font-heading text-[length:clamp(1.9rem,3.8vw,3.7rem)] leading-[1.12] font-black"
      >
        <span className="block">מתחילים מאתר.</span> <span className="block">מגיעים עד מערכת שלמה.</span>
      </h2>
      {NIGHT_SERVICES.map((s, i) => {
        const on = i === open;
        return (
          <div
            key={s.id}
            className={cn(
              "flood relative isolate border-t-[1.5px] border-line [transition:color_0.35s,background_0.1s_0.35s]",
              on && "bg-[#1f1c22] text-white",
            )}
            data-on={on ? "" : undefined}
          >
            <h3>
              <button
                type="button"
                id={`service-${s.id}`}
                aria-expanded={on}
                aria-controls={`service-${s.id}-panel`}
                onClick={(e) => {
                  const title = e.currentTarget;
                  setOpen(on ? -1 : i);
                  // the row above just closed: once it has, bring this title back if it slid off the top
                  setTimeout(() => {
                    if (title.getBoundingClientRect().top < 90) scrollToElement(title);
                  }, 600);
                }}
                className="group/s flex w-full items-center gap-[clamp(14px,2.4vw,36px)] px-[clamp(18px,4vw,64px)] py-[clamp(10px,1.3vw,20px)] text-start font-heading text-[length:clamp(2.15rem,6vw,6.2rem)] leading-[1.12] font-black outline-offset-[-6px]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className={cn(
                    "block w-[0.5em] flex-none [transition:rotate_0.4s_var(--ease-out)] group-hover/s:rotate-90",
                    on && "rotate-45 text-lamp group-hover/s:rotate-45",
                  )}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                >
                  <path d="M12 3v18M3 12h18" />
                </svg>
                {s.name}
              </button>
            </h3>
            <div
              id={`service-${s.id}-panel`}
              role="region"
              aria-labelledby={`service-${s.id}`}
              className={cn(
                "grid [transition:grid-template-rows_0.55s_var(--ease-out),visibility_0.55s]",
                on ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-end gap-[5vw] px-[clamp(18px,4vw,64px)] pt-2 pb-[clamp(32px,4.5vw,64px)] mobile:grid-cols-1 mobile:gap-7">
                  <div>
                    <p className="max-w-[30ch] text-[length:clamp(1.25rem,1.9vw,1.75rem)] leading-[1.45]">{s.text}</p>
                    <DemoTag className="mt-6 text-white">דוגמה, אפשר ללחוץ</DemoTag>
                  </div>
                  <div className="min-w-0">
                    <ServiceExample id={s.id} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
