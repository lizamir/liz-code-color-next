"use client";

import Image from "next/image";
import Link from "next/link";
import { GANLI_ROLES } from "@/content";
import { quietLink } from "@/components/night/look";
import { useScrollSteps } from "@/lib/hooks/useScrollSteps";
import { cn } from "@/lib/ui/cn";

/** The key of one role. It turns when it is the one in use. */
function Key() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 24" className="ganli-key">
      <path d="M12 1a11 11 0 1 0 10.400 14.500H30l3-3 3 3 3-3 3 3 5-5-4-4H22.400A11 11 0 0 0 12 1zm-2 7a4 4 0 1 1 0 8 4 4 0 0 1 0-8z" />
    </svg>
  );
}

/** A whole system for a real client: three keys, and each one opens another screen in the laptop. Scrolling turns them. */
export default function GanliSystem() {
  const { step: at, go, scene, stage } = useScrollSteps(GANLI_ROLES.length);
  return (
    <section id="ganli" data-hour="mist" aria-labelledby="ganli-title" className="scene" {...scene}>
      <div ref={stage} className="scene-stage ganli-stage">
        <h2 id="ganli-title" className="ganli-title">
          <span className="block">מערכת אחת.</span> <span className="block">כל אחד רואה רק את מה ששלו.</span>
        </h2>

        <div className="ganli-side">
          <p className="ganli-who">
            <b>גנלי</b>, משפחתון ולקוחה אמיתית: אתר, אזור אישי ומערכת ניהול במקום אחד.
          </p>
          <div role="group" aria-label="מי נכנס למערכת" className="ganli-keys">
            {GANLI_ROLES.map((r, i) => (
              <button key={r.id} type="button" aria-pressed={i === at} onClick={() => go(i)} className="ganli-role">
                <Key />
                {r.label}
              </button>
            ))}
          </div>
          <div className="ganli-text" aria-live="polite">
            {GANLI_ROLES.map((r, i) => (
              <p key={r.id} data-on={i === at ? "" : undefined}>
                {r.text}
              </p>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-7 gap-y-2">
            <a className="btn btn-accent rounded-[12px]" href="/demos/ganli/login/">
              <span>לנסות את המערכת</span>
            </a>
            <Link className={quietLink} href="/work/ganli/" data-title="גנלי">
              איך זה נבנה
            </Link>
          </div>
        </div>

        <figure className="ganli-screen">
          <div className="rounded-[20px_20px_4px_4px] bg-device p-[1.4%] pb-[1.8%] shadow-[0_40px_60px_-30px_#1d1a2099]">
            <div className="relative grid overflow-hidden rounded-[9px]">
              {GANLI_ROLES.map((r, i) => (
                <Image
                  key={r.id}
                  src={r.src}
                  alt={`המסך של ${r.label} במערכת גנלי, עם נתוני הדגמה`}
                  aria-hidden={i !== at}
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
            <div className="mx-[7%] h-[clamp(4px,0.5vw,7px)] bg-[linear-gradient(90deg,#3d3a45,#1d1a20_12%_88%,#3d3a45)]" />
            <div className="relative -mx-[2.2%] h-[clamp(11px,1.5vw,22px)] rounded-[4px_4px_50%_50%/4px_4px_100%_100%] bg-[linear-gradient(#fffdf8,#d9d3c8_22%,#a39c94_70%,#7d767a)] shadow-[0_26px_30px_-14px_#1d1a2080]">
              <i className="absolute start-1/2 top-0 h-[42%] w-[15%] translate-x-1/2 rounded-b-[8px] bg-[#a39c94]" />
            </div>
          </div>
          <figcaption className="mt-4 text-[1rem] text-muted mobile:mt-2">
            מסכים אמיתיים מהמערכת, עם נתוני הדגמה.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
