"use client";

import { useEffect, useRef } from "react";

/**
 * A word set exactly as wide as its container, measured after the fonts load and again on every resize.
 * Decorative: the brand name is already in the footer as text and as the logo.
 */
export default function FitWord({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    const box = el?.parentElement;
    if (!el || !box) return;
    const fit = () => {
      el.style.fontSize = "100px";
      const w = el.scrollWidth;
      if (w) el.style.fontSize = `${(100 * box.clientWidth) / w}px`;
    };
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    document.fonts?.ready.then(fit);
    fit();
    return () => ro.disconnect();
  }, []);
  return (
    <p ref={ref} className={className} aria-hidden="true">
      {children}
    </p>
  );
}
