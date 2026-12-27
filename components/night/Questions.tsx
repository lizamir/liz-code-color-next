"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { FAQ } from "@/content";
import { quietLink } from "@/components/night/look";
import Hang from "@/components/thread/Hang";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { whatsappLink } from "@/lib/links";

/** Every answer is open: nothing to click in order to read. The question in the reading line is lit, and beside them
 *  hangs the thread itself, tied into a question. */
export default function Questions() {
  const list = useRef<HTMLDListElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.target.toggleAttribute("data-on", e.isIntersecting)),
      {
        rootMargin: "-42% 0px -57.9% 0px",
      },
    );
    list.current?.querySelectorAll(".ask").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="faq"
      data-hour="dusk"
      aria-labelledby="faq-title"
      className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-x-[5vw] px-[clamp(18px,4vw,64px)] py-[clamp(80px,9vw,140px)] mobile:grid-cols-[minmax(0,1fr)_auto] mobile:gap-x-4"
    >
      <div className="self-start mobile:col-span-2 mobile:grid mobile:grid-cols-[minmax(0,1fr)_auto] mobile:items-center wide:sticky wide:top-[84px]">
        <div>
          <h2 id="faq-title" className="font-heading text-[length:clamp(1.7rem,3vw,3.2rem)] leading-[1.12]">
            שאלות
          </h2>
          <p className="mt-3 max-w-[26ch] text-[1.2rem] leading-[1.5] text-muted">יש לכם שאלה אחרת? אני עונה בעצמי.</p>
          <a className={quietLink} href={whatsappLink("היי ליז, יש לי שאלה:")} target="_blank" rel="noreferrer">
            <WhatsAppIcon size={20} /> לשאול בוואטסאפ
          </a>
        </div>
        <Hang className="faq-hang pt-[86px] pb-6 mobile:w-[120px] mobile:pt-[50px]">
          <div
            data-hang="0.5"
            data-hang-y="0.01"
            data-drop="62"
            className="mx-auto w-fit cursor-grab active:cursor-grabbing"
          >
            <Image
              src="/thread/gems/ask.webp"
              alt=""
              width={552}
              height={1100}
              sizes="280px"
              draggable={false}
              className="block h-[min(46svh,480px)] w-auto mobile:h-[190px]"
            />
          </div>
        </Hang>
      </div>
      <dl ref={list} className="m-0 grid gap-[clamp(34px,3.6vw,56px)] mobile:col-span-2 mobile:mt-8">
        {FAQ.map((f) => (
          <div key={f.q} className="ask relative ps-[26px]">
            <dt className="font-heading text-[length:clamp(1.15rem,1.5vw,1.5rem)] leading-[1.2] font-black">{f.q}</dt>
            <dd className="m-0 mt-2.5 max-w-[52ch] text-[1.2rem] leading-[1.6] text-muted">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
