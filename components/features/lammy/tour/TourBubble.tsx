"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/ui/cn";
import * as c from "../lammyClasses";
import type { TourStep } from "./steps";

type Props = {
  step: TourStep;
  index: number;
  total: number;
  onNext: () => void;
  onBack: () => void;
  onEnd: () => void;
};

/** The bubble Lammy speaks from during the tour, with back, next and stop. Escape stops the tour. */
export default function TourBubble({ step, index, total, onNext, onBack, onEnd }: Props) {
  const nextRef = useRef<HTMLButtonElement>(null);
  const last = index === total - 1;
  useEffect(() => nextRef.current?.focus({ preventScroll: true }), [index]);

  return (
    <div
      className={c.bubble}
      role="dialog"
      aria-label={`סיור עם לאמי, תחנה ${index + 1} מתוך ${total}`}
      onKeyDown={(e) => e.key === "Escape" && onEnd()}
      key={index}
    >
      <p className="mb-2 text-[0.78rem] font-bold tracking-[0.12em] text-accent-ink" dir="ltr">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </p>
      <p className={c.bubbleTitle}>{step.title}</p>
      <p className={c.bubbleText} aria-live="polite">
        {step.text}
      </p>
      <div className="mt-3 flex gap-1" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={cn(
              "h-[4px] flex-1 rounded-full [transition:background_0.3s]",
              i <= index ? "bg-accent" : "bg-line",
            )}
          />
        ))}
      </div>
      <div className={c.bubbleRow}>
        <button ref={nextRef} type="button" className={c.pillDark} onClick={last ? onEnd : onNext}>
          {last ? "לסיים" : "הבא"}
        </button>
        {index > 0 && (
          <button type="button" className={c.pill} onClick={onBack}>
            הקודם
          </button>
        )}
        {!last && (
          <button type="button" className={c.textButton} onClick={onEnd}>
            לעצור
          </button>
        )}
      </div>
    </div>
  );
}
