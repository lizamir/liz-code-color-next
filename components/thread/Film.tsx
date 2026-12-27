"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FILM, HERO } from "@/content";
import { useKeepPlace } from "@/lib/hooks/useKeepPlace";
import { onScrollFrame } from "@/lib/scroll-fx/loop";
import { useMotionOff } from "@/lib/stores/a11y";
import { FIBRES } from "@/lib/thread/fibres";
import { pinTo, playReel, thrift } from "@/lib/thread/frames";
import { chip as chipClass } from "@/components/ui/controls";
import { cn } from "@/lib/ui/cn";

type Corners = [number, number][];
type Panel = "lead" | "chat" | "diary" | "remind" | "system";
/** Where the glass screens hang in the last picture, as parts of its size. */
const CUTS: Record<
  "wide" | "tall",
  {
    reel: { dir: string; count: number };
    w: number;
    h: number;
    /** how wide the screens stand, and their middle */ span: number;
    mid: number;
    /** on a phone: from above the highest screen to under the lowest one; all of it stays above the words */
    rise?: [number, number];
    /** the same for the first picture: from the book to the foot of the bell */
    first?: [number, number];
    pins: Partial<Record<Panel, Corners>>;
  }
> = {
  wide: {
    reel: { dir: "d", count: 144 },
    w: 1600,
    h: 900,
    span: 0.87,
    mid: 0.503,
    pins: {
      chat: [
        [0.1152, 0.2726],
        [0.1885, 0.283],
        [0.1885, 0.5503],
        [0.1152, 0.5521],
      ],
      system: [
        [0.2207, 0.2396],
        [0.4854, 0.2778],
        [0.4854, 0.5747],
        [0.2207, 0.5903],
      ],
      lead: [
        [0.5117, 0.3715],
        [0.624, 0.3733],
        [0.624, 0.5069],
        [0.5117, 0.5069],
      ],
      diary: [
        [0.6426, 0.342],
        [0.7559, 0.3403],
        [0.7559, 0.4757],
        [0.6426, 0.4757],
      ],
      remind: [
        [0.7744, 0.309],
        [0.8906, 0.3021],
        [0.8906, 0.441],
        [0.7744, 0.4427],
      ],
    },
  },
  tall: {
    reel: { dir: "m", count: 124 },
    w: 810,
    h: 1440,
    span: 0.9,
    mid: 0.505,
    rise: [0.165, 0.665],
    first: [0.21, 0.745],
    pins: {
      lead: [
        [0.1022, 0.2938],
        [0.3044, 0.2938],
        [0.3044, 0.3713],
        [0.1022, 0.3713],
      ],
      chat: [
        [0.3711, 0.35],
        [0.6311, 0.35],
        [0.6311, 0.65],
        [0.3711, 0.65],
      ],
      diary: [
        [0.7133, 0.3975],
        [0.9156, 0.3975],
        [0.9156, 0.475],
        [0.7133, 0.475],
      ],
      system: [
        [0.5178, 0.1812],
        [0.8667, 0.1812],
        [0.8667, 0.3175],
        [0.5178, 0.3175],
      ],
    },
  },
};

/** When the light of a request reaches each screen, in seconds, and how long a whole round takes. */
const AT: Record<Panel, number> = { lead: 1.1, chat: 2, diary: 4.4, remind: 5.4, system: 6.3 };
const ROUND = 9800;

/** Scroll to film: [part of the scroll, moment of the film]. It lingers where something is said. */
const PACE = [
  [0, 0],
  [0.31, 0.29],
  [0.42, 0.38],
  [0.6, 0.58],
  [0.83, 1],
  [1, 1],
];
const film = (p: number) => {
  const i = Math.max(
    1,
    PACE.findIndex(([at]) => at >= p),
  );
  const [a, x] = PACE[i - 1];
  const [b, y] = PACE[i];
  return x + ((y - x) * (p - a)) / (b - a || 1);
};
/** 1 between `a` and `b`, with soft ends. */
const span = (p: number, a: number, b: number, soft = 0.04) =>
  Math.min(1, Math.max(0, Math.min((p - a) / soft, (b - p) / soft)));

const say = "col-start-1 row-start-1 self-end";
const big =
  "font-heading text-[length:clamp(1.65rem,min(3vw,5.6svh),3.2rem)] leading-[1.18] font-normal [text-wrap:balance]";
const small = "mt-3 text-[length:clamp(1.1rem,1.5vw,1.45rem)] leading-[1.45]";

/**
 * The opening: one camera flight along one thread, from the bell of an old shop to the screens of today. Scrolling
 * flies it, and so does a press on the thread. Without motion it is the first picture and then the last one.
 */
export default function Film() {
  const still = useMotionOff();
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [tall, setTall] = useState(false);
  const [on, setOn] = useState(false);
  /** the request in the room, the one before it, how many were sent, and whether the visitor sent it */
  const [asked, setAsked] = useState({ i: 0, was: 0, n: 0, mine: false });
  const send = (i: number, mine: boolean) => setAsked((a) => ({ i, was: a.i, n: a.n + 1, mine }));
  /** the last picture is on the screen, and nobody stopped it: requests keep coming by themselves */
  const [here, setHere] = useState(false);
  const [paused, setPaused] = useState(false);
  const live = here && !paused && !still;
  useKeepPlace(still);

  useEffect(() => {
    const q = matchMedia("(max-aspect-ratio: 9/10)");
    const set = () => setTall(q.matches);
    set();
    q.addEventListener("change", set);
    return () => q.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    if (!live) return;
    const t = setTimeout(
      () => setAsked((a) => ({ i: a.n ? (a.i + 1) % FILM.talks.length : 0, was: a.i, n: a.n + 1, mine: false })),
      asked.n ? ROUND : 1600,
    );
    return () => clearTimeout(t);
  }, [live, asked.n]);

  useEffect(() => {
    const el = root.current;
    const st = stage.current;
    if (!el || !st || !canvas.current || still) return;
    const reel = playReel(canvas.current, { ...(tall ? CUTS.tall : CUTS.wide).reel, every: thrift() }, () =>
      setOn(true),
    );
    let now = -1;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const goal = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (el.offsetHeight - innerHeight)));
      now = now < 0 ? goal : now + (goal - now) * 0.2;
      if (Math.abs(goal - now) < 0.0004) now = goal;
      reel.seek(film(now));
      const v = {
        "--hero": 1 - Math.min(1, now / 0.09),
        "--then": span(now, 0.16, 0.39),
        "--change": span(now, 0.46, 0.67),
        "--now": span(now, 0.8, 2),
        "--cool": Math.min(1, Math.max(0, (now - 0.46) / 0.18)),
        "--on": span(now, 0.8, 2, 0.15),
      };
      for (const [k, x] of Object.entries(v)) st.style.setProperty(k, x.toFixed(3));
      st.toggleAttribute("data-now", now > 0.82);
      setHere(now > 0.9 && el.getBoundingClientRect().bottom > innerHeight * 0.35);
      if (now !== goal) raf = requestAnimationFrame(paint);
    };
    const off = onScrollFrame(() => {
      if (!raf) raf = requestAnimationFrame(paint);
    });
    return () => {
      off();
      cancelAnimationFrame(raf);
      reel.stop();
      setOn(false);
    };
  }, [still, tall]);

  /** A press on the thread flies the whole way. */
  const fly = () => {
    const el = root.current;
    if (!el) return;
    const end = el.offsetTop + el.offsetHeight - innerHeight;
    if (still) document.getElementById("film-end")?.scrollIntoView();
    else if (window.__lenis) window.__lenis.scrollTo(end, { duration: 9, easing: (t) => t * t * (3 - 2 * t) });
    else scrollTo({ top: end, behavior: "smooth" });
  };

  const cut = tall ? CUTS.tall : CUTS.wide;
  const pin = (id: Panel, w: number, h: number, turn: number) => ({
    width: w,
    height: h,
    "--turn": turn,
    transform: pinTo(
      w,
      h,
      cut.pins[id]!.map(([x, y]) => [x * cut.w, y * cut.h] as [number, number]),
    ),
  });
  const talk = FILM.talks[asked.i];
  type Talk = (typeof FILM.talks)[number];
  const card = (id: Panel, w: number, h: number, turn: number, className: string, body: (t: Talk) => React.ReactNode) =>
    cut.pins[id] && (
      <div className="film-panel" style={pin(id, w, h, turn)}>
        {/* the glass stays where it is: when the light reaches it, what was written goes and the new words come in */}
        <div className={cn("film-card", className)} style={{ "--at": `${AT[id]}s` } as React.CSSProperties}>
          {id !== "system" && asked.n > 0 && !still && (
            <div key={`was-${asked.n}`} className="film-in film-out">
              {body(FILM.talks[asked.was])}
            </div>
          )}
          <div
            key={id === "system" ? 0 : asked.n}
            data-replay={asked.n && id !== "system" ? "" : undefined}
            className="film-in"
          >
            {body(talk)}
          </div>
          {asked.n > 0 && <i key={`hit-${asked.n}`} className="film-hit" />}
        </div>
      </div>
    );
  const chip = (id: "lead" | "diary" | "remind", label: (t: Talk) => string, icon: React.ReactNode, turn: number) =>
    card(id, 330, tall ? 225 : 222, turn, `film-chip film-chip-${id}`, (t) => (
      <>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {icon}
        </svg>
        {label(t)}
      </>
    ));
  // one request goes round the room: it comes in, is answered, enters the diary, and the system knows
  const screens = (
    <div
      aria-hidden="true"
      className="film-screens absolute top-0 left-0 origin-top-left"
      style={{ width: cut.w, height: cut.h }}
    >
      {asked.n > 0 && !still && (
        <svg key={asked.n} viewBox={`0 0 ${cut.w} ${cut.h}`} className="film-fibres">
          {(Object.entries(FIBRES[tall ? "tall" : "wide"]) as [Panel, string][]).map(([id, d]) => (
            <g key={id} style={{ "--at": `${AT[id]}s` } as React.CSSProperties}>
              <path d={d} pathLength={1} />
              <path d={d} pathLength={1} />
            </g>
          ))}
        </svg>
      )}
      {chip("lead", () => FILM.screens.lead, <path d="M4 5h16v11H9l-5 4zM8 10h8" strokeLinejoin="round" />, 0.1)}
      {card("chat", 300, 616, 0.27, "film-chat", (t) =>
        t.chat.map((c, i) => (
          <p key={c} dir="rtl" style={{ "--nth": i } as React.CSSProperties}>
            {c}
          </p>
        )),
      )}
      {chip(
        "diary",
        (t) => t.diary,
        <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4" strokeLinejoin="round" />,
        0.44,
      )}
      {chip(
        "remind",
        (t) => t.remind,
        <path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 1.5h-15zM10.5 21.5h3" strokeLinejoin="round" />,
        0.58,
      )}
      {card("system", 1120, 776, 0.72, "film-system", () => (
        // eslint-disable-next-line @next/next/no-img-element -- laid on the photographed screen by a matrix
        <img src="/work/ganli-staff-wide.webp" alt="" loading="lazy" draggable={false} width={1120} height={776} />
      ))}
    </div>
  );

  const hero = (
    <div data-words="hero" className={cn(say, "film-say", !still && "film-hero")}>
      <h1 className="font-heading text-[length:clamp(1.8rem,min(3.65vw,6.8svh),4.3rem)] leading-[1.14] font-extrabold [--font-head:var(--font-ribua)] mobile:text-[length:min(7.6vw,4.7svh)]">
        {HERO.lines.map((l) => (
          <span key={l[0]} className="block">
            {l.join(" ")}
          </span>
        ))}
      </h1>
      <p className="mt-4 max-w-[34ch] text-[length:clamp(1.08rem,1.45vw,1.4rem)] leading-[1.45] mobile:mt-2.5">
        {HERO.lead}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2 mobile:mt-3.5">
        <a className="btn btn-accent" href="#contact">
          <span>{HERO.cta}</span>
        </a>
        <button
          type="button"
          className="pull group/pull relative inline-flex min-h-[54px] cursor-pointer items-center gap-3.5 text-[1.1rem] font-bold"
          onClick={fly}
        >
          <i aria-hidden="true" className="pull-thread" />
          {FILM.pull}
        </button>
      </div>
    </div>
  );
  const words = (id: "then" | "change" | "now") => (
    <div data-words={id} className={cn(say, "film-say", !still && `film-${id}`)}>
      <h2 className={big}>{FILM[id].title}</h2>
      <p className={small}>{FILM[id].text}</p>
      {id === "now" && (
        <>
          <div
            role="group"
            aria-label={FILM.ask}
            className="mt-5 flex flex-wrap items-center gap-2.5 mobile:mt-3 mobile:gap-2"
          >
            <span className="flex basis-full items-center gap-2 text-[1rem]">
              {FILM.ask}
              {!still && (
                <button
                  type="button"
                  aria-label={paused ? FILM.play : FILM.pause}
                  title={paused ? FILM.play : FILM.pause}
                  onClick={() => {
                    setPaused(!paused);
                    // stops what is moving now; a request that is pressed later still gets its answer
                    setAsked((a) => ({ ...a, mine: false }));
                  }}
                  className="-my-2 grid size-[44px] cursor-pointer place-items-center rounded-full text-muted hover:text-ink"
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                    <path d={paused ? "M8 5v14l11-7z" : "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"} />
                  </svg>
                </button>
              )}
            </span>
            {FILM.talks.map((t, i) => (
              <button
                key={t.ask}
                type="button"
                aria-pressed={asked.n > 0 && asked.i === i}
                onClick={() => send(i, true)}
                className={cn(chipClass, "mobile:px-3 mobile:text-[1rem]")}
              >
                {t.ask}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {asked.mine && `${talk.chat[1]}. ${talk.diary}. ${talk.remind}.`}
          </p>
          <p className="mt-3 text-[0.95rem] text-muted mobile:mt-2 mobile:pe-14">{FILM.note}</p>
        </>
      )}
    </div>
  );
  const box = "relative grid overflow-hidden px-[clamp(18px,4vw,64px)] pt-[92px] pb-[clamp(18px,5.4svh,56px)]";
  const text = "relative z-2 grid w-[min(100%,50rem)] self-end justify-self-start mobile:w-full";

  if (still)
    return (
      <section id="top" data-flat="" data-hour="night" className="film" aria-label="הפתיחה">
        <div className={cn(box, "min-h-[100svh]")}>
          <Picture tall={tall} first />
          <div className={text}>{hero}</div>
        </div>
        <div className={cn(box, "min-h-[60svh]")}>
          <div className={cn(text, "grid-flow-row gap-14 *:row-start-auto")}>
            {words("then")}
            {words("change")}
          </div>
        </div>
        <div id="film-end" className={cn(box, "min-h-[100svh]")}>
          <Picture tall={tall}>{screens}</Picture>
          <div className={text}>{words("now")}</div>
        </div>
      </section>
    );

  return (
    <section ref={root} id="top" data-hour="night" className="film h-[640svh] mobile:h-[560svh]" aria-label="הפתיחה">
      <div
        ref={stage}
        data-live={live ? "" : undefined}
        data-hold={!here || (paused && !asked.mine) ? "" : undefined}
        className={cn(box, "film-stage sticky top-0 h-[100svh]")}
      >
        <Picture tall={tall} first hide={on}>
          <canvas
            ref={canvas}
            aria-hidden="true"
            className={cn("absolute inset-0 h-full w-full", !on && "opacity-0")}
          />
          {screens}
        </Picture>
        <div className={text}>
          {hero}
          {words("then")}
          {words("change")}
          {words("now")}
        </div>
      </div>
    </section>
  );
}

/** One picture of the film over the whole stage; everything inside is placed in the picture's own measures. */
function Picture({
  tall,
  first,
  hide,
  children,
}: {
  tall: boolean;
  first?: boolean;
  hide?: boolean;
  children?: React.ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const cut = tall ? CUTS.tall : CUTS.wide;
  useEffect(() => {
    const el = box.current;
    const out = el?.parentElement;
    if (!el || !out) return;
    const fit = () => {
      // on a phone the words get the bottom of the screen, and the picture the rest
      const h = out.clientHeight * (tall ? 0.8 : 1);
      const s = Math.max(out.clientWidth / cut.w, h / cut.h);
      el.style.width = `${cut.w * s}px`;
      el.style.height = `${cut.h * s}px`;
      // the past is seen up to its right edge; the camera pans to the middle for the screens of today
      el.style.right = "0px";
      el.style.left = "auto";
      const full = cut.w * s;
      const top = (h - cut.h * s) * (tall ? 0.35 : 0.5);
      // on a phone nothing of the picture is behind the words: how high they stand, from the bottom of the screen
      const low = parseFloat(getComputedStyle(out).paddingBottom);
      const words = (id: string) => {
        const w = out.querySelector<HTMLElement>(`[data-words="${id}"]`);
        return w ? w.offsetHeight + low : 0;
      };
      const now = words("now");
      const hero = words("hero");
      out.style.setProperty("--words", `${now}px`);
      out.style.setProperty("--words-hero", `${hero}px`);
      // on a narrow or a tall window it also steps back, until every screen is whole
      let back = Math.min(1, out.clientWidth / (full * cut.span));
      let lift = 0;
      // a phone on its side (the same measure as in thread.css): the screens on the left half, the words on the right
      const beside = !tall && matchMedia("(max-height: 480px)").matches;
      if (cut.rise && now) {
        const [from, to] = cut.rise;
        const room = out.clientHeight - now;
        back = Math.min(back, room / ((to - from) * cut.h * s));
        lift = (room - (to + from) * cut.h * s * back) / 2 - top;
      } else if (now && beside) {
        back = (out.clientWidth * 0.5) / (full * cut.span);
        lift = out.clientHeight / 2 - 0.42 * cut.h * s * back - top;
      } else if (now) {
        // on a computer the cables of the screens on the right pass over the title, and never through it
        const at = (y: number) => top + y * cut.h * s * back;
        lift = Math.max(Math.min(0, out.clientHeight - now - 14 - at(0.68)), Math.min(0, 76 - at(0.24)));
      }
      if (cut.first && hero) {
        const [from, to] = cut.first;
        const bar = 74; // the logo and the menu
        const small = Math.min(1, Math.max(0.8, (out.clientHeight - hero - bar) / ((to - from) * cut.h * s)));
        el.style.setProperty("--back-hero", String(small));
        el.style.setProperty("--lift-hero", `${bar - from * cut.h * s * small - top}px`);
        el.style.setProperty("--pan-hero", `${Math.min(0, full * small - out.clientWidth) / 2}px`);
        el.style.setProperty("--thin-hero", full * small < out.clientWidth - 1 ? "1" : "0");
      }
      const wide = full * back;
      const spare = wide - out.clientWidth;
      el.style.setProperty("--back", String(back));
      el.style.setProperty("--lift", `${lift}px`);
      el.style.setProperty(
        "--pan",
        `${beside ? wide * (1 - cut.mid - cut.span / 2) - out.clientWidth / 2 : spare < 0 ? spare / 2 : Math.max(0, Math.min(spare, (1 - cut.mid) * wide - out.clientWidth / 2))}px`,
      );
      el.style.setProperty("--thin", spare < -1 ? "1" : "0");
      el.toggleAttribute("data-back", back < 0.995 || lift < -1);
      el.style.top = `${top}px`;
      el.style.setProperty("--s", String(s));
    };
    const watch = new ResizeObserver(fit);
    watch.observe(out);
    out.querySelectorAll("[data-words]").forEach((w) => watch.observe(w));
    return () => watch.disconnect();
  }, [tall, cut]);
  return (
    <>
      <div ref={box} className="film-picture absolute inset-0">
        <picture className={cn("absolute inset-0", hide && "invisible")}>
          {first ? (
            <>
              <source media="(max-aspect-ratio: 9/10)" srcSet="/thread/m/000.webp" />
              {/* eslint-disable-next-line @next/next/no-img-element -- the film's first picture, also the largest paint */}
              <img src="/thread/d/000.webp" alt="" fetchPriority="high" className="h-full w-full object-cover" />
            </>
          ) : (
            <Image src={tall ? "/thread/m/123.webp" : "/thread/d/143.webp"} alt="" fill className="object-cover" />
          )}
        </picture>
        <div className="film-sway absolute inset-0">{children}</div>
      </div>
      <i aria-hidden="true" className="film-shade pointer-events-none absolute inset-0 z-1" />
    </>
  );
}
