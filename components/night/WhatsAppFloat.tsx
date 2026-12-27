"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/content";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { onScrollFrame } from "@/lib/scroll-fx/loop";
import { cn } from "@/lib/ui/cn";

/** A round WhatsApp button: after the opening, and until the closing section offers its own.
 *  It fits in the margin of a wide screen; on anything narrower it hides while scrolling down, so it never covers the ends of the lines being read. */
export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let last = scrollY;
    let down = false;
    return onScrollFrame(() => {
      // small jitters do not count as a change of direction
      if (Math.abs(scrollY - last) > 6) {
        down = scrollY > last;
        last = scrollY;
      }
      const end = document.getElementById("contact")?.getBoundingClientRect().top ?? Infinity;
      const story = document.querySelector(".film, .story")?.getBoundingClientRect().bottom ?? 0;
      const inRange = scrollY > innerHeight * 0.9 && story < innerHeight * 0.6 && end > innerHeight * 0.7;
      setShow(inRange && !(down && innerWidth < 1400));
    });
  }, []);
  return (
    <a
      href={SITE.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="ספרו לי על העסק בוואטסאפ"
      data-show={show ? "" : undefined}
      className={cn(
        "wa-float fixed bottom-5 left-1.5 z-180 grid h-12 w-12 place-items-center rounded-full bg-whatsapp text-white shadow-[0_0_0_2px_#fff,0_12px_26px_-8px_#0009] [transition:opacity_0.3s,scale_0.35s_var(--ease-spring),visibility_0.3s] hover:scale-[1.08] mobile:bottom-3 mobile:left-2.5 mobile:h-[50px] mobile:w-[50px]",
        show ? "visible opacity-100" : "invisible scale-[0.6] opacity-0",
      )}
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}
