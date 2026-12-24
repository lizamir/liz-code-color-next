"use client";

import { useEffect } from "react";
import { navPill } from "@/lib/effects/navPill";

/** The gliding highlight of the desktop menu, without the rest of the old page's effects. */
export default function NavPill() {
  useEffect(() => navPill(), []);
  return null;
}
