import Image from "next/image";
import Link from "next/link";
import { PROJECTS, type Project } from "@/content";
import { giant, quietLink, room } from "@/components/night/look";
import { cn } from "@/lib/ui/cn";

// The three that say most to a team: a whole system, a pipeline of AI steps, and a brand site. The rest follow in rows.
const BIG = ["ganli", "content-engine", "adida"];
const big = BIG.map((slug) => PROJECTS.find((p) => p.slug === slug)!);
// everything but the lead project, plus the clinic's agent that the homepage shows
const rows = PROJECTS.filter((p) => !p.cv && !BIG.includes(p.slug) && (!p.archived || p.slug === "telegram-bot"));

const codeOf = (p: Project) => p.links.find((l) => l.href.includes("github.com"));

/** A project's name, one line per part, as a link that covers its whole block. */
function Name({ p, className, inline }: { p: Project; className: string; inline?: boolean }) {
  return (
    <h3
      dir={/[a-z]/i.test(p.title) ? "ltr" : "rtl"}
      className={cn("text-right font-heading leading-[1.08] font-black [text-wrap:balance]", className)}
    >
      <Link
        href={`/work/${p.slug}/`}
        data-title={p.title}
        className="decoration-[0.06em] underline-offset-[0.14em] group-hover/row:underline before:absolute before:inset-0"
      >
        {p.title.split(" · ").map((part) => (
          <span key={part} className={inline ? undefined : "block"}>
            {part}{" "}
          </span>
        ))}
      </Link>
    </h3>
  );
}

/** The visible way in (the name's link already covers the block), and the code when it is public. */
function Ways({ p, story }: { p: Project; story?: boolean }) {
  const code = codeOf(p);
  return (
    <div className="mt-2 flex flex-wrap gap-x-7 gap-y-1 empty:hidden">
      {story && (
        <span aria-hidden="true" className={quietLink}>
          איך זה נבנה
        </span>
      )}
      {code && (
        <a className={cn(quietLink, "relative z-1")} href={code.href} target="_blank" rel="noreferrer">
          לקוד<span className="sr-only"> של {p.title}</span>
        </a>
      )}
    </div>
  );
}

/** Every project: one across the page, two side by side at different heights, and the rest as short rows. */
export default function ProjectList() {
  return (
    <section id="dev-projects" data-hour="day" aria-labelledby="dev-projects-title" className={room}>
      <h2 id="dev-projects-title" className={giant}>
        עוד פרויקטים.
      </h2>
      <ul className="m-0 mt-[clamp(30px,4vw,64px)] grid list-none grid-cols-2 gap-x-[5vw] gap-y-[clamp(48px,6vw,96px)] p-0 mobile:grid-cols-1">
        {big.map((p, i) => (
          <li
            key={p.slug}
            className={cn(
              "group/row relative",
              i === 0 &&
                "col-span-full grid grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] items-end gap-x-[4vw] mobile:block",
              i === 2 && "wide:mt-[clamp(60px,9vw,150px)]",
            )}
          >
            <Image
              src={`/mock/${p.mock}-d.webp`}
              alt=""
              width={1440}
              height={900}
              sizes={i === 0 ? "(max-width: 900px) 92vw, 60vw" : "(max-width: 900px) 92vw, 44vw"}
              loading="lazy"
              className={cn(
                "block h-auto w-full rounded-[18px] shadow-[0_0_0_1.5px_var(--line)] [transition:translate_0.5s_var(--ease-out)] wide:group-hover/row:translate-y-[-8px]",
                i === 0 && "window-open wide:order-last",
              )}
            />
            <div className={i === 0 ? "mobile:mt-5" : "mt-5"}>
              <Name
                p={p}
                className={
                  i === 0 ? "text-[length:clamp(2.4rem,5.4vw,5.6rem)]" : "text-[length:clamp(1.65rem,3vw,3.1rem)]"
                }
              />
              <p className="mt-3 text-[1.2rem] leading-[1.45] font-bold">{p.kicker}</p>
              <p className="mt-1.5 text-[1.05rem] leading-[1.5] text-muted">
                <bdi dir="ltr">{p.stack.join(", ")}</bdi>
              </p>
              <Ways p={p} story />
            </div>
          </li>
        ))}
      </ul>
      <ul className="m-0 mt-[clamp(56px,7vw,110px)] grid list-none border-b-2 border-line p-0">
        {rows.map((p) => (
          <li
            key={p.slug}
            className="group/row relative grid grid-cols-[auto_minmax(0,1fr)_minmax(0,1.1fr)_auto] items-center gap-x-[clamp(14px,2vw,30px)] gap-y-1 border-t-2 border-line py-[clamp(16px,1.6vw,26px)] [transition:background_0.25s] hover:bg-paper-2 mobile:grid-cols-[auto_minmax(0,1fr)_auto]"
          >
            <i
              aria-hidden="true"
              className="block aspect-[0.7] w-[20px] rounded-[26%/18%] border-2 border-accent [transition:background_0.25s] group-hover/row:bg-accent"
            />
            <Name p={p} inline className="text-[length:clamp(1.3rem,1.9vw,1.9rem)]" />
            <div className="mobile:col-start-2 mobile:row-start-2">
              <p className="text-[1.1rem] leading-[1.45] font-bold">{p.kicker}</p>
              <p className="text-[1rem] leading-[1.5] text-muted">
                <bdi dir="ltr">{p.stack.join(", ")}</bdi>
              </p>
              <Ways p={p} />
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="26"
              height="26"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-accent-ink [transition:translate_0.25s_var(--ease-out)] mobile:col-start-3 mobile:row-span-2 mobile:row-start-1 wide:me-3 wide:group-hover/row:-translate-x-1.5"
            >
              <path d="M20 12H4m7-7-7 7 7 7" />
            </svg>
          </li>
        ))}
      </ul>
    </section>
  );
}
