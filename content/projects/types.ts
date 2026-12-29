// The shape of a project and its categories.

export type Category = "web" | "ai" | "brand";

export type Project = {
  slug: string;
  /** a short description for search results, when the summary is too long for one (155 characters) */
  meta?: string;
  mock: string; // base name of /public/mock/<mock>-d.webp and -m.webp (desktop and phone screenshots)
  /** More real screens (16:10 desktop, 560×1212 phone), so the page does not repeat the two above. */
  screens?: { d?: string[]; m?: string[] };
  no: string;
  title: string;
  kicker: string;
  summary: string; // one sentence for the card
  categories: Category[];
  year: string;
  role: string[];
  stack: string[];
  cover: string; // screenshot in /public/work
  coverAlt: string;
  /** Real pixel size of the cover, when it is not 1440x900. */
  coverSize?: [number, number];
  tone: "violet" | "pink" | "lime" | "teal" | "sun";
  featured?: boolean;
  /** Kept for the CV and its own page, but left out of the public work list. */
  archived?: boolean;
  /** shown instead of a live link while the site waits for launch */
  soon?: string;
  links: { href: string; label: string; external?: boolean }[];
  challenge: string;
  approach: string[];
  highlights: { title: string; text: string }[];
  /** Said under the gallery, e.g. that the data on the screens is made up. */
  galleryNote?: string;
  /** `phone` is a readable picture of the same screen for narrow displays. */
  gallery?: {
    src: string;
    alt: string;
    w: number;
    h: number;
    phone?: { src: string; alt?: string; w: number; h: number };
  }[];
  /** A recorded demo shown at the top of the project page instead of the device mockup. */
  demo?: {
    chat: { src: string; still: string; w: number; h: number };
    src: string;
    still: string;
    alt: string;
    w: number;
    h: number;
    href: string;
    caption: string;
    sides: string;
  };
  /** A project-specific section on its page (components/features/<showcase>). */
  showcase?: "content-engine" | "magnia";
  /** When set, the project opens the CV as a highlighted lead project. */
  cv?: { headline: string; bullets: string[] };
};
