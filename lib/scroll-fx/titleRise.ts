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

  // true when nothing but a <br> or the end of the title follows this node
  const endsLine = (node: Node, title: HTMLElement): boolean => {
    let n: Node | null = node;
    while (n && n !== title) {
      let next = n.nextSibling;
      while (next && next.nodeType === Node.TEXT_NODE && !next.textContent?.trim()) next = next.nextSibling;
      if (next) return next.nodeName === "BR";
      n = n.parentNode;
    }
    return true;
  };

  const wrap = (node: Node, title: HTMLElement) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? "").split(/(\s+)/).filter(Boolean);
        // a short last word shares its slot with the word before it, so a line never ends on a lone "שם."
        // (only short pairs, so the pair still fits a phone line)
        const words = parts.filter((x) => !/^\s+$/.test(x));
        const [w1, w2] = words.slice(-2);
        if (w2 && w2.length <= 4 && w1.length + w2.length <= 10 && endsLine(child, title)) {
          const last = parts.lastIndexOf(w2);
          const prev = parts.lastIndexOf(w1, last - 1);
          parts.splice(
            prev,
            last - prev + 1,
            parts
              .slice(prev, last + 1)
              .join("")
              .replace(/\s+/g, "\u00a0"),
          );
        }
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
        wrap(child, title);
      }
    }
  };

  fresh.forEach((t) => {
    t.setAttribute("aria-label", (t.textContent ?? "").replace(/\s+/g, " ").trim());
    index = 0;
    wrap(t, t);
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
