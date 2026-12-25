import Link from "next/link";
import { DEV_PROOF, SITE } from "@/content";
import { edge, quietLink, window_ } from "@/components/night/look";
import { cn } from "@/lib/ui/cn";

const APPROVAL =
  "הסוכן מוקד עוצר לפני שהוא קובע תור ושואל: לאשר? מתחת שני כפתורים, ״כן, לאשר״ ו״לא״. מתוך שיחה אמיתית שהוקלטה.";

/**
 * The recruiters' opening, exactly one screen: the name and the job, three facts as lit windows, and the proof beside
 * them: a real phone screen, at the moment the agent stops and asks. Phones show only that message, and short phones
 * leave the three facts to the resume, one tap away.
 */
export default function DevOpening() {
  return (
    <section
      data-hour="night"
      aria-labelledby="dev-title"
      className={cn(
        "grid min-h-svh grid-cols-[minmax(0,1fr)_auto] grid-rows-[1fr_auto] gap-x-[4vw] gap-y-[3svh] pt-[104px] pb-[4svh] mobile:grid-cols-[minmax(0,1fr)] mobile:grid-rows-[1fr_auto_auto] mobile:gap-y-[2.2svh] mobile:pt-[max(100px,5.9rem)] mobile:[@media(max-height:839px)_and_(orientation:portrait)]:pb-[66px]",
        edge,
      )}
    >
      <h1
        id="dev-title"
        className="self-center font-heading text-[length:min(5.7vw,16svh)] leading-[1.08] font-black mobile:text-[length:min(11.4vw,7svh)]"
      >
        <span className="block">{SITE.person}</span>{" "}
        <span className="block">
          מפתחת <span className="whitespace-nowrap text-lamp mobile:block">Full‑Stack</span>
        </span>
      </h1>
      <figure className="row-span-2 m-0 grid justify-items-center gap-3 self-center mobile:row-auto mobile:justify-items-start mobile:gap-2 wide:me-10 mobile:[@media(max-height:600px)]:hidden">
        <div className="rounded-[min(2.6vw,4.4svh)] bg-device p-[min(0.7vw,1.2svh)] shadow-[0_0_0_1.5px_var(--line),0_50px_80px_-30px_#000] mobile:rounded-[18px] mobile:p-0">
          {/* one <picture>, so a phone never downloads the desktop screen */}
          <picture>
            <source media="(max-width: 900px)" srcSet="/work/moked-approve-crop.webp" width={900} height={410} />
            <img
              src="/work/moked-approve.webp"
              alt={APPROVAL}
              width={900}
              height={1073}
              fetchPriority="high"
              className="block h-auto w-[min(23vw,38svh)] rounded-[min(2vw,3.4svh)] mobile:aspect-[900/410] mobile:h-[min(41.9vw,17svh)] mobile:w-auto mobile:rounded-[18px]"
            />
          </picture>
        </div>
        <figcaption className="max-w-[min(23vw,41svh)] text-center text-[0.95rem] leading-[1.4] text-muted mobile:max-w-none mobile:text-start mobile:text-[0.85rem]">
          מוקד, הסוכן שלי, בשיחה שהוקלטה. ״פרווה״ היא עסק בדוי.
        </figcaption>
      </figure>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-[3vw] gap-y-6 tablet:grid-cols-1 mobile:gap-y-[2svh]">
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
        <ul
          aria-label="בקצרה"
          className="m-0 flex list-none gap-[clamp(10px,1.2vw,18px)] p-0 mobile:mb-[42px] mobile:[@media(max-height:839px)]:hidden"
        >
          {DEV_PROOF.map((p, i) => (
            <li
              key={p.label}
              style={{ ["--i" as string]: i }}
              className={cn(
                "lights-on grid w-[min(8.4vw,15svh)] content-start justify-items-center gap-1 bg-lamp px-2 pt-[min(2.5vw,4.4svh)] text-center text-navy tablet:w-[min(12vw,17svh)] mobile:w-[min(25vw,12.6svh)] mobile:pt-[min(6.4vw,3.2svh)]",
                window_,
              )}
            >
              <b
                dir="ltr"
                className="font-heading text-[length:min(2.1vw,3.8svh)] leading-none font-black mobile:text-[length:min(6.4vw,3.8svh)]"
              >
                {p.value}
              </b>
              <span className="text-[length:min(0.9rem,2.2svh)] leading-[1.2] font-bold mobile:text-[length:min(0.82rem,1.7svh)]">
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
