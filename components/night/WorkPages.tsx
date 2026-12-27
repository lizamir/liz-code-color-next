"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { NIGHT_WORK } from "@/content";
import Devices from "@/components/ui/Devices";
import { quietLink } from "@/components/night/look";
import { onScrollFrame } from "@/lib/scroll-fx/loop";
import { useMotionOff } from "@/lib/stores/a11y";
import { cn } from "@/lib/ui/cn";

const LOOK = ["bg-cream text-navy", "bg-ember text-cream-2", "bg-mist text-navy"];

/** Three calendar pages, one per project. On tall enough screens each page is pinned and the next lands on it. */
export default function WorkPages() {
  const list = useRef<HTMLOListElement>(null);
  const motionOff = useMotionOff();

  useEffect(() => {
    if (motionOff || !list.current) return;
    const cards = [...list.current.children] as HTMLElement[];
    return onScrollFrame(() => {
      cards.forEach((c, i) => {
        const next = cards[i + 1];
        if (!next) return;
        // 0 while the next page is a screen away, 1 when it covers this one
        const gap = next.getBoundingClientRect().top - c.getBoundingClientRect().top;
        const under = 1 - Math.min(1, Math.max(0, gap / c.offsetHeight));
        (c.firstElementChild as HTMLElement).style.setProperty("--under", under.toFixed(3));
      });
    });
  }, [motionOff]);

  return (
    <section
      id="work"
      data-hour="dusk"
      aria-labelledby="work-title"
      className="px-[clamp(18px,4vw,64px)] pt-[clamp(80px,11vw,168px)] pb-[clamp(60px,8vw,120px)]"
    >
      <h2
        id="work-title"
        className="mx-auto mb-[clamp(36px,5vw,80px)] max-w-[13em] text-center font-heading text-[length:clamp(2.4rem,5.2vw,5.3rem)] leading-[1.1] font-black [text-wrap:balance] mobile:text-[length:10.4vw]"
      >
        דברים שבניתי.
      </h2>
      <ol ref={list} className="m-0 grid list-none gap-[clamp(24px,3vw,48px)] p-0">
        {NIGHT_WORK.map((w, i) => (
          <li
            key={w.slug}
            // the next page may lie over the link that got the keyboard focus: move it down
            onFocus={(e) => {
              const card = e.currentTarget;
              const link = e.target;
              if (!link.matches(":focus-visible")) return;
              // after the browser has done its own scrolling to the link
              requestAnimationFrame(() => {
                const next = card.nextElementSibling;
                if (!next) return;
                // the card may move along until it reaches its pin, so one step is not always enough
                for (let n = 0; n < 6; n++) {
                  const over = link.getBoundingClientRect().bottom + 24 - next.getBoundingClientRect().top;
                  if (over <= 0) break;
                  scrollBy({ top: -over, behavior: "instant" });
                }
              });
            }}
            className={cn(!motionOff && "page-pin")}
            style={{ ["--i" as string]: i }}
          >
            <article
              className={cn(
                "page-card relative rounded-[28px] shadow-[0_-18px_50px_-26px_#131217] mobile:rounded-[22px]",
                LOOK[i % LOOK.length],
              )}
            >
              {/* the punched strip every page is torn from */}
              <header className="flex items-center justify-between gap-4 px-[clamp(18px,3vw,48px)] py-4 [border-bottom:2px_dashed_color-mix(in_srgb,currentColor_30%,transparent)]">
                <b className="text-[1.15rem]">{w.kind}</b>
                <span aria-hidden="true" className="flex gap-[clamp(8px,1.4vw,20px)]">
                  {Array.from({ length: 7 }, (_, k) => (
                    <i key={k} className={cn("h-[13px] w-[13px] rounded-full bg-paper", k > 3 && "small:hidden")} />
                  ))}
                </span>
              </header>
              <div className="grid min-h-[min(62svh,600px)] grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-center gap-[4vw] px-[clamp(18px,3vw,48px)] py-[clamp(22px,3.4svh,44px)] mobile:grid-cols-1 mobile:gap-6">
                <div>
                  <h3 className="font-heading text-[length:clamp(2.2rem,4.6vw,4.8rem)] leading-[1.08] font-black [text-wrap:balance]">
                    <Link
                      href={`/work/${w.slug}/`}
                      data-title={w.title}
                      className="inline-block min-h-[50px] decoration-[0.06em] underline-offset-[0.14em] hover:underline"
                    >
                      {w.title}
                    </Link>
                  </h3>
                  <p className="mt-4 max-w-[36ch] text-[1.25rem] leading-[1.5] mobile:text-[1.1rem]">{w.text}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2">
                    {w.link ? (
                      <a
                        className="btn rounded-[12px] bg-accent text-on-accent"
                        href={w.link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {w.link.label}
                      </a>
                    ) : w.soon ? (
                      <span className="inline-flex min-h-[50px] items-center gap-3 text-[1.1rem] font-bold">
                        {w.soon}
                      </span>
                    ) : null}
                    <Link
                      href={`/work/${w.slug}/`}
                      data-title={w.title}
                      className="inline-flex min-h-[50px] items-center border-b-2 border-current text-[1.1rem] font-bold"
                    >
                      איך זה נבנה
                    </Link>
                  </div>
                </div>
                <Link
                  href={`/work/${w.slug}/`}
                  data-title={w.title}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="group/pw block"
                >
                  {w.screen ? (
                    <span className="block">
                      <span className="block rounded-[16px] bg-device p-[10px] shadow-[0_34px_50px_-24px_#131217b0]">
                        <Image
                          src={w.screen}
                          alt=""
                          width={1280}
                          height={720}
                          className="block h-auto w-full rounded-[8px]"
                        />
                      </span>
                      <span className="mx-auto block h-[clamp(20px,3vw,44px)] w-[13%] bg-[linear-gradient(90deg,#8d909c,#d7d9e0,#8d909c)]" />
                      <span className="mx-auto block h-[9px] w-[34%] rounded-[99px_99px_4px_4px] bg-[linear-gradient(#c9ccd6,#8d909c)]" />
                    </span>
                  ) : (
                    <Devices mock={w.mock} alt="" className="mobile:mx-auto mobile:max-w-[440px]" />
                  )}
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ol>
      <p className="mt-10 text-center">
        <Link className={quietLink} href="/dev/#dev-projects">
          לכל הפרויקטים
        </Link>
      </p>
    </section>
  );
}
