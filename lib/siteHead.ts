import type { Metadata } from "next";
import { SITE } from "@/content";
import type { Project } from "@/content/projects/types";
import { intlPhone } from "@/lib/format";

/** The site prints a hyphen that does not break the line (U+2011). Search engines get the plain one people type. */
const plain = (s: string) => s.replaceAll("\u2011", "-");

// Runs before first paint: marks JS as on (so reveal animations may start hidden) and restores the
// visitor's day/night mode and accessibility choices, so nothing flashes.
// It also plays the opening (NightLoader) once per visit, and lets a click or a key skip it.
export const BOOT = `(function(){var d=document.documentElement;try{d.classList.add('js');if(localStorage.getItem('liz-mode')==='day')delete d.dataset.mode;var s=JSON.parse(localStorage.getItem('liz-a11y')||'{}');if(s.size)d.dataset.size=s.size;if(s.contrast)d.classList.add('a11y-contrast');if(s.motion)d.classList.add('a11y-nomotion');if(s.links)d.classList.add('a11y-links');if(s.spacing)d.classList.add('a11y-spacing');var off=function(){d.dataset.intro='off'};if(sessionStorage.getItem('liz-intro'))off();else{sessionStorage.setItem('liz-intro','1');setTimeout(off,4600);addEventListener('click',off,{once:true});addEventListener('keydown',off,{once:true})}}catch(e){d.classList.add('js')}})();`;

/** The picture of a shared link. */
export const CARD = {
  url: "/og-liz-sunrise.jpg",
  width: 1200,
  height: 630,
  alt: "ליז חג׳ג׳ בחלון מואר בלילה, ולידה הלוגו: אתרים וסוכני AI לעסקים שחיים מתורים",
};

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
      alternateName: SITE.person,
      description: "אתרים, סוכני AI, אוטומציות ומערכות לעסקים קטנים שעובדים עם תורים.",
      url: SITE.url,
      logo: `${SITE.url}/icon.svg`,
      image: `${SITE.url}${CARD.url}`,
      email: `mailto:${SITE.email}`,
      telephone: intlPhone(SITE.phone),
      sameAs: [SITE.linkedin, SITE.github],
      founder: { "@id": `${SITE.url}/#liz` },
      areaServed: "IL",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#site`,
      url: SITE.url,
      name: SITE.name,
      alternateName: [SITE.person, SITE.personEn],
      inLanguage: "he",
      publisher: { "@id": `${SITE.url}/#liz` },
    },
  ],
};

/** The CV page is a profile of the same person. */
export const PROFILE_LD = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE.url}/resume/`,
  inLanguage: "he",
  mainEntity: { "@id": `${SITE.url}/#liz` },
};

/** A project page: a work made by Liz, and its place in the site. */
export function projectLd(p: Project) {
  const url = `${SITE.url}/work/${p.slug}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: p.title,
        description: plain(p.meta ?? p.summary),
        url,
        image: `${SITE.url}${p.cover}`,
        inLanguage: "he",
        creator: { "@id": `${SITE.url}/#liz` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE.person, item: `${SITE.url}/` },
          { "@type": "ListItem", position: 2, name: p.title, item: url },
        ],
      },
    ],
  };
}

/** Title, description, canonical and link preview of an inner page. A page-level openGraph replaces the layout's
 *  whole object, so everything is repeated here. */
export function pageMeta(
  title: string,
  description: string,
  path: string,
  image: { url: string; width: number; height: number; alt: string } = CARD,
): Metadata {
  title = plain(title);
  description = plain(description);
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
