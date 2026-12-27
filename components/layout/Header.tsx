"use client";

import { cn } from "@/lib/ui/cn";
import Link from "next/link";
import { useRef, useState } from "react";
import { NAV, SITE, type NavItem } from "@/content";
import Logo, { brandLink } from "@/components/layout/Logo";
import MobileMenu from "@/components/layout/MobileMenu";
import ThemePicker from "@/components/layout/ThemePicker";
import { isle, tab } from "@/components/ui/controls";
import { useActiveSection } from "@/lib/hooks/useActiveSection";
import { useHideOnScroll } from "@/lib/hooks/useHideOnScroll";
import { useMenuLock } from "@/lib/hooks/useMenuLock";
import { scrollToHash } from "@/lib/scroll";

type Props = {
  /** true: anchors scroll this page. false (case study pages): they go back to `base`. */
  home?: boolean;
  nav?: NavItem[];
  base?: string;
  /** the way to the other half of the site (business / recruiters), in the phone menu; on a computer it is in the page */
  other?: NavItem;
  /** false on the homepage: its sections set their own hour, so the bar follows `data-hour` and has no switch */
  themed?: boolean;
};

const TO_DEV: NavItem = { href: "/dev/", label: "למגייסים" };

// Islands on one line, the way GetLayers groups its own menu: who, where, and one action. The gaps between them
// leave the page visible behind.
const row =
  "mx-auto grid grid-cols-[1fr_auto_1fr] w-[calc(100%_-_2*clamp(18px,4vw,64px))] items-center gap-3 tablet:flex tablet:justify-between [&>*]:pointer-events-auto";
const island = cn(isle, "flex h-[54px] items-center shadow-[0_14px_34px_-20px_#000c]");
const burgerLine = "block h-[2px] w-[20px] rounded-[2px] [transition:transform_0.35s_var(--ease-out),opacity_0.2s]";

/** The floating top bar: logo, menu, day/night switch, WhatsApp, and the burger on phones. */
export default function Header({ home = true, nav = NAV, base = "/", other = TO_DEV, themed = true }: Props) {
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const hidden = useHideOnScroll();
  const active = useActiveSection(nav, home);
  useMenuLock(open, setOpen, menu, burger);
  // the last item, the way to get in touch, is the button; the rest are the tabs
  const talk = nav.find((n) => n.href === "#contact");
  const tabs = nav.filter((n) => n !== talk);
  const href = (h: string) => (home ? h : `${base}${h}`);

  // In the open phone menu, close first and only then scroll, so the page is unlocked.
  const onNav = (e: React.MouseEvent<HTMLAnchorElement>, h: string) => {
    if (!open || !home) return;
    e.preventDefault();
    setOpen(false);
    setTimeout(() => {
      history.pushState(null, "", h);
      scrollToHash(h);
    }, 60);
  };

  return (
    <header
      className={cn(
        "pointer-events-none fixed [inset:14px_0_auto] z-200 [transition:transform_0.5s_var(--ease-out)]",
        hidden && !open && "[transform:translateY(-140%)] has-[:focus-visible]:[transform:none]",
      )}
    >
      <div className={row}>
        <Link
          className={cn(
            brandLink,
            island,
            "justify-self-start px-5",
            open && "border-transparent bg-transparent shadow-none",
          )}
          href="/"
          aria-label={`${SITE.brand}, ${SITE.tagline}, לדף הבית`}
        >
          <Logo />
        </Link>
        <nav className={cn(island, "nav-desktop relative tablet:hidden")} aria-label="ניווט ראשי">
          {tabs.map((n) => (
            <a
              key={n.href}
              href={href(n.href)}
              className={cn(tab, "relative z-1")}
              aria-current={home && active === n.href.slice(1) ? "true" : undefined}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3 justify-self-end tablet:hidden">
          {themed && <ThemePicker />}
          {talk && (
            <a className="btn btn-accent" href={href(talk.href)}>
              בואו נדבר
            </a>
          )}
        </div>
        <button
          ref={burger}
          type="button"
          className={cn(
            island,
            "burger hidden w-[54px] cursor-pointer place-content-center gap-[6px] p-0 tablet:grid",
            open && "bg-transparent shadow-none",
          )}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "סגירת התפריט" : "פתיחת התפריט"}
          onClick={() => setOpen((o) => !o)}
        >
          <span
            aria-hidden="true"
            className={cn(burgerLine, "bg-current", open && "[transform:translateY(4px)_rotate(45deg)]")}
          />
          <span
            aria-hidden="true"
            className={cn(burgerLine, "bg-current", open && "[transform:translateY(-4px)_rotate(-45deg)]")}
          />
        </button>
      </div>

      <MobileMenu open={open} menuRef={menu} nav={nav} other={other} href={href} onNav={onNav} themed={themed} />
    </header>
  );
}
