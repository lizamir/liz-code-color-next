import type { Metadata } from "next";
import { SITE } from "@/content";
import { intlPhone } from "@/lib/format";

// Runs before first paint: marks JS as on (so reveal animations may start hidden) and restores the
// visitor's day/night mode and accessibility choices, so nothing flashes.
export const BOOT = `(function(){var d=document.documentElement;try{d.classList.add('js');if(localStorage.getItem('liz-mode')==='day')delete d.dataset.mode;var s=JSON.parse(localStorage.getItem('liz-a11y')||'{}');if(s.size)d.dataset.size=s.size;if(s.contrast)d.classList.add('a11y-contrast');if(s.motion)d.classList.add('a11y-nomotion');if(s.links)d.classList.add('a11y-links');if(s.spacing)d.classList.add('a11y-spacing')}catch(e){d.classList.add('js')}})();`;

/** Who this site is about, for search engines (schema.org). */
export const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE.url}/#liz`,
      name: SITE.personEn,
      alternateName: SITE.person,
      jobTitle: "Full-Stack Developer, AI & Automation",
      url: SITE.url,
      email: `mailto:${SITE.email}`,
      telephone: intlPhone(SITE.phone),
      address: { "@type": "PostalAddress", addressCountry: "IL" },
      sameAs: [SITE.linkedin, SITE.github],
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "Supabase",
        "n8n",
        "AI agents",
        "Workato",
        "MuleSoft",
        "Web accessibility",
      ],
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "B.Sc. Electrical and Electronics Engineering",
      },
    },
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#business`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/icon.svg`,
      email: `mailto:${SITE.email}`,
      founder: { "@id": `${SITE.url}/#liz` },
      areaServed: "IL",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#site`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: "he",
      publisher: { "@id": `${SITE.url}/#liz` },
    },
  ],
};

const CARD = {
  url: "/og-card.png",
  width: 1200,
  height: 630,
  alt: "כרטיס הביקור של ליז חג׳ג׳: מפתחת Full-Stack, יישום AI ואוטומציות",
};

/** Title, description, canonical and link preview of an inner page. A page-level openGraph replaces the layout's
 *  whole object, so everything is repeated here. */
export function pageMeta(
  title: string,
  description: string,
  path: string,
  image: { url: string; width: number; height: number; alt: string } = CARD,
): Metadata {
  const shared = `${title} | ${SITE.person}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "he_IL",
      siteName: SITE.name,
      title: shared,
      description,
      url: path,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: shared, description, images: [image.url] },
  };
}
