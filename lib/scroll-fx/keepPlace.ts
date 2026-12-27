import { onScrollFrame } from "@/lib/scroll-fx/loop";

/**
 * Pinned scenes are much taller than flat ones, so when a phone turns, or motion is switched off, the page changes
 * its length and the visitor would find themselves in another section. This remembers what is on the screen (or
 * which section the address asked for) and goes back to it after such a change.
 */
type Place = { el: HTMLElement; part: number; scene: boolean; hash?: boolean };

let place: Place | null = null;
/** Until this time the place is not updated: the page is still settling. */
let held = 0;

const parts = () => [...document.querySelectorAll<HTMLElement>(".film, .story, .scene, main > *, main ~ *")];

/** The place is also kept for a reload and for the browser's back button. */
const KEY = "liz-place:";
let path = "";
let saved = "";
const save = () => {
  try {
    if (saved) sessionStorage.setItem(KEY + path, saved);
  } catch {}
};
function load(): Place | null {
  try {
    const was = JSON.parse(sessionStorage.getItem(KEY + location.pathname) ?? "null");
    const el = was && parts()[was.at];
    return el ? { el, part: was.part, scene: was.scene } : null;
  } catch {
    return null;
  }
}
/** The page that was reloaded or reached with the back button; a click on a link after that starts afresh. */
let returned: string | null = null;
if (typeof window !== "undefined") {
  const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (entry && entry.type !== "navigate") returned = new URL(entry.name).pathname;
  addEventListener("popstate", () => (returned = location.pathname));
  addEventListener("click", (e) => (e.target as Element).closest?.("a") && (returned = null), { capture: true });
}

const isPinned = (el: HTMLElement) => el.offsetHeight > innerHeight * 1.3 && !el.hasAttribute("data-flat");

function remember() {
  if (performance.now() < held || location.pathname !== path) return;
  const line = innerHeight * 0.4;
  const onLine = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return r.top <= line && r.bottom > line;
  };
  const scene = [...document.querySelectorAll<HTMLElement>(".film, .story, .scene")].find(onLine);
  const el = scene ?? [...document.querySelectorAll<HTMLElement>("main > *, main ~ *")].find(onLine);
  if (!el) return;
  const { top, height } = el.getBoundingClientRect();
  const pinned = !!scene && isPinned(scene);
  place = { el, scene: !!scene, part: pinned ? -top / (height - innerHeight) : scene ? 0 : -top / height };
  saved = JSON.stringify({ at: parts().indexOf(el), part: place.part, scene: place.scene });
}

/** Back to the remembered place, at once. */
export function restorePlace() {
  if (!place?.el.isConnected) return;
  const { el, part, scene, hash } = place;
  held = Math.max(held, performance.now() + 600);
  // the page has just changed its length, and the smooth scrolling still knows the old one
  window.__lenis?.resize();
  if (hash) {
    el.scrollIntoView({ behavior: "instant" });
    return;
  }
  const { top, height } = el.getBoundingClientRect();
  const into = scene ? (isPinned(el) ? Math.min(1, Math.max(0, part)) * (height - innerHeight) : 0) : part * height;
  const y = Math.max(0, top + scrollY + into);
  if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
  else scrollTo({ top: y, behavior: "instant" });
}

let users = 0;
let stop = () => {};

/** Every scene calls this while it is on the page; one watcher serves them all. */
export function keepPlace() {
  if (users++ === 0) {
    const asked = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    path = location.pathname;
    saved = "";
    const back = returned === path;
    returned = null;
    place = (back && load()) || (asked && { el: asked, part: 0, scene: false, hash: true });
    held = place ? performance.now() + 2500 : 0;
    // the browser returns to a distance in pixels, which is wrong when a scene is flat
    const settle = setTimeout(() => {
      if (back && held && document.querySelector("[data-flat]")) restorePlace();
    }, 350);
    let w = innerWidth;
    let h = innerHeight;
    const resized = () => {
      // a phone's address bar also changes the height, a little: that is not a new layout
      if (innerWidth === w && Math.abs(innerHeight - h) < 150) return;
      w = innerWidth;
      h = innerHeight;
      restorePlace();
    };
    const moved = () => (held = 0);
    const inputs = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    addEventListener("resize", resized);
    addEventListener("pagehide", save);
    inputs.forEach((name) => addEventListener(name, moved, { passive: true }));
    const off = onScrollFrame(remember);
    stop = () => {
      save();
      clearTimeout(settle);
      off();
      removeEventListener("pagehide", save);
      removeEventListener("resize", resized);
      inputs.forEach((name) => removeEventListener(name, moved));
    };
  }
  return () => {
    if (--users === 0) stop();
  };
}
