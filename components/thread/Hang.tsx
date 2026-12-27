"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useMotionOff } from "@/lib/stores/a11y";
import { hang, type Hanging } from "@/lib/thread/hang";
import { cn } from "@/lib/ui/cn";

type Props = {
  children?: ReactNode;
  className?: string;
};

/** A place with the lit thread across it. Its `[data-hang]` children hang on that thread (see lib/thread/hang.ts). */
export default function Hang({ children, className }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useMotionOff();

  useEffect(() => {
    if (!root.current || !canvas.current) return;
    const api: Hanging = hang(root.current, canvas.current, { still, fibre: true });
    return () => api.stop();
  }, [still]);

  return (
    <div ref={root} className={cn("hang relative", className)}>
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
      {children}
    </div>
  );
}
