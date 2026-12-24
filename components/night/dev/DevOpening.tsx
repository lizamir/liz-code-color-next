import Link from "next/link";
import { DEV_PROOF, SITE } from "@/content";
import { edge, quietLink, window_ } from "@/components/night/look";
import { cn } from "@/lib/ui/cn";

/** The recruiters' opening, exactly one screen: the name and the job at full width, three facts as lit windows. */
export default function DevOpening() {
  return (
    <section
      data-hour="night"
      aria-labelledby="dev-title"
      className={cn("grid min-h-svh grid-rows-[1fr_auto] gap-[3svh] pt-[104px] pb-[4svh] mobile:pt-[92px]", edge)}
    >
      <h1
        id="dev-title"
        className="self-center font-heading text-[length:min(6.9vw,19svh)] leading-[1.08] font-black mobile:text-[length:min(12.4vw,9.6svh)]"
      >
        <span className="block">{SITE.person}</span>{" "}
        <span className="block">
          מפתחת <span className="whitespace-nowrap text-lamp mobile:block">Full‑Stack</span>
        </span>
      </h1>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-[5vw] gap-y-6 mobile:grid-cols-1">
        <div>
          <p className="max-w-[56ch] text-[length:clamp(1.05rem,1.4vw,1.35rem)] leading-[1.5] text-muted">
            מעל 4 שנות ניסיון בפיתוח מערכות, אינטגרציות ואתרים. היום אני בונה ב‑React, Next.js ו‑TypeScript, ומיישמת
            סוכני AI ואוטומציות. פתוחה למשרה ולשילוב בצוותים.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
            <Link className="btn rounded-[12px] bg-lamp text-navy" href="/resume/">
              קורות חיים
            </Link>
            <a className={quietLink} href={SITE.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className={quietLink} href={SITE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
        <ul aria-label="בקצרה" className="m-0 flex list-none gap-[clamp(10px,1.2vw,18px)] p-0 mobile:mb-12 wide:me-10">
          {DEV_PROOF.map((p, i) => (
            <li
              key={p.label}
              style={{ ["--i" as string]: i }}
              className={cn(
                "lights-on grid w-[min(11vw,19svh)] content-start justify-items-center gap-1 bg-lamp px-2 pt-[min(3.6vw,6.2svh)] text-center text-navy mobile:w-[min(26vw,15svh)] mobile:pt-[min(8vw,4.6svh)]",
                window_,
              )}
            >
              <b
                dir="ltr"
                className="font-heading text-[length:min(2.9vw,5svh)] leading-none font-black mobile:text-[length:min(6.4vw,3.8svh)]"
              >
                {p.value}
              </b>
              <span className="text-[length:min(0.95rem,2.4svh)] leading-[1.2] font-bold mobile:text-[length:min(0.82rem,1.7svh)]">
                {p.unit && `${p.unit}, `}
                {p.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
