"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { PROCESS } from "@/content";
import { onScrollFrame, progressThrough } from "@/lib/scroll-fx/loop";
import { useMotionOff } from "@/lib/stores/a11y";
import { cn } from "@/lib/ui/cn";

/** Who you work with and how it goes: Liz in her window, and four giant numerals climbing out of theirs. */
export default function HowAndWho() {
  const photo = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  const motionOff = useMotionOff();

  useEffect(() => {
    const el = photo.current;
    const box = root.current;
    if (!el || !box) return;
    if (motionOff) {
      el.style.setProperty("--p", "1");
      return;
    }
    return onScrollFrame(() => el.style.setProperty("--p", progressThrough(box, 0.6, 0.9).toFixed(3)));
  }, [motionOff]);

  return (
    <section
      ref={root}
      id="process"
      data-hour="night"
      aria-labelledby="process-title"
      className="px-[clamp(18px,4vw,64px)] py-[clamp(80px,11vw,168px)]"
    >
      <h2
        id="process-title"
        className="font-heading text-[length:clamp(2.5rem,5.8vw,6rem)] leading-[1.1] font-black mobile:text-[length:10.4vw]"
      >
        <span className="block">מדברים איתי,</span>
        <span className="block">לא עם מחלקה.</span>
      </h2>
      <div className="mt-[clamp(40px,6vw,96px)] grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-[6vw] mobile:grid-cols-1 mobile:gap-14">
        <ol className="m-0 grid list-none gap-[clamp(36px,4.5vw,72px)] p-0">
          {PROCESS.map((s, i) => (
            <li key={s.no} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-[clamp(20px,3vw,52px)]">
              <span
                data-in=""
                aria-hidden="true"
                className="climb grid aspect-[0.7] w-[clamp(92px,13vw,200px)] place-items-center overflow-hidden rounded-[26%/18%] bg-paper-2"
              >
                <b className="block font-heading text-[length:clamp(4.4rem,9vw,8.6rem)] leading-[1.1] font-black text-accent">
                  {i + 1}
                </b>
              </span>
              <div>
                <h3 className="font-heading text-[length:clamp(1.55rem,2.4vw,2.3rem)] leading-[1.15] font-black">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-[40ch] text-[1.15rem] leading-[1.55] text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mobile:order-first">
          <div className={cn("grid gap-7", !motionOff && "wide:sticky wide:top-[110px]")}>
            <div
              ref={photo}
              className="photo-light relative aspect-[0.7] w-[min(100%,54svh)] overflow-hidden rounded-[26%/18%] mobile:w-[62vw]"
            >
              <Image
                src="/liz.webp"
                alt="ליז חג׳ג׳"
                width={720}
                height={960}
                sizes="(max-width: 900px) 62vw, 380px"
                className="block h-full w-full object-cover object-[50%_20%]"
              />
            </div>
            <p className="max-w-[34ch] text-[1.25rem] leading-[1.5]">
              אני ליז. אני מעצבת, כותבת את הקוד ומחברת את הסוכן. מהשיחה הראשונה ועד אחרי שהאתר באוויר, מי שעונה לכם זו
              אני.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
