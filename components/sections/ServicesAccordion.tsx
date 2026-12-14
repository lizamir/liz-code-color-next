"use client";

import { useId, useState } from "react";
import type { SERVICES } from "@/content";
import { cn } from "@/lib/ui/cn";

type Item = (typeof SERVICES)[number];

/**
 * The services as a horizontal accordion: one panel is open and the others stand as narrow spines with their
 * title written vertically. Pointing at a spine (or focusing it, or clicking it) opens it. Each spine is a real
 * button with aria-expanded, so it works the same from the keyboard. On phones every panel is simply open.
 * The motion (flex-grow, the vertical title) is in app/styles/motion/services.css (`.sa*`).
 */
export default function ServicesAccordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(0);
  const base = useId();
  return (
    <div className="sa" role="list">
      {items.map((s, i) => {
        const on = i === open;
        const panel = `${base}-p${i}`;
        return (
          <article key={s.tag} role="listitem" className={cn("sa-item", on && "is-open")}>
            <button
              type="button"
              className="sa-spine"
              aria-expanded={on}
              aria-controls={panel}
              onClick={() => setOpen(i)}
              onFocus={() => setOpen(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
            >
              <span className="sa-tag">{s.tag}</span>
              <span className="sa-vert" aria-hidden="true">
                {s.title}
              </span>
              <span className="sr-only">{s.title}</span>
            </button>
            <div id={panel} className="sa-body" aria-hidden={!on || undefined}>
              <h3 className="sa-title">{s.title}</h3>
              <p className="sa-text">{s.text}</p>
              <ul className="sa-gets">
                {s.gets.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </div>
          </article>
        );
      })}
    </div>
  );
}
