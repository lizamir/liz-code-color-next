import type { Metadata, Viewport } from "next";
import { Gveret_Levin, IBM_Plex_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./styles/index.css";
import { SITE } from "@/content";
import { BOOT, JSON_LD } from "@/lib/siteHead";
import AccessibilityToolbar from "@/components/layout/AccessibilityToolbar";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Cursor from "@/components/motion/Cursor";
import PageWipe from "@/components/motion/PageWipe";

// Ribua, Liz's own typeface, carries the site: Ribua for headlines (ExtraBold, and Black for the words that
// matter) and Ribua Text for reading (Regular and Bold). IBM Plex Mono is the "code" voice of small labels.
// Gveret Levin is kept for one signature only: the word typed in the hero. next/font self-hosts and preloads them.
const ribua = localFont({
  variable: "--font-ribua",
  src: [
    { path: "./fonts/ribua/Ribua-ExtraBold.woff2", weight: "800" },
    { path: "./fonts/ribua/Ribua-Black.woff2", weight: "900" },
  ],
  display: "swap",
});
const ribuaText = localFont({
  variable: "--font-ribua-text",
  src: [
    { path: "./fonts/ribua/RibuaText-Regular.woff2", weight: "400" },
    { path: "./fonts/ribua/RibuaText-Bold.woff2", weight: "700" },
  ],
  display: "swap",
});
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});
const hand = Gveret_Levin({ variable: "--font-hand", subsets: ["hebrew", "latin"], weight: "400", display: "swap" });

const TITLE = "Liz Code & Color | אתרים, דפי נחיתה ואוטומציות לעסקים";
const DESCRIPTION =
  "ליז חג׳ג׳ בונה אתרים ודפי נחיתה שנראים כמו העסק שלכם, ומחברת אותם לוואטסאפ, ליומן ולעוזר דיגיטלי שעונה ללקוחות. ליווי אישי, מובייל ונגישות מההתחלה.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: "%s | Liz Code & Color" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  authors: [{ name: SITE.person, url: SITE.url }],
  keywords: [
    "בניית אתרים לעסקים",
    "דף נחיתה",
    "אתר תדמית",
    "אוטומציות לעסקים",
    "בוט וואטסאפ",
    "קביעת תורים",
    "מפתחת Full Stack",
  ],
  openGraph: {
    type: "website",
    locale: "he_IL",
    url: SITE.url,
    siteName: SITE.name,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-card.png",
        width: 1200,
        height: 630,
        alt: "כרטיס הביקור של ליז חג׳ג׳: מפתחת Full-Stack, יישום AI ואוטומציות",
      },
    ],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-card.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf9f4" },
    { media: "(prefers-color-scheme: dark)", color: "#121731" },
  ],
};

/** The page shell of every route: fonts, boot script, skip link and the site-wide tools. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="he"
      dir="rtl"
      data-mode="night"
      className={`${ribua.variable} ${ribuaText.variable} ${plexMono.variable} ${hand.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      </head>
      <body>
        <nav aria-label="דילוג לתוכן">
          <a className="skip-link" href="#main">
            דילוג לתוכן הראשי
          </a>
        </nav>
        <SmoothScroll />
        <Cursor />
        {children}
        <PageWipe />
        <AccessibilityToolbar />
      </body>
    </html>
  );
}
