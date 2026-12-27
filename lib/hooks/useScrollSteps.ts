import { useCallback, useEffect, useRef, useState } from "react";
import { useKeepPlace } from "@/lib/hooks/useKeepPlace";
import { onScrollFrame } from "@/lib/scroll-fx/loop";
import { useMotionOff } from "@/lib/stores/a11y";

/** How much scrolling one step takes, as a part of the screen. */
const UNIT = 0.55;

/** The scroll of one step in pixels, from the page itself, so a phone's moving address bar does not change it. */
export const unit = (scene: HTMLElement, stage: HTMLElement | null, count: number) =>
  Math.max(1, (scene.offsetHeight - (stage?.offsetHeight ?? 0)) / count);

/**
 * A scene that stays on the screen while the page scrolls through its steps (see .scene in motion/scenes.css).
 * Scrolling and pressing move the same `step`: `go(i)` answers at once and the page catches up with it.
 * `flat` is true when motion is off or the scene is taller than the screen; then nothing is pinned and only
 * pressing moves it, so no content can ever be cut. `pace` is the scrolling of one step, in screens.
 */
export function useScrollSteps(count: number, pace = UNIT) {
  const motionOff = useMotionOff();
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const lock = useRef(0);
  const [step, setStep] = useState(0);
  const [tall, setTall] = useState(false);
  const flat = motionOff || tall;
  useKeepPlace(flat);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    // The screen without the phone's address bar moving it (min-height is 100svh). Once a scene is too tall for a
    // screen it stays flat there: it may be a little shorter when flat, and must not go back and forth.
    let key = "";
    let latched = false;
    const measure = () => {
      const screen = parseFloat(getComputedStyle(el).minHeight) || innerHeight;
      const now = `${innerWidth}|${screen}|${getComputedStyle(document.documentElement).fontSize}`;
      if (now !== key) latched = false;
      key = now;
      latched ||= el.offsetHeight > screen + 2;
      setTall(latched);
    };
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    addEventListener("resize", measure);
    return () => {
      watch.disconnect();
      removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || flat) return;
    return onScrollFrame(() => {
      if (performance.now() < lock.current) return;
      const past = -el.getBoundingClientRect().top / unit(el, stage.current, count);
      setStep(Math.min(count - 1, Math.max(0, Math.floor(past))));
    });
  }, [flat, count]);

  const go = useCallback(
    (to: number) => {
      setStep(to);
      const el = root.current;
      if (!el || flat) return;
      lock.current = performance.now() + 1200;
      // the middle of the step, so a small scroll either way does not leave it
      const y = el.getBoundingClientRect().top + scrollY + (to + 0.5) * unit(el, stage.current, count);
      if (window.__lenis) {
        // focus may have just moved the page by itself: start from where it really is, or the ride is called off
        window.__lenis.scrollTo(scrollY, { immediate: true, force: true });
        window.__lenis.scrollTo(y, { duration: 0.8, force: true });
      } else scrollTo({ top: y });
    },
    [flat, count],
  );

  /** Goes on the section. */
  const scene = {
    ref: root,
    "data-flat": flat ? "" : undefined,
    style: { ["--travel" as string]: count * pace },
  };
  return { step, go, flat, motionOff, scene, stage };
}
