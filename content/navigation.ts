// Menus of the two halves of the site.

export type NavItem = { href: string; label: string };

/** The business site (home page). */
export const NAV: NavItem[] = [
  { href: "#services", label: "שירותים" },
  { href: "#work", label: "עבודות" },
  { href: "#process", label: "תהליך" },
  { href: "#faq", label: "שאלות" },
  { href: "#contact", label: "בואו נדבר" },
];

/** The technical page for recruiters and dev teams (/dev/). */
export const DEV_NAV: NavItem[] = [
  { href: "#dev-lead", label: "מוקד" },
  { href: "#dev-projects", label: "פרויקטים" },
  { href: "#experience", label: "ניסיון" },
  { href: "#stack", label: "כלים" },
  { href: "#contact", label: "קשר" },
];
