"use client";

import { useRef } from "react";
import { HERO, SITE } from "@/content";
import Window from "@/components/night/Window";
import ShopSign from "@/components/night/ShopSign";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const CELLS = 45;
/** Windows that are already lit when you arrive, and the room behind each. */
const LIT: Record<number, number> = { 3: 5, 9: 4, 15: 0, 22: 2, 27: 6, 41: 1 };

/** The opening: a wall of dark windows built around the headline. A window lights up under the pointer. */
export default function Hero() {
  const last = useRef<Element | null>(null);

  const light = (e: React.PointerEvent) => {
    // a finger keeps its first target while it moves, so ask the page what is under it now
    const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest(".win") ?? null;
    if (hit === last.current) return;
    leave();
    hit?.setAttribute("data-touch", "");
    last.current = hit;
  };
  const leave = () => {
    const el = last.current;
    last.current = null;
    if (el) setTimeout(() => el !== last.current && el.removeAttribute("data-touch"), 450);
  };

  return (
    <section
      id="top"
      data-hour="night"
      aria-labelledby="hero-title"
      className="relative h-svh min-h-[560px] overflow-hidden"
      onPointerMove={light}
      onPointerDown={light}
      onPointerLeave={leave}
    >
      <div className="grid h-full grid-cols-[repeat(14,1fr)] grid-rows-[repeat(6,1fr)] gap-[clamp(6px,0.8vw,14px)] px-[clamp(18px,4vw,64px)] py-[clamp(10px,1.4svh,16px)] mobile:grid-cols-[repeat(5,1fr)] mobile:grid-rows-[repeat(8,1fr)]">
        <div className="pointer-events-none z-1 col-[1/-1] row-[2/4] flex flex-col justify-center mobile:col-[1/-1] mobile:row-[2/5] mobile:justify-end">
          <h1
            id="hero-title"
            className="font-heading text-[length:min(7vw,14svh)] leading-[1.1] font-black whitespace-nowrap mobile:text-[length:min(11.6vw,7.6svh)]"
          >
            {HERO.lines.map(([a, b]) => (
              <span key={b} className="block">
                <span className="mobile:block">{a} </span>
                <span className="mobile:block">{b} </span>
              </span>
            ))}
          </h1>
        </div>
        <div className="z-1 col-[1/10] row-[4/5] flex items-center gap-[clamp(20px,3vw,48px)] mobile:col-[1/-1] mobile:row-[5/7] mobile:flex-col mobile:items-start mobile:justify-center mobile:gap-[2svh]">
          <a className="btn btn-wa flex-none rounded-[12px]" href={SITE.whatsapp} target="_blank" rel="noreferrer">
            <WhatsAppIcon size={22} /> {HERO.cta}
          </a>
          <p className="max-w-[46ch] text-[1.2rem] leading-[1.5] text-muted mobile:-order-1 mobile:text-[1.05rem]">
            {HERO.lead}
          </p>
        </div>
        <span
          className="col-[1/3] row-[5/6] grid place-items-center rounded-[10px] border-2 border-line bg-paper-2 font-heading text-[length:clamp(1.5rem,3.4vw,3.4rem)] leading-none font-black text-accent mobile:col-[1/3] mobile:row-[7/8] mobile:justify-items-start mobile:ps-[12%]"
          dir="ltr"
        >
          {HERO.time}
        </span>
        {Array.from({ length: CELLS }, (_, i) => (
          <Window key={i} room={LIT[i] ?? i * 5 + 2} on={i in LIT} className="mobile:[&:nth-of-type(n+13)]:hidden" />
        ))}
      </div>
      <ShopSign
        swing
        title={HERO.sign[0]}
        note={HERO.sign[1]}
        className="pointer-events-none absolute top-[51svh] left-[8vw] z-2 w-[clamp(210px,min(23vw,42svh),420px)] [--sign:clamp(3.2rem,min(6.9vw,12.5svh),7.6rem)] [--string:11svh] mobile:top-[75svh] mobile:left-[17vw] mobile:w-[42vw] mobile:[--sign:min(12vw,6.4svh)] mobile:[--string:4svh] mobile:[&>div]:pt-8 mobile:[&>div]:pb-3 [@media(max-height:480px)]:hidden"
      />
    </section>
  );
}
