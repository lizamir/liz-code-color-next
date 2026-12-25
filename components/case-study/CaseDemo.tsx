"use client";

import type { Project } from "@/content";
import { quietLink } from "@/components/night/look";
import { useMotionOff } from "@/lib/stores/a11y";

/**
 * A recorded demo at the top of a project page. The animated image plays on its
 * own; with reduced motion, or animations stopped in the accessibility menu, the still frame shows instead.
 */
export default function CaseDemo({ demo }: { demo: NonNullable<Project["demo"]> }) {
  const still = useMotionOff();
  return (
    <div data-hour="dusk" className="px-[clamp(18px,4vw,64px)] pb-[clamp(60px,8vw,120px)]">
      <figure className="m-0 mx-auto grid max-w-[1280px] gap-4">
        <a
          href={demo.href}
          target="_blank"
          rel="noreferrer"
          className="block overflow-hidden rounded-[22px] bg-device p-[10px] shadow-[0_34px_50px_-24px_#0e1124b0] mobile:mx-auto mobile:w-full mobile:max-w-[400px]"
        >
          <picture>
            {/* on a phone only the chat itself, at a size that can be read */}
            <source
              srcSet={demo.chat.still}
              media="(max-width: 900px) and (prefers-reduced-motion: reduce)"
              width={demo.chat.w}
              height={demo.chat.h}
            />
            <source
              srcSet={still ? demo.chat.still : demo.chat.src}
              media="(max-width: 900px)"
              width={demo.chat.w}
              height={demo.chat.h}
            />
            <source srcSet={demo.still} media="(prefers-reduced-motion: reduce)" />
            <img
              src={still ? demo.still : demo.src}
              alt={demo.alt}
              width={demo.w}
              height={demo.h}
              className="block h-auto w-full rounded-[14px]"
              fetchPriority="high"
            />
          </picture>
        </a>
        <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[1.05rem] text-muted">
          <span className="max-w-[60ch]">
            {demo.caption} <span className="mobile:hidden">{demo.sides}</span>
          </span>
          <a className={quietLink} href={demo.href} target="_blank" rel="noreferrer">
            לצפייה עם עצירה והפעלה
          </a>
        </figcaption>
      </figure>
    </div>
  );
}
