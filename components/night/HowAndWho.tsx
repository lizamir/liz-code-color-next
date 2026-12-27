"use client";

import Image from "next/image";
import { PROCESS } from "@/content";
import Shop, { type ShopStage } from "@/components/night/Shop";
import { giant } from "@/components/night/look";
import { useScrollSteps } from "@/lib/hooks/useScrollSteps";

/** Who you work with, and then how it goes: a shop that is built while the page scrolls, one stage at a time. */
export default function HowAndWho() {
  const { step, go, scene, stage } = useScrollSteps(PROCESS.length);
  return (
    <div id="process" data-hour="night">
      <section
        aria-labelledby="process-title"
        className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] items-center gap-x-[6vw] gap-y-8 px-[clamp(18px,4vw,64px)] pt-[clamp(80px,11vw,168px)] pb-[clamp(30px,4vw,60px)] mobile:grid-cols-1"
      >
        <div>
          <h2 id="process-title" className={giant}>
            <span className="block">מדברים איתי,</span> <span className="block">לא עם מחלקה.</span>
          </h2>
          <p className="mt-6 max-w-[38ch] text-[length:clamp(1.15rem,1.6vw,1.5rem)] leading-[1.5] text-muted">
            אני ליז. אני מעצבת, כותבת את הקוד ומחברת את הסוכן. מהשיחה הראשונה ועד אחרי שהאתר באוויר, מי שעונה לכם זו
            אני.
          </p>
        </div>
        <div className="framed-window aspect-[0.86] w-[min(100%,46svh)] justify-self-end mobile:w-[56vw] mobile:justify-self-start">
          <Image
            src="/liz.webp"
            alt="ליז חג׳ג׳"
            width={720}
            height={960}
            sizes="(max-width: 900px) 56vw, 380px"
            className="block h-full w-full object-cover object-[50%_20%]"
          />
        </div>
      </section>

      <section aria-labelledby="build-title" className="scene" {...scene}>
        <div ref={stage} className="scene-stage build-stage">
          <h2 id="build-title" className="build-title">
            איך זה עובד
          </h2>
          <Shop stage={step as ShopStage} sign="העסק שלכם" />
          <ol className="build-steps">
            {PROCESS.map((s, i) => (
              <li key={s.no} data-on={i === step ? "" : undefined} data-done={i < step ? "" : undefined}>
                <h3 className="m-0">
                  <button type="button" aria-pressed={i === step} onClick={() => go(i)}>
                    <b>{i + 1}</b> <span>{s.title}</span>
                  </button>
                </h3>
                <p className="build-text">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
