import Image from "next/image";
import type { Project } from "@/content";
import { cn } from "@/lib/ui/cn";

// `case-block` stays as the hook for high-contrast mode.
const block =
  "case-block reveal grid grid-cols-[220px_1fr] gap-10 border-t border-t-line py-[50px] mobile:grid-cols-[1fr] mobile:gap-[18px] mobile:py-9";
const heading =
  "flex [align-self:start] items-baseline gap-3 [font:800_1.5rem/1.1_var(--font-display)] tracking-[-0.03em]";
const headingNo = "[font:900_0.9rem_var(--font-display)] tracking-[0.1em] text-accent-ink [direction:ltr]";

/** The project's story after the intro: the approach, what was built, and screens when there are any. */
export default function CaseStory({ p }: { p: Project }) {
  return (
    <>
      <section className={block} aria-labelledby="c-approach">
        <h2 id="c-approach" className={heading}>
          <span className={headingNo}>01</span> הגישה
        </h2>
        <ol className="grid list-none gap-[14px] p-0 [counter-reset:a]">
          {p.approach.map((a) => (
            <li
              key={a}
              className="relative rounded-[22px] bg-paper-2 py-5 ps-[74px] pe-6 text-[1.1rem] [counter-increment:a] before:absolute before:start-[22px] before:top-[14px] before:text-accent-ink before:content-[counter(a)] before:[font:900_2rem/1_var(--font-display)]"
            >
              {a}
            </li>
          ))}
        </ol>
      </section>

      <section className={block} aria-labelledby="c-built">
        <h2 id="c-built" className={heading}>
          <span className={headingNo}>02</span> מה נבנה
        </h2>
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-3 p-0">
          {p.highlights.map((h) => (
            <li key={h.title} className="flex items-start gap-3.5 rounded-[18px] bg-paper-2 px-5 py-[18px]">
              <span
                className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-accent text-on-accent"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.6">
                  <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div className="grid gap-1 text-right">
                <h3 className="text-[1.08rem] leading-snug tracking-[-0.02em]">{h.title}</h3>
                <p className="text-[0.98rem] leading-normal text-muted">{h.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {p.gallery && (
        <section className={block} aria-labelledby="c-gallery">
          <h2 id="c-gallery" className={heading}>
            <span className={headingNo}>03</span> מבפנים
          </h2>
          <div className="grid grid-cols-[1fr_1fr] [align-items:start] gap-[18px] mobile:grid-cols-[1fr]">
            {p.gallery.map((g) => (
              <figure
                key={g.src}
                className={cn(
                  "m-0 overflow-hidden rounded-[22px] border border-line bg-card [&_img]:block [&_img]:h-auto [&_img]:w-full",
                  g.w < g.h &&
                    "[grid-column:1] [grid-row:span_2] max-w-[340px] justify-self-center mobile:[grid-row:auto] mobile:max-w-[300px]",
                )}
              >
                <Image
                  src={g.src}
                  alt={g.alt}
                  width={g.w}
                  height={g.h}
                  sizes="(max-width: 900px) 100vw, 50vw"
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
