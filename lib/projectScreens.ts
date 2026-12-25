import type { Project } from "@/content";

/** The project's screens of one kind: its main screenshot first, then any extra ones. Ask past the end and it wraps. */
export function screenOf(p: Project, kind: "d" | "m", i: number) {
  const all = [`/mock/${p.mock}-${kind}.webp`, ...(p.screens?.[kind] ?? [])];
  return all[i % all.length];
}
