"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { GANLI_ROLES } from "@/content";
import { quietLink } from "@/components/night/look";
import { cn } from "@/lib/ui/cn";

/** A whole system for a real client: choose a role and the screen inside the laptop changes. */
export default function GanliSystem() {
  const [at, setAt] = useState(0);
  const role = GANLI_ROLES[at];
  return (
    <section
      id="ganli"
      data-hour="day"
      aria-labelledby="ganli-title"
      className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] items-center gap-x-[4vw] overflow-hidden px-[clamp(18px,4vw,64px)] py-[clamp(80px,11vw,168px)] mobile:grid-cols-1 mobile:gap-y-9"
    >
      <h2
        id="ganli-title"
        className="col-span-full mb-[clamp(24px,4vw,56px)] font-heading text-[length:clamp(2.4rem,5.2vw,5.3rem)] leading-[1.1] font-black [text-wrap:balance] mobile:mb-0 mobile:text-[length:10.4vw]"
      >
        מערכת אחת. כל אחד רואה רק את מה ששלו.
      </h2>

      <div className="mobile:order-last">
        <p className="text-[1.25rem] leading-[1.5]">
          <b>גנלי</b>, משפחתון ולקוחה אמיתית: אתר, אזור אישי ומערכת ניהול במקום אחד.
        </p>
        <div role="group" aria-label="מי נכנס למערכת" className="mt-7 grid gap-3">
          {GANLI_ROLES.map((r, i) => (
            <button
              key={r.id}
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className="group/r flex min-h-[72px] items-center gap-5 rounded-[18px] px-5 text-start font-heading text-[length:clamp(1.5rem,2.1vw,2rem)] leading-[1.15] font-black shadow-[inset_0_0_0_2px_var(--line)] [transition:background_0.25s,color_0.25s,translate_0.35s_var(--ease-out)] hover:shadow-[inset_0_0_0_2px_var(--accent)] aria-pressed:[translate:-10px_0] aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              <i
                aria-hidden="true"
                className="block aspect-[0.7] w-[26px] flex-none rounded-[26%/18%] border-2 border-current group-aria-pressed/r:border-lamp group-aria-pressed/r:bg-lamp"
              />
              {r.label}
            </button>
          ))}
        </div>
        <p className="mt-6 min-h-[4.6em] max-w-[36ch] text-[1.2rem] leading-[1.5] text-muted" aria-live="polite">
          {role.text}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-7 gap-y-2">
          <a className="btn btn-accent rounded-[12px]" href="/demos/ganli/login/">
            <span>לנסות את המערכת</span>
          </a>
          <Link className={quietLink} href="/work/ganli/" data-title="גנלי">
            איך זה נבנה
          </Link>
        </div>
      </div>

      <figure className="m-0 px-[2%]">
        <div className="rounded-[20px_20px_4px_4px] bg-device p-[1.4%] pb-[1.8%] shadow-[0_40px_60px_-30px_#151a2e99]">
          <div className="relative grid overflow-hidden rounded-[9px]">
            {GANLI_ROLES.map((r, i) => (
              <Image
                key={r.id}
                src={r.src}
                alt={i === at ? `המסך של ${r.label} במערכת גנלי, עם נתוני הדגמה` : ""}
                width={1600}
                height={1000}
                sizes="(max-width: 900px) 94vw, 860px"
                className={cn(
                  "col-start-1 row-start-1 h-auto w-full [transition:clip-path_0.7s_var(--ease-out)]",
                  // the chosen screen opens like a shutter over the previous one
                  i === at ? "z-1 [clip-path:inset(0)]" : "[clip-path:inset(0_0_100%_0)]",
                )}
              />
            ))}
            <i
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-2 bg-[linear-gradient(112deg,#ffffff2e_0_18%,#fff0_18.3%)]"
            />
          </div>
        </div>
        <div aria-hidden="true">
          <div className="mx-[7%] h-[clamp(4px,0.5vw,7px)] bg-[linear-gradient(90deg,#4b5069,#23273a_12%_88%,#4b5069)]" />
          <div className="relative -mx-[2.2%] h-[clamp(11px,1.5vw,22px)] rounded-[4px_4px_50%_50%/4px_4px_100%_100%] bg-[linear-gradient(#f3f4fa,#c3c8da_22%,#8f95ad_70%,#6d7390)] shadow-[0_26px_30px_-14px_#151a2e80]">
            <i className="absolute start-1/2 top-0 h-[42%] w-[15%] translate-x-1/2 rounded-b-[8px] bg-[#9aa0b8]" />
          </div>
        </div>
        <figcaption className="mt-5 text-[1rem] text-muted">מסכים אמיתיים מהמערכת, עם נתוני הדגמה.</figcaption>
      </figure>
    </section>
  );
}
