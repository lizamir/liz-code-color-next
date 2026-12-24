import { useEffect, type RefObject } from "react";

/** While the mobile menu is open: locks page scrolling, moves focus into the menu, and Escape closes it. */
export function useMenuLock(
  open: boolean,
  setOpen: (open: boolean) => void,
  menu: RefObject<HTMLElement | null>,
  trigger: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    menu.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
      if (e.key !== "Tab" || !trigger.current || !menu.current) return;
      // Tab goes round between the close button and the menu, never to the page hidden behind it
      const stops = [trigger.current, ...menu.current.querySelectorAll<HTMLElement>("a, button")];
      const at = stops.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      stops[(at + (e.shiftKey ? -1 : 1) + stops.length) % stops.length].focus();
    };
    document.addEventListener("keydown", onKey);
    // turning a tablet can hide the close button, so the menu closes with it
    const wide = matchMedia("(min-width: 1101px)");
    const onWide = () => wide.matches && setOpen(false);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
    };
  }, [open, setOpen, menu, trigger]);
}
