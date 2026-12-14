"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motionIsOff } from "@/lib/effects/shared";

type Wipe = { title: string; phase: "in" | "out" };

/**
 * The way into a project: a deep panel with a rounded edge rises over the page with the project's name, the
 * project page loads under it, and the panel lifts away. Only for links to /work/; it steps aside for modified
 * clicks, new tabs and reduced motion, so those navigate as usual.
 */
export default function PageWipe() {
  const router = useRouter();
  const path = usePathname();
  const [wipe, setWipe] = useState<Wipe | null>(null);
  const pending = useRef(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="/work/"]');
      if (!a || a.target || motionIsOff()) return;
      const url = new URL(a.href);
      if (url.pathname === location.pathname) return;
      // captured before Next's link handler, which then sees the click as handled
      e.preventDefault();
      const title = a.dataset.title || a.querySelector("b")?.textContent || "";
      pending.current = true;
      setWipe({ title, phase: "in" });
      setTimeout(() => router.push(url.pathname + url.hash), 560);
      // never leave the panel up if the page does not change
      setTimeout(() => {
        if (!pending.current) return;
        pending.current = false;
        setWipe(null);
      }, 4000);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => {
    if (!pending.current) return;
    pending.current = false;
    const lift = setTimeout(() => setWipe((w) => w && { ...w, phase: "out" }), 120);
    const done = setTimeout(() => setWipe(null), 1000);
    return () => {
      clearTimeout(lift);
      clearTimeout(done);
    };
  }, [path]);

  if (!wipe) return null;
  return (
    <div className={`wipe wipe-${wipe.phase}`} aria-hidden="true">
      <b dir="ltr">{wipe.title}</b>
    </div>
  );
}
