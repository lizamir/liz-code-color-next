"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MAGNIA } from "@/content";
import { CheckIcon, MailIcon } from "@/components/thread/magniaIcons";
import { useScrollSteps } from "@/lib/hooks/useScrollSteps";

const SHOW = MAGNIA.steps.findIndex((s) => s.id === "show");

/**
 * The flagship. One request travels down one thread: every step ties another knot, and the kitchen of the customer
 * shows what happened. In the third step the thread hangs over the picture itself, and pulling it sideways turns the
 * old kitchen into the new one, and then everything in it opens, one part after the other.
 */
export default function Magnia() {
  const { step, go, motionOff, scene, stage } = useScrollSteps(MAGNIA.steps.length, 0.7);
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
  const open = asked ?? step >= SHOW;

  const put = (v: number) => {
    photo.current?.style.setProperty("--cut", `${v}%`);
    if (range.current) range.current.value = String(v);
  };
  useEffect(() => {
    const el = range.current;
    if (!el) return;
    if (step !== SHOW) held.current = false;
    const from = Number(el.value);
    const to = step < SHOW ? 0 : 100;
    if (held.current) return;
    if (motionOff) return put(to);
    let raf = 0;
    const t0 = performance.now();
    const run = (t: number) => {
      if (held.current) return;
      const k = Math.min(1, Math.max(0, (t - t0) / 1700));
      put(from + (to - from) * (k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2));
      if (k < 1) raf = requestAnimationFrame(run);
    };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [step, motionOff]);

  return (
    <section id="agent" data-hour="night" aria-labelledby="agent-title" className="scene" {...scene}>
      <div ref={stage} className="scene-stage flag-stage">
        <div className="flag-head">
          <h2 id="agent-title" className="flag-title">
            <span className="block">{MAGNIA.title[0]}</span> <span className="block">{MAGNIA.title[1]}</span>
          </h2>
          <p className="flag-who">{MAGNIA.who}</p>
        </div>

        <ol className="flag-steps" style={{ ["--at" as string]: step }}>
          {MAGNIA.steps.map((s, i) => (
            <li key={s.id} data-on={i === step ? "" : undefined} data-past={i < step ? "" : undefined}>
              <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => go(i)}>
                {s.name}
              </button>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <figure className="flag-show">
          <div ref={photo} className="flag-photo" data-step={MAGNIA.steps[step].id}>
            <Image
              src="/thread/kitchen-old.webp"
              alt="מטבח ישן עם ארונות פורמייקה, מקרר קטן והרבה מקום מבוזבז"
              width={1400}
              height={1050}
              sizes="760px"
            />
            <div className="flag-after" data-open={open ? "" : undefined} data-self={asked === null ? "" : undefined}>
              <Image
                src="/thread/kitchen-new.webp"
                alt="אותו חדר עם מטבח חדש עד התקרה, בגרפיט ובאגוז, שכל פינה בו נפתחת לאחסון"
                width={1400}
                height={1050}
                sizes="760px"
              />
              {MAGNIA.parts.map((p) => (
                <span key={p.id} data-part={p.id} aria-hidden="true" />
              ))}
              <span data-part="all" aria-hidden="true" />
              {MAGNIA.parts.map((p) => (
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
              aria-label={MAGNIA.slide}
              disabled={step !== SHOW}
              className="flag-range"
              onInput={(e) => {
                held.current = true;
                photo.current?.style.setProperty("--cut", `${e.currentTarget.value}%`);
              }}
            />
            {step === SHOW && (
              <button type="button" className="flag-open" onClick={() => setAsked(!open)}>
                {open ? MAGNIA.close : MAGNIA.open}
              </button>
            )}
            <Image src="/thread/magnia.svg" alt="Magnia" width={655} height={216} unoptimized className="flag-logo" />

            <div className="flag-card flag-chat" aria-hidden={step !== 0}>
              <b className="tabular-nums">{MAGNIA.chat.time}</b>
              {MAGNIA.chat.lines.map((l) => (
                <p key={l.text} data-me={l.me ? "" : undefined}>
                  {l.text}
                </p>
              ))}
            </div>
            <dl className="flag-card flag-asked" aria-hidden={step !== 1}>
              {MAGNIA.answers.map(([q, a]) => (
                <div key={q}>
                  <dt>{q}</dt>
                  <dd>{a}</dd>
                </div>
              ))}
            </dl>
            <div className="flag-card flag-mail" aria-hidden={step !== 3}>
              <span>
                <MailIcon /> {MAGNIA.mail.to}
              </span>
              <b>{MAGNIA.mail.title}</b>
              <p>{MAGNIA.mail.text}</p>
              <em>{MAGNIA.mail.ok}</em>
            </div>
            <div className="flag-card flag-file" aria-hidden={step !== 4}>
              <b>{MAGNIA.file.title}</b>
              <ul>
                {MAGNIA.file.rows.map((r) => (
                  <li key={r}>
                    <CheckIcon /> {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <figcaption>{MAGNIA.note}</figcaption>
        </figure>

        <div className="flag-end">
          <p>{MAGNIA.more}</p>
          <a className="btn btn-accent" href="#contact">
            {MAGNIA.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
