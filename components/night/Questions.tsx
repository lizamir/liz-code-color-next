"use client";

import { useEffect, useRef } from "react";
import { FAQ } from "@/content";

/** Every answer is open: nothing to click in order to read. The question in the reading line is lit. */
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
      className="grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-[4vw] px-[clamp(18px,4vw,64px)] py-[clamp(80px,11vw,168px)] mobile:grid-cols-1 mobile:gap-10"
    >
      <h2
        id="faq-title"
        className="self-start font-heading text-[length:min(5.2vw,6.5rem)] leading-[1.1] font-black mobile:text-[length:10.4vw] wide:sticky wide:top-[110px]"
      >
        שאלות
      </h2>
      <dl ref={list} className="m-0 grid gap-[clamp(34px,3.6vw,56px)]">
        {FAQ.map((f) => (
          <div key={f.q} className="ask relative ps-[26px]">
            <dt className="font-heading text-[length:clamp(1.35rem,2vw,1.9rem)] leading-[1.2] font-black">{f.q}</dt>
            <dd className="m-0 mt-2.5 max-w-[52ch] text-[1.2rem] leading-[1.6] text-muted">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
