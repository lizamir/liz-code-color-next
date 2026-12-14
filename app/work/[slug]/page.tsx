import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/motion/Reveal";
import ScrollProgress from "@/components/layout/ScrollProgress";
import { PROJECTS, SHOWCASE } from "@/content";
import CaseCta from "@/components/case-study/CaseCta";
import CaseDemo from "@/components/case-study/CaseDemo";
import CaseLive from "@/components/case-study/CaseLive";
import CaseIntro from "@/components/case-study/CaseIntro";
import CaseShowcase from "@/components/case-study/CaseShowcase";
import CaseStage from "@/components/case-study/CaseStage";
import ScrollFx from "@/components/motion/ScrollFx";
import CaseNext from "@/components/case-study/CaseNext";
import CaseStory from "@/components/case-study/CaseStory";
import CaseTech from "@/components/case-study/CaseTech";
import ContentEngine from "@/components/features/content-engine/ContentEngine";

type Props = { params: Promise<{ slug: string }> };

/** Every project gets its own static page. */
export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

/** Title, description and link preview of a project page. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.title}: ${p.kicker}`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}/` },
    openGraph: {
      title,
      description: p.summary,
      url: `/work/${p.slug}/`,
      images: [{ url: p.cover, width: 1600, height: 1000, alt: p.coverAlt }],
    },
  };
}

/** A project page: story first, technical details folded at the end. */
export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = PROJECTS[i];
  // "next project" walks the curated list (archived pages still link back into it)
  const list = SHOWCASE.includes(p) ? SHOWCASE : PROJECTS;
  const at = list.indexOf(p);
  const next = list[(at + 1) % list.length];
  const prev = list[(at - 1 + list.length) % list.length];
  // the story links up top; the code link sits with the technical details at the end
  const code = p.links.find((l) => l.href.includes("github.com"));
  const links = p.links.filter((l) => l !== code);
  // a project hosted on this site can run live inside its page
  const live = links.find((l) => l.href.startsWith("/demos/"));

  return (
    <>
      <ScrollProgress />
      <Header home={false} />
      <main id="main">
        <CaseStage p={p} />
        <div className="cs-sheet">
          <CaseIntro p={p} links={links} />
          {p.demo ? (
            <div className="container">
              <CaseDemo demo={p.demo} />
            </div>
          ) : null}
          <CaseShowcase p={p} />
          {live && <CaseLive href={live.href} title={p.title} />}

          <div className="container pb-10">
            <CaseStory p={p} />
            {p.showcase === "content-engine" && <ContentEngine />}
            <CaseTech stack={p.stack} code={code} />
          </div>

          <CaseNext prev={prev} next={next} />
        </div>

        <CaseCta />
      </main>
      <Footer home={false} />
      <Reveal />
      <ScrollFx />
    </>
  );
}
