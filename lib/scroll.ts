import { motionOffNow } from "@/lib/stores/a11y";

/** Scrolls smoothly to a section, through the smooth-scroll library when it is on. */
export function scrollToHash(hash: string) {
  const el = document.querySelector<HTMLElement>(hash);
  if (el) scrollToElement(el);
}

/** Scrolls to the element (html's scroll-padding applies). Jumps when the visitor asked for no motion. */
export function scrollToElement(el: HTMLElement) {
  const lenis = window.__lenis;
  if (lenis) {
    lenis.start();
    lenis.scrollTo(el);
  } else {
    el.scrollIntoView({ behavior: motionOffNow() ? "auto" : "smooth" });
  }
}
