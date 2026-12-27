import Image from "next/image";
import type { Project } from "@/content";
import { edge, giant, itemTitle, room } from "@/components/night/look";
import Sky from "@/components/night/Sky";
import { cn } from "@/lib/ui/cn";

/** The project's story after the intro: the approach, what was built, and screens when there are any.
 *  `case-block` stays as the hook for high-contrast mode. */
export default function CaseStory({ p }: { p: Project }) {
  return (
    <>
      <section data-hour="night" className={cn("case-block", room)} aria-labelledby="c-approach">
        <h2 id="c-approach" className={giant}>
          איך ניגשתי לזה.
        </h2>
        <ol className="m-0 mt-[clamp(40px,6vw,96px)] grid list-none gap-[clamp(32px,4vw,64px)] p-0">
          {p.approach.map((a, i) => (
            <li
              key={a}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-[clamp(20px,4vw,72px)] wide:even:ms-[16vw]"
            >
              <span
                data-in=""
                aria-hidden="true"
                className="climb grid w-[clamp(52px,6vw,92px)] place-items-center overflow-hidden"
              >
                <b className="block font-heading text-[length:clamp(3.2rem,6.2vw,5.8rem)] leading-[1.1] font-black text-accent">
                  {i + 1}
                </b>
              </span>
              <p className="max-w-[52ch] text-[length:clamp(1.15rem,1.7vw,1.6rem)] leading-[1.55]">{a}</p>
            </li>
          ))}
        </ol>
      </section>

      <Sky to="sunrise" start="#131217" end="#f5ebdc" />

      <section data-hour="mist" className={cn("case-block", room)} aria-labelledby="c-built">
        <h2 id="c-built" className={giant}>
          מה נבנה.
        </h2>
        <ul className="m-0 mt-[clamp(36px,5vw,80px)] grid list-none grid-cols-2 gap-x-[6vw] gap-y-[clamp(30px,4vw,60px)] p-0 mobile:grid-cols-1">
          {p.highlights.map((h) => (
            <li key={h.title} className="border-t-2 border-line pt-5">
              <div>
                <h3 className={itemTitle}>{h.title}</h3>
                <p className="mt-2.5 max-w-[44ch] text-[1.15rem] leading-[1.6] text-muted">{h.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {p.gallery && (
        <section
          data-hour="day"
          className={cn("case-block pt-[clamp(80px,11vw,168px)]", edge)}
          aria-labelledby="c-gallery"
        >
          <h2 id="c-gallery" className={giant}>
            מבפנים.
          </h2>
          {/* a wide screen, then a pair: the first image of every three takes the full row */}
          <div
            className={cn(
              "mt-[clamp(36px,5vw,80px)] grid items-start gap-[clamp(14px,2vw,32px)] mobile:grid-cols-1",
              // a phone screen next to a wide one: the columns follow the two ratios, so both end on one line
              p.gallery.some((g) => g.w < g.h) ? "grid-cols-[1.6fr_0.462fr]" : "grid-cols-2",
            )}
          >
            {p.gallery.map((g, i) => (
              <figure
                key={g.src}
                className={cn(
                  "m-0 overflow-hidden rounded-[22px] bg-card shadow-[0_0_0_1.5px_var(--line)]",
                  g.w < g.h
                    ? "mobile:max-w-[320px] mobile:justify-self-center"
                    : (i % 3 === 0 || (i === p.gallery!.length - 1 && i % 3 === 1)) && "col-span-full",
                )}
              >
                <Image
                  src={g.src}
                  alt={g.alt}
                  width={g.w}
                  height={g.h}
                  sizes="(max-width: 900px) 100vw, 92vw"
                  loading="lazy"
                  className={cn("block h-auto w-full", g.phone && "upto-640:hidden")}
                />
                {g.phone && (
                  <Image
                    src={g.phone.src}
                    alt={g.phone.alt ?? g.alt}
                    width={g.phone.w}
                    height={g.phone.h}
                    sizes="(max-width: 640px) 92vw, 1px"
                    loading="lazy"
                    className="hidden h-auto w-full upto-640:block"
                  />
                )}
              </figure>
            ))}
          </div>
          {p.galleryNote && <p className="mt-4 text-[1.05rem] text-muted">{p.galleryNote}</p>}
        </section>
      )}
    </>
  );
}
