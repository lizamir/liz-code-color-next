"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import Lenis from "lenis";
import { useMotionOff } from "@/lib/stores/a11y";

declare global {
  interface Window {
    __lenis?: Lenis | null;
  }
}

/** Inertial smooth scrolling for the marketing site only. Off for the dashboards,
 *  and off whenever the visitor prefers reduced motion. */
export default function SmoothScroll() {
  const path = usePathname();
  const motionOff = useMotionOff();
  const enabled = !motionOff && !path.startsWith("/app") && !path.startsWith("/login");

  useEffect(() => {
    if (!enabled) return;
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true, anchors: true });
    window.__lenis = lenis;
    let frame = 0;
    const raf = (t: number) => {
      if (lenis.isScrolling === "smooth") {
        // Find in page, a focused link or a script moved the page: go along with it instead of pulling it back.
        // And when less than a pixel is left, the movement is over.
        const jumped = Math.abs(window.scrollY - lenis.animatedScroll) > 40;
        const arrived = Math.abs(lenis.targetScroll - lenis.animatedScroll) < 0.6;
        if (jumped || arrived) {
          lenis.scrollTo(jumped ? window.scrollY : lenis.targetScroll, { immediate: true, force: true });
        }
      }
      lenis.raf(t);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      window.__lenis = null;
    };
  }, [enabled]);

  // Browsers scroll to a text field by its caret, which can leave the field under the floating top bar.
  useEffect(() => {
    const onFocus = (e: FocusEvent) => {
      const field = e.target as HTMLElement;
      if (!field.matches("textarea, input:not([type=radio], [type=checkbox])")) return;
      requestAnimationFrame(() => {
        const { top } = field.getBoundingClientRect();
        if (top < 96) scrollBy({ top: top - 96, behavior: "instant" });
      });
    };
    addEventListener("focusin", onFocus);
    return () => removeEventListener("focusin", onFocus);
  }, []);

  return null;
}
