import { useEffect, useState } from "react";

/** How long the bar stays on a phone over a scene that fills the whole screen, in ms. */
const REST = 2000;

/** A scene that stays on the screen is under the bar right now. */
const overScene = () =>
  [...document.querySelectorAll<HTMLElement>(".scene:not([data-flat]), .film:not([data-flat])")].some((el) => {
    const r = el.getBoundingClientRect();
    return r.top < 60 && r.bottom > innerHeight * 0.5;
  });

/**
 * True while the visitor scrolls down past the top of the page (the header slides away). On a phone a pinned scene
 * has its title where the bar is, so there the bar comes for a moment when scrolling up, and leaves again.
 */
export function useHideOnScroll(): boolean {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    let rest: ReturnType<typeof setTimeout>;
    const phone = matchMedia("(max-width: 900px)");
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 260);
      last = y;
      clearTimeout(rest);
      if (phone.matches && y > 260) rest = setTimeout(() => overScene() && setHidden(true), REST);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(rest);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return hidden;
}
