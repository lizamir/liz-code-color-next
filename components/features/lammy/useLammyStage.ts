"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import type { LammyHandle } from "./three/mountLammy";

/**
 * Loads Three.js and Lammy after the page is idle, mounts her in `host`, and makes her look at the pointer.
 * Returns her handle (null until she is ready) and whether WebGL failed, so a flat fallback can show.
 */
export function useLammyStage(host: RefObject<HTMLDivElement | null>, still: boolean) {
  const handle = useRef<LammyHandle | null>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cancelled = false;
    const start = async () => {
      try {
        const { mountLammy } = await import("./three/mountLammy");
        if (cancelled) return;
        handle.current = mountLammy(el, { still });
        setReady(true);
      } catch {
        setFailed(true);
      }
    };
    // wait for the page to settle, so Lammy never slows down the first paint
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200));
    const id = idle(() => start(), { timeout: 2500 });

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (innerWidth / 2)));
      const y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * 0.3)) / (innerHeight / 2)));
      handle.current?.look(x, y);
    };
    if (!still) addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelled = true;
      (window.cancelIdleCallback ?? window.clearTimeout)(id as number);
      removeEventListener("pointermove", move);
      handle.current?.dispose();
      handle.current = null;
      setReady(false);
    };
  }, [host, still]);

  return { handle, failed, ready };
}
