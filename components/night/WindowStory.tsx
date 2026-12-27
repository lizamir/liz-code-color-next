"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { BETWEEN, HERO, MORNING, NIGHTS, SITE, STORY_DAYS, STORY_HOURS, STORY_NAMES } from "@/content";
import { RoomArt, Roof } from "@/components/night/StoryArt";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { unit } from "@/lib/hooks/useScrollSteps";
import { useKeepPlace } from "@/lib/hooks/useKeepPlace";
import { onScrollFrame } from "@/lib/scroll-fx/loop";
import { useA11y, useMotionOff } from "@/lib/stores/a11y";

/** 0 the opening · then for each night: a question, its answer, back to the building · 10 the morning. */
const LAST = 10;
/** How much scrolling one step takes, as a part of the screen. */
const UNIT = 0.44;
/** The night whose window is lit, open or just closed at this step. */
const nightAt = (step: number) => Math.min(2, Math.max(0, Math.floor((step - 1) / 3)));
const isOpen = (step: number) => step > 0 && step < LAST && step % 3 !== 0;

/** Whether the scene is too small for its text, counted in letters (rem) so a larger text size counts too. */
let tightKey = "";
let tight = false;
const isTight = () => {
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const wide = innerWidth > innerHeight;
  // held upright, the height moves with the phone's address bar; only a new width is a new layout
  const key = `${innerWidth}|${rem}|${wide ? innerHeight : ""}`;
  if (key !== tightKey) {
    tightKey = key;
    const w = innerWidth / rem;
    const h = innerHeight / rem;
    tight = wide ? h < 36 || w < 56 : w < 22.4 || h < 39;
  }
  return tight;
};
const onResize = (changed: () => void) => {
  addEventListener("resize", changed);
  return () => removeEventListener("resize", changed);
};

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * The opening and the brand's idea in one scene: a dark building whose windows are the hours of a calendar.
 * The visitor opens a lit window, helps the client inside, and the window becomes a booking. In the morning the
 * sign turns, every blind goes up, and the same building is the full calendar.
 *
 * Scrolling and clicking move the same `step`, so a visitor who only scrolls sees the whole story too. With motion
 * off nothing is pinned and the buttons alone move it.
 */
export default function WindowStory() {
  const motionOff = useMotionOff();
  const { size } = useA11y();
  const small = useSyncExternalStore(onResize, isTight, () => false);
  const cramped = small || size === 3;
  // a pinned screen cannot be scrolled, so when the scene may not fit in it nothing is pinned
  const flat = motionOff || cramped;
  useKeepPlace(flat);
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const house = useRef<HTMLDivElement>(null);
  const room = useRef<HTMLDivElement>(null);
  const lock = useRef(0);
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState([1, 0, 0]);

  const open = isOpen(step);
  const n = nightAt(step);
  const night = NIGHTS[n];
  const choice = night.choices[picks[n]];
  const answered = step % 3 !== 1;
  const morning = step === LAST;
  /** the window lit now, or none in the morning */
  const lit = step >= 9 ? null : NIGHTS[Math.floor(step / 3)];

  useEffect(() => {
    const el = root.current;
    if (!el || flat) return;
    return onScrollFrame(() => {
      if (performance.now() < lock.current) return;
      const past = -el.getBoundingClientRect().top / unit(el, stage.current, LAST + 1);
      setStep(Math.min(LAST, Math.max(0, Math.round(past))));
    });
  }, [flat]);

  const go = useCallback(
    (to: number) => {
      setStep(to);
      const el = root.current;
      if (!el) return;
      if (!flat) {
        // the story answers at once, and the page catches up with it
        lock.current = performance.now() + 1200;
        const y = el.getBoundingClientRect().top + scrollY + to * unit(el, stage.current, LAST + 1);
        if (window.__lenis) window.__lenis.scrollTo(y, { duration: 0.8, force: true });
        else scrollTo({ top: y });
      }
      setTimeout(
        () => {
          if (flat) stage.current?.scrollIntoView({ block: "start" });
          const next = el.querySelector<HTMLElement>("[data-next]");
          next?.focus({ preventScroll: true });
          // a scene that is not pinned may be longer than the screen
          if (flat) next?.scrollIntoView({ block: "nearest" });
        },
        flat ? 60 : 950,
      );
    },
    [flat],
  );
  const pick = (i: number) => {
    setPicks((p) => p.map((v, k) => (k === n ? i : v)));
    go(step + 1);
  };

  // The room grows out of its window, and shrinks back into the hour that was booked.
  useBrowserLayoutEffect(() => {
    const r = room.current;
    const h = house.current;
    if (!r || !h) return;
    const place = (row: number, col: number) => {
      const cell = h.querySelector<HTMLElement>(`[data-cell="${row}-${col}"]`);
      if (!cell) return;
      let x = 0;
      let y = 0;
      for (let e: HTMLElement | null = cell; e && e !== stage.current; e = e.offsetParent as HTMLElement | null) {
        x += e.offsetLeft;
        y += e.offsetTop;
      }
      const w = cell.offsetWidth;
      const t = cell.offsetHeight;
      r.style.setProperty("--dx", `${x + w / 2 - (r.offsetLeft + r.offsetWidth / 2)}px`);
      r.style.setProperty("--dy", `${y + t / 2 - (r.offsetTop + r.offsetHeight / 2)}px`);
      r.style.setProperty("--sx", String(w / r.offsetWidth));
      r.style.setProperty("--sy", String(t / r.offsetHeight));
      h.style.transformOrigin = `${x + w / 2 - h.offsetLeft}px ${y + t / 2 - h.offsetTop}px`;
    };
    if (open && !r.hasAttribute("data-open")) {
      r.style.transition = "none";
      place(night.row, night.col);
      void r.offsetWidth;
      r.style.transition = "";
      r.setAttribute("data-open", "");
    } else if (!open) {
      place(choice.row, night.col);
      r.removeAttribute("data-open");
    }
  }, [open, night, choice]);

  /** The bookings the visitor made so far, by window. */
  const booked = new Map(
    NIGHTS.map((item, i) => [i, item] as const)
      .filter(([i]) => step >= i * 3 + 3)
      .map(([i, item]) => [`${item.choices[picks[i]].row}-${item.col}`, { ...item, pick: item.choices[picks[i]] }]),
  );
  const say = step > 0 && step < LAST && !open ? BETWEEN[step / 3 - 1] : null;
  const skip = (
    <button type="button" onClick={() => go(LAST)} className="story-skip">
      לדלג לבוקר
    </button>
  );

  return (
    <section
      ref={root}
      id="top"
      aria-label="לילה אחד בעסק, בשלושה חלונות"
      className="story"
      data-flat={flat ? "" : undefined}
      data-tight={cramped ? "" : undefined}
      style={{ ["--units" as string]: LAST + 1, ["--unit" as string]: UNIT }}
    >
      <div
        ref={stage}
        className="story-stage"
        data-hour={morning ? "day" : "night"}
        data-open={open ? "" : undefined}
        data-step={step}
        // the second press of a double click would skip the agent's answer
        onClickCapture={(e) => e.detail > 1 && e.stopPropagation()}
      >
        {/* what just changed, for screen readers: the words themselves appear and disappear */}
        <p className="sr-only" role="status">
          {say
            ? `${say.title} ${say.text}`
            : open && answered
              ? choice.reply.map((l) => `${l.from === "agent" ? "הסוכן" : night.who}: ${l.text}`).join(" ")
              : step === LAST
                ? `${MORNING.title.join(" ")} ${MORNING.text}`
                : ""}
        </p>
        <div className="story-words">
          <div className="story-say" data-now={step === 0 ? "" : undefined}>
            <h1 className="story-title">
              {HERO.lines.map(([a, b]) => (
                <span key={b} className="block">
                  <span className="block">{a} </span>
                  <span className="block">{b} </span>
                </span>
              ))}
            </h1>
            <p className="story-text">{HERO.lead}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a className="btn btn-wa rounded-[12px]" href={SITE.whatsapp} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={22} /> {HERO.cta}
              </a>
              {skip}
            </div>
          </div>
          <div className="story-say" data-now={say ? "" : undefined}>
            {say && (
              <>
                <p className="story-title">{say.title}</p>
                <p className="story-text">{say.text}</p>
                {step < 9 && skip}
              </>
            )}
          </div>
          <div className="story-say" data-now={morning ? "" : undefined}>
            <h2 className="story-title">
              {MORNING.title.map((t) => (
                <span key={t} className="block">
                  {t}{" "}
                </span>
              ))}
            </h2>
            <p className="story-text">{MORNING.text}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a className="btn btn-wa rounded-[12px]" href={SITE.whatsapp} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={22} /> {HERO.cta}
              </a>
              <button type="button" onClick={() => go(0)} className="story-skip" data-next={morning ? "" : undefined}>
                שוב מההתחלה
              </button>
            </div>
          </div>
        </div>

        <i className="story-moon" aria-hidden="true" style={{ ["--t" as string]: step / LAST }} />
        <div ref={house} className="story-house" inert={open}>
          <Roof />
          <div className="story-days" aria-hidden="true">
            {STORY_DAYS.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="story-wall">
            {STORY_HOURS.map((hour, row) =>
              STORY_DAYS.map((day, col) => {
                const key = `${row}-${col}`;
                const mine = booked.get(key);
                const now = !mine && lit?.row === row && lit.col === col;
                const name = mine ? (mine.pick.note ?? mine.who) : STORY_NAMES[row][col];
                return now ? (
                  <button
                    key={key}
                    type="button"
                    data-cell={key}
                    data-next={open ? undefined : ""}
                    onClick={() => go(step + 1)}
                    className="story-window"
                    data-lit=""
                    aria-label={`לפתוח את החלון שנדלק ב־${lit.time}`}
                  >
                    <b>לפתוח</b>
                  </button>
                ) : (
                  <span
                    key={key}
                    data-cell={key}
                    className="story-window"
                    data-mine={mine ? "" : undefined}
                    data-note={mine?.pick.note ? "" : undefined}
                    style={{ ["--d" as string]: `${(row + (4 - col)) * 70}ms` }}
                  >
                    {(mine || morning) && (
                      <>
                        <span className="sr-only">יום {day}, </span>
                        <small dir="ltr">{hour}</small>
                        <b>{name || "פנוי"}</b>
                      </>
                    )}
                  </span>
                );
              }),
            )}
          </div>
          <i className="story-awning" aria-hidden="true" />
          <div className="story-shop">
            <b dir="ltr" className="story-clock" aria-hidden="true">
              {morning ? "08:00" : step === 9 ? "07:59" : (lit?.time ?? "")}
            </b>
            <button
              type="button"
              className="story-sign"
              disabled={step !== 9}
              data-next={step === 9 ? "" : undefined}
              onClick={() => go(LAST)}
              aria-label={step === 9 ? "סגור. להפוך את השלט לפתוח" : morning ? "פתוח" : "סגור"}
            >
              <span key={String(morning)} className="story-board">
                {morning ? "פתוח" : "סגור"}
              </span>
            </button>
            <span className="story-door" aria-hidden="true" />
          </div>
        </div>

        <div
          ref={room}
          className="story-room"
          role="group"
          aria-label={`${night.who}, ${night.time}`}
          aria-describedby="story-chat story-prompt"
        >
          <div className="story-inside">
            <div className="story-head">
              <b dir="ltr" className="story-time">
                {night.time}
              </b>
              <span className="story-count">
                חלון {n + 1} מתוך {NIGHTS.length}, הדגמה
              </span>
              <RoomArt n={n} />
            </div>
            <div id="story-chat" className="story-chat">
              {[...night.ask, ...(answered ? choice.reply : [])].map((l, i) => (
                <p key={`${n}-${picks[n]}-${i}`} data-from={l.from} style={{ ["--i" as string]: i % 2 }}>
                  <span className="sr-only">{l.from === "agent" ? "הסוכן: " : `${night.who}: `}</span>
                  {l.text}
                </p>
              ))}
            </div>
            <div className="story-do">
              {answered ? (
                <button
                  type="button"
                  className="story-btn"
                  data-next={open ? "" : undefined}
                  onClick={() => go(step + 1)}
                >
                  לסגור את החלון
                </button>
              ) : (
                <>
                  <span id="story-prompt" className="story-prompt">
                    {night.prompt}
                  </span>
                  {night.choices.map((c, i) => (
                    <button
                      key={c.label}
                      type="button"
                      className="story-btn"
                      data-next={open && i === 0 ? "" : undefined}
                      onClick={() => pick(i)}
                    >
                      {c.label}
                    </button>
                  ))}
                </>
              )}
              {skip}
            </div>
          </div>
          <i className="story-leaf" aria-hidden="true" />
          <i className="story-leaf" aria-hidden="true" />
        </div>
        {/* The whole story in the page itself, for whoever reads it without pressing (search engines, saved copies). */}
        <div hidden>
          {NIGHTS.map((item, i) => (
            <div key={item.time}>
              <p>
                {item.time}, {item.who}
              </p>
              {[...item.ask, ...item.choices.flatMap((c) => c.reply)].map((l, k) => (
                <p key={k}>{l.text}</p>
              ))}
              <p>
                {BETWEEN[i].title} {BETWEEN[i].text}
              </p>
            </div>
          ))}
        </div>
        <p className="story-street">הדגמה, השמות מומצאים</p>
      </div>
    </section>
  );
}
