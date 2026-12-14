import { clamp, motionIsOff, type Cleanup } from "@/lib/effects/shared";

/**
 * The project stack after the hero (components/features/work-stack). The section is tall and its stage is sticky;
 * how far you scrolled through it decides which card is in front. Cards behind sink away in depth under a veil,
 * cards already passed fade out toward the viewer. The front card is eased toward the scroll target, so a flick
 * of the wheel glides instead of jumping, and on first sight the stack deals itself in.
 */
export function workStack(): Cleanup {
  const root = document.querySelector<HTMLElement>("[data-ws]");
  if (!root) return () => {};
  const cards = [...root.querySelectorAll<HTMLElement>(".ws-card")];
  const items = cards.map((c) => c.parentElement as HTMLElement);
  const num = root.querySelector<HTMLElement>("[data-ws-num]");
  const text = root.querySelector<HTMLElement>("[data-ws-text]");
  const ticks = [...root.querySelectorAll<HTMLElement>(".ws-ticks i")];
  const n = cards.length;

  const caption = (i: number) => {
    if (num) num.textContent = `${String(i + 1).padStart(2, "0")}/${String(n).padStart(2, "0")}`;
    if (text) text.textContent = `${cards[i].dataset.title} · ${cards[i].dataset.sub}`;
    ticks.forEach((t, j) => t.classList.toggle("on", j === i));
  };

  // flat: reduced motion or a phone. The CSS lays the cards out in a row; nothing to animate.
  const flat = motionIsOff() || matchMedia("(max-width: 900px)").matches;
  root.classList.toggle("ws-flat", flat);
  if (flat) {
    caption(0);
    return () => root.classList.remove("ws-flat");
  }

  let cur = -1.6,
    target = 0,
    width = 0,
    raf = 0,
    last = -1,
    intro: number | null = null,
    prev = 0;
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const measure = () => (width = cards[0].offsetWidth);
  const progress = () => {
    const r = root.getBoundingClientRect();
    return clamp(-r.top / (r.height - innerHeight || 1), 0, 1);
  };

  const frame = (now: number) => {
    raf = 0;
    const dt = Math.min(64, now - (prev || now - 16.7));
    prev = now;
    target = progress() * (n - 1);
    if (intro !== null) {
      const t = clamp((now - intro) / 1800, 0, 1);
      cur = -1.6 + (target + 1.6) * ease(t);
      if (t >= 1) intro = null;
    } else {
      cur += (target - cur) * (1 - Math.pow(0.88, dt / 16.7));
    }
    const gap = width * 0.46;
    items.forEach((el, i) => {
      const k = i - cur; // 0 = in front, positive = behind, negative = already passed
      const z = -k * gap;
      const y = -k * width * 0.045;
      const op = k < -0.3 ? clamp(1 + (k + 0.3) / 0.45, 0, 1) : 1;
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, ${z.toFixed(1)}px)`;
      el.style.opacity = op.toFixed(3);
      el.style.setProperty("--veil", (k > 0 ? clamp(k * 0.17, 0, 0.88) : 0).toFixed(3));
      // only the cards you can really see take clicks; every card stays in the tab order (focus brings it forward)
      el.style.pointerEvents = op > 0.5 && k < 2.5 ? "" : "none";
    });
    const idx = clamp(Math.round(cur), 0, n - 1);
    if (idx !== last) {
      last = idx;
      caption(idx);
    }
    if (intro !== null || Math.abs(target - cur) > 0.0005) raf = requestAnimationFrame(frame);
    else prev = 0;
  };
  const kick = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };

  let seen = false;
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !seen) {
      seen = true;
      intro = performance.now();
    }
    if (e.isIntersecting) kick();
  });
  io.observe(root);

  // keyboard: focusing a card scrolls the page so that card comes to the front
  const onFocus = (e: FocusEvent) => {
    const i = cards.indexOf(e.target as HTMLElement);
    if (i < 0) return;
    const top = root.getBoundingClientRect().top + scrollY;
    const y = top + (i / (n - 1 || 1)) * (root.offsetHeight - innerHeight);
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(y, { immediate: true });
    else scrollTo(0, y);
  };
  root.addEventListener("focusin", onFocus);
  const onResize = () => {
    measure();
    kick();
  };
  addEventListener("scroll", kick, { passive: true });
  addEventListener("resize", onResize);
  measure();
  frame(performance.now());

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    root.removeEventListener("focusin", onFocus);
    removeEventListener("scroll", kick);
    removeEventListener("resize", onResize);
    items.forEach((el) => el.removeAttribute("style"));
  };
}
