"use client";

import { useEffect } from "react";
import { useMotionOff } from "@/lib/stores/a11y";
import { titleRise } from "@/lib/scroll-fx/titleRise";
import { workStack } from "@/lib/scroll-fx/workStack";
import { curtain } from "@/lib/scroll-fx/curtain";
import { deckCards } from "@/lib/scroll-fx/deckCards";
import { fillText } from "@/lib/scroll-fx/fillText";
import { scrub } from "@/lib/scroll-fx/scrub";

/**
 * Attaches the scroll-linked 3D layer: the hero curtain, the 3D project stack, the project deck, the
 * filling text, the rising titles and the scrubbed 3D poses of the project pages. Each effect lives in lib/scroll-fx, skips itself when its markup is missing, and restarts
 * when the visitor turns motion off or on.
 */
export default function ScrollFx() {
  const motionOff = useMotionOff();
  useEffect(() => {
    const cleanups = [curtain(), workStack(), deckCards(), fillText(), titleRise(), scrub()];
    return () => cleanups.forEach((c) => c());
  }, [motionOff]);
  return null;
}
