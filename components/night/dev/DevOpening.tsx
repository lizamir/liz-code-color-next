import Link from "next/link";
import { DEV_PROOF, SITE } from "@/content";
import Window from "@/components/night/Window";
import { edge, quietLink } from "@/components/night/look";
import { cn } from "@/lib/ui/cn";

const APPROVAL =
  "הסוכן מוקד עוצר לפני שהוא קובע תור ושואל: לאשר? מתחת שני כפתורים, ״כן, לאשר״ ו״לא״. מתוך שיחה אמיתית שהוקלטה.";

/** Two floors of the building between the name and the details. The lit ones, and the room behind each. */
const FLOORS = 18;
const LIT: Record<number, number> = { 2: 2, 7: 6, 10: 4, 14: 3 };

/**
 * The recruiters' opening, exactly one screen: the name and the job, three facts, and the proof beside
 * them: a real phone screen, at the moment the agent stops and asks. Phones show only that message, and short phones
 * leave the three facts to the resume, one tap away.
 */
export default function DevOpening() {
  return (
    <section
      data-hour="night"
      aria-labelledby="dev-title"
      className={cn(
        "grid min-h-svh grid-cols-[minmax(0,1fr)_auto] grid-rows-[auto_minmax(0,1fr)_auto] gap-x-[4vw] gap-y-[3svh] pt-[104px] pb-[4svh] mobile:grid-cols-[minmax(0,1fr)] mobile:grid-rows-[1fr_auto_auto] mobile:gap-y-[2.2svh] mobile:pt-[max(100px,5.9rem)] mobile:[@media(max-height:839px)_and_(orientation:portrait)]:pb-[66px]",
        edge,
      )}
    >
      <h1
        id="dev-title"
        className="font-heading text-[length:min(5.7vw,16svh)] leading-[1.08] font-black mobile:self-center mobile:text-[length:min(11.4vw,7svh)]"
      >
        <span className="block">{SITE.person}</span>{" "}
        <span className="block">
          מפתחת <span className="whitespace-nowrap text-lamp mobile:block">Full‑Stack</span>
        </span>
      </h1>
      <div
        aria-hidden="true"
        className="col-start-1 row-start-2 grid min-h-0 grid-cols-9 grid-rows-2 gap-[clamp(6px,0.8vw,14px)] mobile:hidden"
      >
        {Array.from({ length: FLOORS }, (_, i) => (
          <Window key={i} room={LIT[i] ?? i * 5 + 2} on={i in LIT} />
        ))}
      </div>
      <figure className="row-span-3 m-0 grid justify-items-center gap-3 self-center mobile:row-auto mobile:justify-items-start mobile:gap-2 wide:me-10 mobile:[@media(max-height:600px)]:hidden">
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
          {DEV_PROOF.map((p) => (
            <li
              key={p.label}
              className={cn(
                "grid content-start gap-1 ps-[clamp(10px,1vw,16px)] [border-inline-start:2px_solid_var(--line)] mobile:w-[27vw]",
              )}
            >
              <b
                dir="ltr"
                className="text-end font-heading text-[length:min(2.1vw,3.8svh)] leading-none font-black text-lamp mobile:text-[length:min(6.4vw,3.8svh)]"
              >
                {p.value}
              </b>
              <span className="max-w-[9em] text-[length:min(0.9rem,2.2svh)] leading-[1.25] font-bold mobile:text-[length:min(0.82rem,1.7svh)]">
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
