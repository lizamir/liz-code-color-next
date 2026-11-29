"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionOff } from "@/lib/stores/a11y";
import { scrollToHash } from "@/lib/scroll";
import LammyChat from "./chat/LammyChat";
import type { LammyAction, LammyReply } from "./chat/brain";
import * as c from "./lammyClasses";
import TourBubble from "./tour/TourBubble";
import { HOME_TOUR } from "./tour/steps";
import { useLammyStage } from "./useLammyStage";

type View = "idle" | "greet" | "chat" | "tour";
const GREETED = "liz-lammy-greeted";

/** Marks a section while Lammy talks about it (the CSS draws a soft frame), and clears the previous one. */
function spotlight(hash: string | null) {
  document.querySelectorAll(".lammy-spot").forEach((el) => el.classList.remove("lammy-spot"));
  if (hash && hash !== "#top") document.querySelector(hash)?.classList.add("lammy-spot");
}

/**
 * Lammy, the site's 3D guide: she lives in the corner, greets first-time visitors once, gives a tour of the
 * home page and answers questions from the site's content. With reduced motion she stands still but still talks.
 */
export default function Lammy() {
  const host = useRef<HTMLDivElement>(null);
  const avatar = useRef<HTMLButtonElement>(null);
  const motionOff = useMotionOff();
  const { handle, failed } = useLammyStage(host, motionOff);
  const [view, setView] = useState<View>("idle");
  const [step, setStep] = useState(0);

  // greet a first-time visitor once, after they had a moment with the page
  useEffect(() => {
    let seen = false;
    try {
      seen = !!localStorage.getItem(GREETED);
    } catch {
      seen = true;
    }
    if (seen) return;
    const t = window.setTimeout(() => {
      setView((v) => (v === "idle" ? "greet" : v));
      handle.current?.mood("happy");
      handle.current?.gesture("wave", 2.6);
    }, 6000);
    return () => window.clearTimeout(t);
  }, [handle]);

  const remember = () => {
    try {
      localStorage.setItem(GREETED, "1");
    } catch {
      // storage blocked: she may greet again next time, that's fine
    }
  };

  const close = () => {
    remember();
    spotlight(null);
    setView("idle");
    handle.current?.mood("neutral");
    handle.current?.gesture("idle", 0);
    avatar.current?.focus({ preventScroll: true });
  };

  const goTo = (i: number) => {
    const s = HOME_TOUR[i];
    setStep(i);
    scrollToHash(s.hash);
    spotlight(s.hash);
    handle.current?.mood(s.mood);
    handle.current?.gesture(s.gesture, s.gesture === "point" ? Infinity : 2.6);
    handle.current?.hop();
  };

  const startTour = () => {
    remember();
    setView("tour");
    goTo(0);
  };

  const openChat = () => {
    remember();
    spotlight(null);
    setView("chat");
    handle.current?.mood("happy");
    handle.current?.gesture("wave", 1.8);
  };

  const onReply = (reply: LammyReply) => {
    handle.current?.mood(reply.mood);
    if (reply.mood === "happy") handle.current?.hop();
  };

  const onAction = (action: LammyAction) => {
    if (action.kind === "tour") startTour();
    if (action.kind === "section") {
      scrollToHash(action.hash);
      handle.current?.gesture("point", 2.4);
    }
  };

  return (
    <aside className={c.dock} aria-label="לאמי, המדריכה של האתר">
      {view === "greet" && (
        <div
          className={c.bubble}
          role="dialog"
          aria-label="לאמי מציעה סיור"
          onKeyDown={(e) => e.key === "Escape" && close()}
        >
          <p className={c.bubbleTitle}>היי, אני לאמי!</p>
          <p className={c.bubbleText}>אני המדריכה של האתר. לעשות לכם סיור קצר, או שיש לכם שאלה?</p>
          <div className={c.bubbleRow}>
            <button type="button" className={c.pillDark} onClick={startTour}>
              יאללה, סיור
            </button>
            <button type="button" className={c.pill} onClick={openChat}>
              יש לי שאלה
            </button>
            <button type="button" className={c.textButton} onClick={close}>
              אחר כך
            </button>
          </div>
        </div>
      )}
      {view === "tour" && (
        <TourBubble
          step={HOME_TOUR[step]}
          index={step}
          total={HOME_TOUR.length}
          onNext={() => goTo(Math.min(step + 1, HOME_TOUR.length - 1))}
          onBack={() => goTo(Math.max(step - 1, 0))}
          onEnd={close}
        />
      )}
      {view === "chat" && <LammyChat onClose={close} onReply={onReply} onAction={onAction} />}

      <div className={c.stage} ref={host}>
        {failed && (
          <span className="grid h-full place-items-center text-[3.4rem]" aria-hidden="true">
            🦙
          </span>
        )}
        <button
          ref={avatar}
          type="button"
          className={c.avatarButton}
          aria-label={view === "chat" ? "לסגור את הצ׳אט עם לאמי" : "לפתוח צ׳אט עם לאמי"}
          aria-expanded={view === "chat"}
          onClick={() => (view === "chat" ? close() : openChat())}
          onPointerEnter={() => handle.current?.gesture("wave", 1.6)}
        />
        <span className={c.nameTag} aria-hidden="true">
          לאמי
        </span>
      </div>
    </aside>
  );
}
