"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { MAGNIA_REQUEST } from "@/content";
import { CheckIcon, MailIcon } from "@/components/thread/magniaIcons";
import { useScrollSteps } from "@/lib/hooks/useScrollSteps";
import { useSlide } from "@/lib/hooks/useSlide";
import { onScrollFrame } from "@/lib/scroll-fx/loop";

const SHOW = MAGNIA_REQUEST.steps.findIndex((s) => s.id === "show");

/**
 * One request of the flagship, on its own page. It travels down one thread: every step ties another knot, and the kitchen of the customer
 * shows what happened. In the third step the thread hangs over the picture itself: scrolling (or a finger anywhere on
 * the picture) carries it across, the old kitchen becomes the new one, and then everything in it opens.
 */
export default function MagniaRequest() {
  const { step, go, flat, motionOff, scene, stage, within } = useScrollSteps(MAGNIA_REQUEST.steps.length, 0.7);
  const range = useRef<HTMLInputElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  /** the visitor has the thread in hand: from now on it stays where it was left */
  const held = useRef(false);
  /** what the visitor asked of the drawers; until then they open by themselves */
  const [asked, setAsked] = useState<boolean | null>(null);
  const [was, setWas] = useState(step);
  if (was !== step) {
    setWas(step);
    if (step < SHOW) setAsked(null);
  }
  /** the thread has crossed the whole room */
  const [across, setAcross] = useState(false);
  const open = asked ?? across;

  const cut = useRef(0);
  const put = useCallback((v: number) => {
    cut.current = v;
    photo.current?.style.setProperty("--cut", `${v.toFixed(2)}%`);
    if (range.current) range.current.value = String(v);
    setAcross((was) => (v > 97 ? true : v < 50 ? false : was));
  }, []);

  useEffect(() => {
    if (step !== SHOW) held.current = false;
    if (motionOff) {
      if (!held.current) put(step < SHOW ? 0 : 100);
      return;
    }
    let raf = 0;
    let last = 0;
    let goal = step < SHOW ? 0 : 100;
    const run = (t: number) => {
      raf = 0;
      if (held.current) return;
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016;
      last = t;
      const left = goal - cut.current;
      if (Math.abs(left) < 0.3) {
        last = 0;
        return put(goal);
      }
      // it follows the scrolling, but never crosses faster than the eye
      put(cut.current + Math.max(-75 * dt, Math.min(75 * dt, left * Math.min(1, dt * 9))));
      raf = requestAnimationFrame(run);
    };
    const to = (v: number) => {
      goal = v;
      raf ||= requestAnimationFrame(run);
    };
    if (step !== SHOW || flat) {
      to(goal);
      return () => cancelAnimationFrame(raf);
    }
    let idle: ReturnType<typeof setTimeout>;
    const read = () => {
      const k = Math.min(1, Math.max(0, (within(SHOW) - 0.06) / 0.42));
      to(k * 100);
      clearTimeout(idle);
      // the page stopped half way: the thread finishes by itself
      if (k > 0 && k < 1) idle = setTimeout(() => to(k < 0.3 ? 0 : 100), 500);
    };
    read();
    const off = onScrollFrame(read);
    return () => {
      off();
      clearTimeout(idle);
      cancelAnimationFrame(raf);
    };
  }, [step, flat, motionOff, put, within]);

  const slide = useSlide({
    off: step !== SHOW,
    move: (x) => {
      const r = photo.current!.getBoundingClientRect();
      held.current = true;
      put(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)));
    },
  });

  return (
    <section id="request" data-hour="night" aria-labelledby="agent-title" className="scene" {...scene}>
      <div ref={stage} className="scene-stage flag-stage">
        <div className="flag-head">
          <h2 id="agent-title" className="flag-title">
            <span className="block">{MAGNIA_REQUEST.title[0]}</span>{" "}
            <span className="block">{MAGNIA_REQUEST.title[1]}</span>
          </h2>
          <Image src="/thread/magnia.svg" alt="Magnia" width={655} height={216} unoptimized className="flag-logo" />
          <p className="flag-who">{MAGNIA_REQUEST.who}</p>
        </div>

        <ol className="flag-steps" style={{ ["--at" as string]: step }}>
          {MAGNIA_REQUEST.steps.map((s, i) => (
            <li key={s.id} data-on={i === step ? "" : undefined} data-past={i < step ? "" : undefined}>
              <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => go(i)}>
                {s.name}
              </button>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <figure className="flag-show">
          {/* the photo and what the agent did, one under the other: nothing written ever lies on the kitchen */}
          <div className="flag-frame">
            <div ref={photo} className="flag-photo" data-step={MAGNIA_REQUEST.steps[step].id} {...slide}>
              <Image
                src="/thread/kitchen-old.webp"
                alt="מטבח ישן עם ארונות פורמייקה, מקרר קטן והרבה מקום מבוזבז"
                width={1400}
                height={1050}
                sizes="760px"
              />
              <div className="flag-after" data-open={open ? "" : undefined}>
                <Image
                  src="/thread/kitchen-new.webp"
                  alt="אותו חדר עם מטבח חדש עד התקרה, בגרפיט ובאגוז, שכל פינה בו נפתחת לאחסון"
                  width={1400}
                  height={1050}
                  sizes="760px"
                />
                {MAGNIA_REQUEST.parts.map((p) => (
                  <span key={p.id} data-part={p.id} aria-hidden="true" />
                ))}
                <span data-part="all" aria-hidden="true" />
                {MAGNIA_REQUEST.parts.map((p) => (
                  <b key={p.id} data-name={p.id} aria-hidden="true">
                    {p.name}
                  </b>
                ))}
              </div>
              <span className="flag-thread" aria-hidden="true">
                <i />
              </span>
              <input
                ref={range}
                type="range"
                min={0}
                max={100}
                defaultValue={0}
                dir="ltr"
                aria-label={MAGNIA_REQUEST.slide}
                disabled={step !== SHOW}
                className="flag-range"
                onInput={(e) => {
                  held.current = true;
                  put(Number(e.currentTarget.value));
                }}
              />
              {step === SHOW && (
                <button type="button" className="flag-open" onClick={() => setAsked(!open)}>
                  {open ? MAGNIA_REQUEST.close : MAGNIA_REQUEST.open}
                </button>
              )}
            </div>
            <div className="flag-card flag-chat" aria-hidden={step !== 0}>
              <b className="tabular-nums">{MAGNIA_REQUEST.chat.time}</b>
              {MAGNIA_REQUEST.chat.lines.map((l) => (
                <p key={l.text} data-me={l.me ? "" : undefined}>
                  {l.text}
                </p>
              ))}
            </div>
            <dl className="flag-card flag-asked" aria-hidden={step !== 1}>
              {MAGNIA_REQUEST.answers.map(([q, a]) => (
                <div key={q}>
                  <dt>{q}</dt>
                  <dd>{a}</dd>
                </div>
              ))}
            </dl>
            <div className="flag-card flag-mail" aria-hidden={step !== 3}>
              <span>
                <MailIcon /> {MAGNIA_REQUEST.mail.to}
              </span>
              <b>{MAGNIA_REQUEST.mail.title}</b>
              <p>{MAGNIA_REQUEST.mail.text}</p>
              <em>{MAGNIA_REQUEST.mail.ok}</em>
            </div>
            <div className="flag-card flag-file" aria-hidden={step !== 4}>
              <b>{MAGNIA_REQUEST.file.title}</b>
              <ul>
                {MAGNIA_REQUEST.file.rows.map((r) => (
                  <li key={r}>
                    <CheckIcon /> {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <figcaption>{MAGNIA_REQUEST.note}</figcaption>
        </figure>

        <div className="flag-end">
          <p>{MAGNIA_REQUEST.more}</p>
          <a className="btn btn-accent" href="#contact">
            {MAGNIA_REQUEST.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
