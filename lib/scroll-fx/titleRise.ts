import { motionIsOff, type Cleanup } from "@/lib/effects/shared";

/**
 * Section titles rise word by word, each word out of its own slot, the first time they come into view.
 * The words are wrapped in place (the text, the <em> and the reading order do not change), and the heading gets
 * an aria-label with its plain text so screen readers read it as one phrase. Skipped with reduced motion.
 */
export function titleRise(): Cleanup {
  if (motionIsOff()) return () => {};
  const all = [...document.querySelectorAll<HTMLElement>(".title")];
  // a title is split once; a second run (motion switched back on, or React running effects twice) only watches
  const fresh = all.filter((t) => !t.dataset.rise);
  const pending = all.filter((t) => t.dataset.rise !== "in");
  let index = 0;

  const wrap = (node: Node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? "").split(/(\s+)/);
        const frag = document.createDocumentFragment();
        for (const part of parts) {
          if (!part) continue;
          if (/^\s+$/.test(part)) {
            frag.append(part);
            continue;
          }
          const slot = document.createElement("span");
          slot.className = "rw";
          const word = document.createElement("span");
          word.textContent = part;
          word.style.setProperty("--wi", String(index++));
          slot.append(word);
          frag.append(slot);
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && (child as Element).tagName !== "BR") {
        wrap(child);
      }
    }
  };

  fresh.forEach((t) => {
    t.setAttribute("aria-label", (t.textContent ?? "").replace(/\s+/g, " ").trim());
    index = 0;
    wrap(t);
    t.dataset.rise = "wait";
  });

  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        (e.target as HTMLElement).dataset.rise = "in";
        io.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -12% 0px" },
  );
  pending.forEach((t) => io.observe(t));
  return () => io.disconnect();
}
