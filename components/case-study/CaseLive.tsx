"use client";

import { useState } from "react";
import Arrow from "@/components/ui/Arrow";
import { island } from "@/components/ui/Devices";
import { cn } from "@/lib/ui/cn";

type View = "desk" | "phone";

/**
 * The live project inside the page: the real site in a frame, with a switch between a computer and a phone.
 * The frame loads only when it comes near the screen. Only for projects hosted on this site (/demos/...).
 */
export default function CaseLive({ href, title }: { href: string; title: string }) {
  const [view, setView] = useState<View>("desk");
  // a folder link points at its index page, so the frame works on any static server
  const src = href.endsWith("/") ? `${href}index.html` : href;
  return (
    <section className="cl container" aria-labelledby="cl-title">
      <div className="cl-head">
        <h2 id="cl-title" className="title">
          לנסות <em>בעצמכם</em>
        </h2>
        <p className="text-muted">האתר עצמו, חי בתוך העמוד. אפשר לגלול, ללחוץ ולעבור לתצוגת טלפון.</p>
      </div>

      <div className={cn("cl-frame", view === "phone" && "is-phone")}>
        <div className="cl-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span dir="ltr">lizhajage.co.il{href}</span>
        </div>
        {view === "phone" && <i className={island} aria-hidden="true" />}
        <iframe src={src} title={`${title}, האתר החי`} loading="lazy" />
      </div>

      <div className="cl-tools">
        <div className="cl-switch" role="group" aria-label="גודל התצוגה">
          <button type="button" aria-pressed={view === "desk"} onClick={() => setView("desk")}>
            מחשב
          </button>
          <button type="button" aria-pressed={view === "phone"} onClick={() => setView("phone")}>
            טלפון
          </button>
        </div>
        <a className="btn btn-ink" href={href} target="_blank" rel="noreferrer">
          <span>
            לפתוח בחלון חדש <Arrow dir="out" />
          </span>
        </a>
      </div>
    </section>
  );
}
