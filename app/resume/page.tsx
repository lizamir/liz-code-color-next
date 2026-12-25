import type { Metadata } from "next";
import { quietLink } from "@/components/night/look";
import Link from "next/link";
import PrintButton from "@/components/ui/PrintButton";
import ResumeExperience from "@/components/resume/ResumeExperience";
import ResumeFeatured from "@/components/resume/ResumeFeatured";
import ResumeHead from "@/components/resume/ResumeHead";
import ResumeProjects from "@/components/resume/ResumeProjects";
import { PROFILE_LD, pageMeta } from "@/lib/siteHead";

export const metadata: Metadata = pageMeta(
  "קורות חיים",
  "קורות החיים של ליז חג׳ג׳: מפתחת Full‑Stack, יישום AI ואוטומציות.",
  "/resume/",
);

/** A résumé that prints well (the Print button, or Cmd/Ctrl+P, saves it as a PDF). */
export default function CV() {
  return (
    <div data-hour="night" className="min-h-[100vh] [padding:24px_16px_80px] print:bg-white print:p-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PROFILE_LD) }} />
      <nav
        className="mx-auto mb-[18px] flex max-w-[860px] flex-wrap justify-between gap-3 print:hidden"
        aria-label="פעולות"
      >
        <Link className={quietLink} href="/dev/">
          חזרה לעמוד המקצועי
        </Link>
        <PrintButton />
      </nav>

      {/* `cv` keeps the day colors in night mode (tokens file): the CV is a printable sheet. */}
      <main
        id="main"
        data-hour="day"
        className="cv mx-auto grid max-w-[860px] grid-cols-[minmax(0,1fr)] gap-7 rounded-[28px] [padding:54px_58px] text-[1.02rem] leading-[1.6] wrap-break-word shadow-[0_30px_70px_-40px_rgba(16,16,16,0.6)] print:max-w-none print:gap-[12px] print:rounded-none print:p-0 print:text-[10pt] print:leading-[1.4] print:[box-shadow:none] mobile:[padding:28px_20px] [&_h2]:mb-3 [&_h2]:text-accent-ink [&_h2]:[font:900_1.5rem/1.2_var(--font-head)] print:[&_h2]:mb-1.5 print:[&_h2]:[break-after:avoid] print:[&_h2]:text-[13pt]"
      >
        <ResumeHead />
        <ResumeFeatured />
        <ResumeExperience />
        <ResumeProjects />
      </main>
      <footer className="mt-6 text-center print:hidden">
        <Link className={quietLink} href="/accessibility/">
          הצהרת נגישות
        </Link>
      </footer>
    </div>
  );
}
