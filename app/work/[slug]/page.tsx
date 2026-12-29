import type { Metadata } from "next";
import { pageMeta, projectLd } from "@/lib/siteHead";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Closing from "@/components/thread/Closing";
import WhatsAppFloat from "@/components/night/WhatsAppFloat";
import Reveal from "@/components/motion/Reveal";
import { PROJECTS, SHOWCASE } from "@/content";
import CaseDemo from "@/components/case-study/CaseDemo";
import CaseLive from "@/components/case-study/CaseLive";
import CaseIntro from "@/components/case-study/CaseIntro";
import CaseShowcase from "@/components/case-study/CaseShowcase";
import CaseStage from "@/components/case-study/CaseStage";
import ScrollFx from "@/components/motion/ScrollFx";
import CaseNext from "@/components/case-study/CaseNext";
import CaseStory from "@/components/case-study/CaseStory";
import CaseTech from "@/components/case-study/CaseTech";
import MagniaFlows from "@/components/case-study/MagniaFlows";
import MagniaRequest from "@/components/thread/MagniaRequest";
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
  return pageMeta(`${p.title}: ${p.kicker}`, p.meta ?? p.summary, `/work/${p.slug}/`, {
    url: p.cover,
    width: p.coverSize?.[0] ?? 1440,
    height: p.coverSize?.[1] ?? 900,
    alt: p.coverAlt,
  });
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectLd(p)) }} />
      <div data-hour="night">
        <Header home={false} themed={false} />
      </div>
      <main id="main">
        <CaseStage p={p} />
        <CaseIntro p={p} links={links} />
        {p.demo && <CaseDemo demo={p.demo} />}
        {p.showcase === "magnia" && <MagniaRequest />}
        <CaseShowcase p={p} />
        {live && <CaseLive href={live.href} title={p.title} mock={p.mock} />}
        {p.showcase === "magnia" && <MagniaFlows />}
        <CaseStory p={p} />
        {p.showcase === "content-engine" && (
          <div data-hour="day" className="flow-root pb-[clamp(60px,8vw,120px)]">
            <ContentEngine />
          </div>
        )}
        <CaseTech stack={p.stack} code={code} />
        <CaseNext prev={prev} next={next} />
      </main>
      <Closing base="/" />
      <WhatsAppFloat />
      <Reveal />
      <ScrollFx />
    </>
  );
}
