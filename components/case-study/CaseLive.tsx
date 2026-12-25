"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { giant, lightButton, mainButton } from "@/components/night/look";
import { island } from "@/components/ui/Devices";
import { useMotionOff } from "@/lib/stores/a11y";
import { cn } from "@/lib/ui/cn";

type View = "desk" | "phone";

/**
 * The live project inside the page: the real site in a frame, with a switch between a computer and a phone.
 * The frame loads only when it comes near the screen. Only for projects hosted on this site (/demos/...).
 */
export default function CaseLive({ href, title, mock }: { href: string; title: string; mock: string }) {
  const [view, setView] = useState<View>("desk");
  // the site inside the frame has its own animations, which this page cannot stop. So when motion is off
  // the frame holds a picture, until the visitor asks for the live site.
  const motionOff = useMotionOff();
  const [asked, setAsked] = useState(false);
  const still = motionOff && !asked;
  const frame = useRef<HTMLIFrameElement>(null);
  // the button that was pressed is gone, so focus moves into the demo that took its place
  useEffect(() => {
    if (asked) frame.current?.focus();
  }, [asked]);
  // a folder link points at its index page, so the frame works on any static server
  const src = href.endsWith("/") ? `${href}index.html` : href;
  return (
    <section className="cl px-[clamp(18px,4vw,64px)]" data-hour="dusk" aria-labelledby="cl-title">
      <div className="cl-head">
        <h2 id="cl-title" className={giant}>
          לנסות בעצמכם.
        </h2>
        <p className="text-[1.2rem] text-muted">
          האתר עצמו, חי בתוך העמוד. אפשר לגלול וללחוץ<span className="mobile:hidden">, וגם לעבור לתצוגת טלפון</span>.
        </p>
      </div>

      <a
        href="#after-demo"
        className="sr-only focus:not-sr-only focus:inline-flex focus:min-h-[48px] focus:items-center focus:rounded-[12px] focus:bg-cobalt focus:px-6 focus:py-3 focus:font-bold focus:text-white"
      >
        דילוג על הדמו
      </a>
      <div className={cn("cl-frame", view === "phone" && "is-phone")}>
        <div className="cl-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span dir="ltr">lizhajage.co.il{href}</span>
        </div>
        {view === "phone" && <i className={island} aria-hidden="true" />}
        {still ? (
          <div className="cl-still">
            <Image
              src={`/mock/${mock}-${view === "desk" ? "d" : "m"}.webp`}
              alt={`צילום מסך של ${title}`}
              width={view === "desk" ? 1440 : 560}
              height={view === "desk" ? 900 : 1212}
              loading="lazy"
            />
            <button type="button" className={mainButton} onClick={() => setAsked(true)}>
              להפעיל את הדמו (יש בו אנימציות)
            </button>
          </div>
        ) : (
          <iframe ref={frame} src={src} title={`${title}, האתר החי`} loading="lazy" />
        )}
      </div>

      <div id="after-demo" tabIndex={-1} className="cl-tools">
        <div className="cl-switch mobile:hidden" role="group" aria-label="גודל התצוגה">
          <button type="button" aria-pressed={view === "desk"} onClick={() => setView("desk")}>
            מחשב
          </button>
          <button type="button" aria-pressed={view === "phone"} onClick={() => setView("phone")}>
            טלפון
          </button>
        </div>
        <a className={lightButton} href={href} target="_blank" rel="noreferrer">
          לפתוח בחלון חדש
        </a>
      </div>
    </section>
  );
}
