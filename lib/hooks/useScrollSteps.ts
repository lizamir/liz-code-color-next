import { useCallback, useEffect, useRef, useState } from "react";
import { useKeepPlace } from "@/lib/hooks/useKeepPlace";
import { onScrollFrame } from "@/lib/scroll-fx/loop";
import { useMotionOff } from "@/lib/stores/a11y";

/** How much scrolling one step takes, as a part of the screen. */
const UNIT = 0.55;

/** The scroll of one step in pixels, from the page itself, so a phone's moving address bar does not change it. */
export const unit = (scene: HTMLElement, stage: HTMLElement | null, count: number) =>
  Math.max(1, (scene.offsetHeight - (stage?.offsetHeight ?? 0)) / count);

/** A scene may be this much taller than the screen: its title goes up a little before the scene stops. */
const SPARE = 60;

/** How many steps were scrolled so far, with the part of the present one. */
export const pastOf = (scene: HTMLElement, stage: HTMLElement | null, count: number) =>
  (-scene.getBoundingClientRect().top - (parseFloat(scene.style.getPropertyValue("--over")) || 0)) /
  unit(scene, stage, count);

/**
 * A scene that stays on the screen while the page scrolls through its steps (see .scene in motion/scenes.css).
 * Scrolling and pressing move the same `step`: `go(i)` answers at once and the page catches up with it.
 * `flat` is true when motion is off or the scene is clearly taller than the screen; then nothing is pinned and only
 * pressing moves it, so no content can ever be cut. `pace` is the scrolling of one step, in screens.
 */
export function useScrollSteps(count: number, pace = UNIT) {
  const motionOff = useMotionOff();
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const lock = useRef(0);
  const [step, setStep] = useState(0);
  const [tall, setTall] = useState(false);
  const [over, setOver] = useState(0);
  const flat = motionOff || tall;
  useKeepPlace(flat);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    // The screen without the phone's address bar moving it (min-height is 100svh). Once a scene is too tall for a
    // screen it stays flat there: it may be a little shorter when flat, and must not go back and forth.
    let key = "";
    let most = 0;
    let gone = false;
    const measure = () => {
      const screen = parseFloat(getComputedStyle(el).minHeight) || innerHeight;
      const now = `${innerWidth}|${screen}|${getComputedStyle(document.documentElement).fontSize}`;
      if (now !== key) most = 0;
      key = now;
      most = Math.max(most, el.offsetHeight - screen);
      setTall(most > SPARE);
      setOver(most > 2 && most <= SPARE ? Math.ceil(most) : 0);
    };
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    addEventListener("resize", measure);
    // the first measure may be of the fallback font, which is taller
    document.fonts?.ready.then(() => {
      if (gone) return;
      most = 0;
      measure();
    });
    return () => {
      gone = true;
      watch.disconnect();
      removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || flat) return;
    return onScrollFrame(() => {
      if (performance.now() < lock.current) return;
      setStep(Math.min(count - 1, Math.max(0, Math.floor(pastOf(el, stage.current, count)))));
    });
  }, [flat, count]);

  const go = useCallback(
    (to: number) => {
      setStep(to);
      const el = root.current;
      if (!el || flat) return;
      lock.current = performance.now() + 1200;
      // the middle of the step, so a small scroll either way does not leave it
      const y = scrollY + (to + 0.5 - pastOf(el, stage.current, count)) * unit(el, stage.current, count);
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
    style: { ["--travel" as string]: count * pace, ["--over" as string]: `${over}px` },
  };
  /** How far the page is inside step `i`: 0 at its start, 1 at its end. */
  const within = useCallback(
    (i: number) => (root.current ? pastOf(root.current, stage.current, count) - i : 0),
    [count],
  );
  return { step, go, flat, motionOff, scene, stage, within };
}
