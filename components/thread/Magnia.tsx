"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { MAGNIA } from "@/content";
import { quietLink } from "@/components/night/look";
import { pastOf, useScrollSteps } from "@/lib/hooks/useScrollSteps";
import { onScrollFrame } from "@/lib/scroll-fx/loop";
import { playReel, thrift } from "@/lib/thread/frames";

const COUNT = MAGNIA.steps.length;
const DIR = "/thread/magnia";
const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** 0 before `a`, 1 after `b`, and soft in between */
const ease = (v: number, a: number, b: number) => {
  const k = clamp((v - a) / (b - a));
  return k * k * (3 - 2 * k);
};

/** The site's screens, and how many steps were scrolled when each one comes up. */
const FRONT = [
  { id: "k1", at: 0.92, alt: "מעצבים את המטבח בתלת־ממד: דלתות אלון, משטח ומטבח עם אי" },
  { id: "k2", at: 1.36, alt: "אותו מטבח אחרי שהדלתות הוחלפו לירוק מרווה" },
  { id: "k3", at: 1.66, alt: "אותו מטבח עם דלתות אלון ומשטח אפור" },
  { id: "c1", at: 1.96, alt: "שיחה עם העוזר באתר: מה עושים, ומה מפריע היום" },
  { id: "c2", at: 2.42, alt: "סוף השיחה: התיק של נויה דוגמה נפתח" },
  { id: "edit", at: 4.5, alt: "עריכה על האתר עצמו: הכותרת מסומנת, והסמן בתוכה" },
] as const;
const BACK = [
  { id: "file", at: 0, alt: "מערכת הניהול: התיק של נויה דוגמה, עם מייל שמחכה לאישור המזכירה" },
  { id: "auto", at: 3.96, alt: "מערכת הניהול: רשימת האוטומציות ומה מצב כל אחת" },
] as const;
/** The customer's phone, next to the business's screen. */
const HAND = [
  { id: "k3", at: 0 },
  { id: "c1", at: 1.96 },
  { id: "c2", at: 2.42 },
  { id: "auto", at: 3.96 },
  { id: "edit", at: 4.96 },
] as const;

/** A computer screen, and on a phone the same page as it looks on a phone. */
function Shot({ id, alt, from }: { id: string; alt: string; from: number }) {
  return (
    <picture data-at={from}>
      <source srcSet={`${DIR}/${id}-m.webp`} media="(max-width: 900px)" width={780} height={1688} />
      {}
      <img src={`${DIR}/${id}.webp`} alt={alt} width={1600} height={1000} loading="lazy" data-shot={id} />
    </picture>
  );
}

/**
 * The flagship. The page walks into a kitchen, the kitchen turns out to be a site on a screen, and then the front of
 * the screen slides aside like a cabinet door: behind it is the management system, with the same client. All of it
 * follows the scrolling; the six names on the thread do the same by a press.
 */
export default function Magnia() {
  const { step, go, flat, motionOff, scene, stage } = useScrollSteps(COUNT, 0.85);
  const canvas = useRef<HTMLCanvasElement>(null);
  const now = useRef({ step, at: -1, wake: () => {} });

  useEffect(() => {
    now.current.step = step;
    now.current.wake();
  }, [step]);

  // the film arrives only when the visitor is near
  const reel = useRef<ReturnType<typeof playReel> | null>(null);
  useEffect(() => {
    const el = canvas.current;
    if (!el || motionOff) return;
    const watch = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        watch.disconnect();
        const small = matchMedia("(max-width: 900px)").matches;
        reel.current = playReel(
          el,
          small ? { dir: "magnia/m", count: 34, every: thrift() } : { dir: "magnia/d", count: 67, every: thrift() },
          () => {
            el.dataset.on = "";
            now.current.wake();
          },
        );
      },
      { rootMargin: "120% 0px" },
    );
    watch.observe(el.parentElement!);
    return () => {
      watch.disconnect();
      reel.current?.stop();
      reel.current = null;
    };
  }, [motionOff]);

  useEffect(() => {
    const st = stage.current;
    const sec = st?.closest("section");
    if (!st || !sec) return;
    const n = now.current;
    const view = st.querySelector<HTMLElement>(".mag-view")!;
    const shots = [...view.querySelectorAll<HTMLElement>("[data-at]")];
    const groups = new Map<Element, HTMLElement[]>();
    for (const s of shots) groups.set(s.parentElement!, [...(groups.get(s.parentElement!) ?? []), s]);
    let raf = 0;
    const paint = () => {
      raf = 0;
      // with nothing pinned every step rests near its end, where its last picture is up
      const goal = flat ? n.step + 0.8 : pastOf(sec, st, COUNT);
      n.at = n.at < 0 || motionOff ? goal : n.at + (goal - n.at) * 0.2;
      if (Math.abs(goal - n.at) < 0.001) n.at = goal;
      const p = n.at;
      reel.current?.seek((p + 0.55) / 1.25);
      const set = (k: string, v: number) => view.style.setProperty(k, v.toFixed(4));
      set("--in", flat ? 1 : ease(p, 0.42, 0.94));
      set("--hand", flat ? 1 : ease(p, 0.72, 1.1));
      set("--door", ease(p, 2.8, 3.24) - ease(p, 4.76, 5.14));
      set("--lit", ease(p, 2.5, 3));
      for (const [, list] of groups) {
        let top = -1;
        list.forEach((s, i) => {
          if (p >= Number(s.dataset.at)) top = i;
        });
        list.forEach((s, i) => s.toggleAttribute("data-on", i === top));
      }
      if (n.at !== goal) wake();
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    n.wake = wake;
    wake();
    const off = onScrollFrame(wake);
    return () => {
      off();
      cancelAnimationFrame(raf);
      n.wake = () => {};
    };
  }, [flat, motionOff, stage]);

  const behind = MAGNIA.steps[step].side === "panel";
  return (
    <section id="agent" data-hour="night" aria-labelledby="agent-title" className="scene" {...scene}>
      <div ref={stage} className="scene-stage mag-stage">
        <div className="mag-view" data-side={behind ? "panel" : "site"}>
          <div className="mag-win">
            <div className="mag-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>{behind ? MAGNIA.panel : MAGNIA.site}</span>
            </div>
            <div className="mag-body">
              <div className="mag-back" aria-hidden={!behind}>
                {BACK.map((s) => (
                  <Shot key={s.id} id={s.id} alt={s.alt} from={s.at} />
                ))}
              </div>
              <div className="mag-door" aria-hidden={behind}>
                <Image
                  src={`${DIR}/d/000.webp`}
                  alt="מטבח אגוז בערב, עם משטח שיש ירוק ומנורה דולקת"
                  width={1440}
                  height={810}
                  loading="eager"
                  fetchPriority="low"
                  className="mag-first"
                />
                <canvas ref={canvas} aria-hidden="true" />
                {FRONT.map((s) => (
                  <Shot key={s.id} id={s.id} alt={s.alt} from={s.at} />
                ))}
              </div>
            </div>
          </div>
          <svg className="mag-line" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M100 12C74 58 30 58 0 26" pathLength={1} />
            <path d="M100 12C74 58 30 58 0 26" pathLength={1} />
          </svg>
          <div className="mag-hand" aria-hidden="true">
            <div>
              {HAND.map((s) => (
                // eslint-disable-next-line @next/next/no-img-element -- hidden on phones, where it is never fetched
                <img
                  key={s.id}
                  data-at={s.at}
                  src={`${DIR}/${s.id}-m.webp`}
                  alt=""
                  width={780}
                  height={1688}
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mag-words">
          <div className="mag-head">
            <h2 id="agent-title" className="mag-title">
              <span className="block">{MAGNIA.title[0]}</span> <span className="block">{MAGNIA.title[1]}</span>
            </h2>
            <p className="mag-who">{MAGNIA.who}</p>
          </div>
          <ol className="mag-steps">
            {MAGNIA.steps.map((s, i) => (
              <li key={s.id} data-on={i === step ? "" : undefined} data-past={i < step ? "" : undefined}>
                <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => go(i)}>
                  {s.name}
                </button>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mag-go">
            <a className="btn btn-accent" href={MAGNIA.live} target="_blank" rel="noreferrer">
              {MAGNIA.enter}
            </a>
            <Link className={quietLink} href="/work/magnia/">
              {MAGNIA.story}
            </Link>
          </div>
          <p className="mag-note">{MAGNIA.note}</p>
        </div>
      </div>
    </section>
  );
}
