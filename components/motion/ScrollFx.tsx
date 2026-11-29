"use client";

import { useEffect } from "react";
import { useMotionOff } from "@/lib/stores/a11y";
import { coverFlow } from "@/lib/scroll-fx/coverFlow";
import { curtain } from "@/lib/scroll-fx/curtain";
import { deckCards } from "@/lib/scroll-fx/deckCards";
import { fillText } from "@/lib/scroll-fx/fillText";

/**
 * Attaches the scroll-linked 3D layer: the hero curtain, the 3D project gallery, the project deck and the
 * filling text. Each effect lives in lib/scroll-fx, skips itself when its markup is missing, and restarts
 * when the visitor turns motion off or on.
 */
export default function ScrollFx() {
  const motionOff = useMotionOff();
  useEffect(() => {
    const cleanups = [curtain(), coverFlow(), deckCards(), fillText()];
    return () => cleanups.forEach((c) => c());
  }, [motionOff]);
  return null;
}
