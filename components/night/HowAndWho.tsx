"use client";

import Image from "next/image";
import Link from "next/link";
import { ABOUT, PROCESS } from "@/content";
import { quietLink } from "@/components/night/look";
import Loom from "@/components/thread/Loom";
import { useScrollSteps } from "@/lib/hooks/useScrollSteps";

/** Who you work with, and then how it goes: one thread becomes a cloth, and the cloth a working site, while the page scrolls. */
export default function HowAndWho() {
  const { step, go, flat, motionOff, scene, stage } = useScrollSteps(PROCESS.length, 1.1);
  return (
    <div id="process" data-hour="night">
      <section
        aria-labelledby="process-title"
        className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-x-[4vw] gap-y-6 px-[clamp(18px,4vw,64px)] pt-[clamp(70px,8vw,130px)] pb-[clamp(30px,4vw,60px)] mobile:grid-cols-1"
      >
        <div>
          <h2
            id="process-title"
            className="font-heading text-[length:clamp(1.7rem,3.2vw,3.4rem)] leading-[1.18] font-black [text-wrap:balance]"
          >
            <span className="block">מדברים איתי,</span> <span className="block">לא עם מחלקה.</span>
          </h2>
          <p className="mt-5 max-w-[42ch] text-[length:clamp(1.15rem,1.5vw,1.4rem)] leading-[1.5] text-muted">
            {ABOUT.text}
          </p>
          <ul className="m-0 mt-[clamp(26px,3vw,44px)] grid list-none grid-cols-2 gap-x-[2.6vw] gap-y-6 p-0 mobile:gap-x-5">
            {ABOUT.facts.map((f) => (
              <li key={f.title} className="border-t border-line pt-4">
                <b className="block text-[1.2rem] leading-[1.25]">{f.title}</b>
                <span className="mt-1.5 block text-[1.05rem] leading-[1.45] text-muted">{f.text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link className={quietLink} href="/dev/">
              למגייסים: הניסיון והקוד שלי
            </Link>
          </p>
        </div>
        {/* the photograph as it was taken, wall included, in a loop of drawn thread */}
        <div className="who mobile:-order-1">
          <Image src="/thread/liz-loop.webp" alt="ליז חג׳ג׳" width={1300} height={1240} sizes="620px" />
          <Image src="/thread/liz-line.webp" alt="" width={1300} height={1240} sizes="620px" className="who-line" />
        </div>
      </section>

      <section aria-labelledby="build-title" className="scene" data-step={step} {...scene}>
        <div ref={stage} className="scene-stage build-stage">
          <Loom step={step} flat={flat} motionOff={motionOff} scene={scene.ref} stage={stage} />
          <p className="loom-note">על המסכים: האתר של גנלי</p>
          <h2 id="build-title" className="build-title">
            איך זה עובד
          </h2>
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
