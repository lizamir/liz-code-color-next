import Image from "next/image";
import Link from "next/link";
import { DEV_PROOF, SITE } from "@/content";
import Hang from "@/components/thread/Hang";
import { edge, mainButton, quietLink } from "@/components/night/look";
import { cn } from "@/lib/ui/cn";

const APPROVAL =
  "הסוכן מוקד עוצר לפני שהוא קובע תור ושואל: לאשר? מתחת שני כפתורים, ״כן, לאשר״ ו״לא״. מתוך שיחה אמיתית שהוקלטה.";

/**
 * The recruiters' opening, exactly one screen: the name and the job, three facts, and beside them the proof, two real
 * screens hanging on the thread: a system, and an agent at the moment it stops and asks. Phones show only that
 * message, and short phones leave the three facts to the resume, one tap away.
 */
export default function DevOpening() {
  return (
    <section data-hour="night" aria-labelledby="dev-title" className="wall overflow-clip">
      <Hang
        className={cn(
          "grid min-h-svh grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] items-center gap-x-[5vw] pt-[104px] pb-[4svh] mobile:grid-cols-[minmax(0,1fr)] mobile:grid-rows-[auto_auto] mobile:content-center mobile:gap-y-[3.4svh] mobile:pt-[max(92px,5.9rem)] mobile:pb-[66px]",
          edge,
        )}
      >
        <div className="relative z-1 mobile:order-last">
          <h1
            id="dev-title"
            className="font-heading text-[length:min(4.5vw,10svh)] leading-[1.12] font-extrabold mobile:text-[length:min(9.6vw,6svh)]"
          >
            <span className="block">{SITE.person}</span>{" "}
            <span className="block">
              מפתחת <span className="whitespace-nowrap">Full‑Stack</span>
            </span>
          </h1>
          <p className="mt-[2.6svh] max-w-[46ch] text-[length:clamp(1.05rem,1.4vw,1.35rem)] leading-[1.5] text-muted">
            מעל 4 שנות ניסיון בפיתוח מערכות, אינטגרציות ואתרים. היום אני בונה ב‑React, Next.js ו‑TypeScript, ומיישמת
            סוכני AI ואוטומציות. פתוחה למשרה ולשילוב בצוותים.
          </p>
          <div className="mt-[3svh] flex flex-wrap items-center gap-x-7 gap-y-2">
            <Link className={mainButton} href="/resume/">
              קורות חיים
            </Link>
            <a className={quietLink} href={SITE.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className={quietLink} href={SITE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
          <div className="mt-[5svh]">
            <ul
              aria-label="בקצרה"
              className="m-0 flex list-none gap-[clamp(18px,2.4vw,40px)] p-0 mobile:[@media(max-height:839px)]:hidden"
            >
              {DEV_PROOF.map((p) => (
                <li key={p.label} className="grid content-start gap-1.5 border-t border-line pt-3 mobile:flex-1">
                  <b
                    dir="ltr"
                    className="text-end font-heading text-[length:min(1.9rem,3.8svh)] leading-none text-accent-ink mobile:text-[length:min(6.4vw,3.8svh)]"
                  >
                    {p.value}
                  </b>
                  <span className="max-w-[9em] text-[length:min(0.9rem,2.2svh)] leading-[1.3] text-muted mobile:text-[length:min(0.82rem,1.7svh)]">
                    {p.unit && `${p.unit}, `}
                    {p.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <figure className="m-0 mobile:[@media(max-height:600px)]:hidden">
          <div className="flex items-start justify-center gap-[1.6vw] pt-[70px] mobile:block mobile:pt-[34px]">
            <div
              data-hang="0.12,0.88"
              data-hang-y="0"
              data-drop="64"
              className="rounded-[min(2.6vw,4.4svh)] bg-device p-[min(0.7vw,1.2svh)] shadow-[0_0_0_1.5px_var(--line),0_50px_60px_-30px_#000] mobile:w-fit mobile:rounded-[18px] mobile:p-0"
            >
              {/* one <picture>, so a phone never downloads the desktop screen */}
              <picture>
                <source media="(max-width: 900px)" srcSet="/work/moked-approve-crop.webp" width={900} height={410} />
                <img
                  src="/work/moked-approve.webp"
                  alt={APPROVAL}
                  width={900}
                  height={1073}
                  draggable={false}
                  fetchPriority="high"
                  className="block h-auto w-[min(19vw,36svh)] max-w-none rounded-[min(2vw,3.4svh)] mobile:aspect-[900/410] mobile:h-[min(38vw,17svh)] mobile:w-auto mobile:rounded-[18px]"
                />
              </picture>
            </div>
            <div
              data-hang="0.1,0.9"
              data-hang-y="0"
              data-drop="120"
              className="mt-[56px] rounded-[14px] bg-device p-[8px] shadow-[0_0_0_1.5px_var(--line),0_50px_60px_-30px_#000] mobile:hidden"
            >
              <Image
                src="/mock/ganli-d.webp"
                alt="אתר המשפחתון גנלי, שבניתי יחד עם מערכת הניהול שלו."
                width={1440}
                height={900}
                sizes="(max-width: 900px) 1px, 28vw"
                draggable={false}
                className="block h-auto w-[min(24vw,48svh)] max-w-none rounded-[8px]"
              />
            </div>
          </div>
          <figcaption className="mt-[3svh] text-center text-[0.95rem] leading-[1.4] text-muted mobile:mt-2 mobile:text-start mobile:text-[0.85rem]">
            מוקד, הסוכן שלי, בשיחה שהוקלטה. ״פרווה״ היא עסק בדוי.
            <span className="mobile:hidden"> לידו: האתר של גנלי.</span>
          </figcaption>
        </figure>
      </Hang>
    </section>
  );
}
