"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { EnginePost } from "@/content";
import { motionOffNow } from "@/lib/stores/a11y";
import { cn } from "@/lib/ui/cn";

const arrowButton =
  "absolute top-1/2 z-2 grid h-[44px] w-[44px] [translate:0_-50%] place-items-center rounded-full border-0 bg-white/90 text-ink shadow-[0_6px_16px_-6px_rgba(0,0,0,0.45)] aria-disabled:opacity-0 [transition:opacity_0.2s]";

/**
 * One draft as it would look on Instagram: a swipeable carousel (scroll-snap, plus buttons and dots for mouse
 * and keyboard), the slide's own description, and the caption folded after three lines.
 */
export default function PostCard({ post }: { post: EnginePost }) {
  const track = useRef<HTMLDivElement>(null);
  const target = useRef(0); // where the last click is heading, so quick clicks add up
  const settle = useRef(0);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const many = post.slides.length > 1;
  const slide = post.slides[index];

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(post.slides.length - 1, i));
    // RTL: the first slide is on the right, so later slides sit at negative scroll positions
    target.current = next;
    el.scrollTo({ left: -next * el.clientWidth, behavior: motionOffNow() ? "auto" : "smooth" });
  };
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const at = Math.round(Math.abs(el.scrollLeft) / el.clientWidth);
    setIndex(at);
    // after a swipe the next click starts from the slide the finger stopped on
    clearTimeout(settle.current);
    settle.current = window.setTimeout(() => (target.current = at), 180);
  };

  return (
    <article
      className="overflow-hidden rounded-[26px] border border-line bg-card shadow-[0_30px_60px_-40px_rgba(21,26,46,0.45)]"
      aria-labelledby={`post-${post.id}`}
    >
      <header className="flex items-center gap-3 px-4 py-3">
        <span
          className="grid h-[36px] w-[36px] flex-none place-items-center rounded-full bg-ink text-[0.9rem] font-black text-on-ink shadow-[0_0_0_2px_var(--card),0_0_0_4px_var(--accent)]"
          aria-hidden="true"
        >
          L
        </span>
        <span className="grid leading-[1.2]">
          <b dir="ltr" className="text-right text-[0.95rem]">
            lizcodeandcolor
          </b>
          <small className="text-[0.8rem] text-muted">טיוטה מה‑29/11/2026</small>
        </span>
        {many && (
          <span className="ms-auto rounded-full bg-paper-2 px-2.5 py-1 text-[0.8rem] font-bold" dir="ltr">
            {index + 1}/{post.slides.length}
          </span>
        )}
      </header>

      <div className="relative">
        <div
          ref={track}
          onScroll={onScroll}
          tabIndex={many ? 0 : undefined}
          className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto [&::-webkit-scrollbar]:hidden"
          role={many ? "group" : undefined}
          aria-roledescription={many ? "קרוסלה" : undefined}
          aria-label={many ? `${post.title}, ${post.slides.length} שקפים` : undefined}
        >
          {post.slides.map((s, i) => (
            <div
              key={s.src}
              className="aspect-square w-full flex-none snap-center"
              aria-hidden={many && i !== index ? true : undefined}
            >
              <Image
                src={s.src}
                alt={s.alt}
                width={900}
                height={900}
                sizes="(max-width: 900px) 92vw, 440px"
                loading="lazy"
                className="block h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
        {many && (
          <>
            <button
              type="button"
              className={cn(arrowButton, "end-3")}
              onClick={() => go(target.current + 1)}
              aria-disabled={index === post.slides.length - 1}
              aria-label="לשקף הבא"
            >
              <Chevron flip={false} />
            </button>
            <button
              type="button"
              className={cn(arrowButton, "start-3")}
              onClick={() => go(target.current - 1)}
              aria-disabled={index === 0}
              aria-label="לשקף הקודם"
            >
              <Chevron flip />
            </button>
          </>
        )}
      </div>

      <div className="grid gap-2 px-4 pt-3 pb-4">
        {many && (
          <div className="flex justify-center gap-1.5" aria-hidden="true">
            {post.slides.map((s, i) => (
              <span
                key={s.src}
                className={cn(
                  "h-[6px] w-[6px] rounded-full [transition:background_0.2s,width_0.2s]",
                  i === index ? "w-[16px] bg-accent" : "bg-line",
                )}
              />
            ))}
          </div>
        )}
        <h3 id={`post-${post.id}`} className="[font:800_1.15rem/1.3_var(--font-display)]">
          {post.title}
        </h3>
        {slide.text && (
          <p className="rounded-[14px] bg-accent-soft px-3 py-2 text-[0.92rem] leading-[1.5]" aria-live="polite">
            <b className="me-1 text-accent-ink">שקף {index + 1}:</b>
            {slide.text}
          </p>
        )}
        <p className={cn("text-[0.95rem] leading-[1.6] text-ink-2", !open && "line-clamp-3")}>{post.caption}</p>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            className="min-h-[44px] border-0 p-0 text-[0.9rem] font-bold text-accent-ink underline underline-offset-4 [background:transparent]"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
          >
            {open ? "פחות" : "לכל הטקסט"}
          </button>
          <a
            className="inline-flex min-h-[44px] items-center gap-1 text-[0.9rem] font-bold text-muted underline-offset-4 hover:underline"
            href={post.source.href}
            target="_blank"
            rel="noreferrer"
          >
            הכתבה המקורית ב‑{post.source.label}
          </a>
        </div>
      </div>
    </article>
  );
}

function Chevron({ flip }: { flip: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
    >
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}
