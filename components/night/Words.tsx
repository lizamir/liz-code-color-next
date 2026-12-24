import { TESTIMONIALS } from "@/content";
import { cn } from "@/lib/ui/cn";

/** Three real messages, in large type and a lot of air. A rest after the projects, so nothing moves. */
export default function Words() {
  return (
    <section
      data-hour="day"
      aria-labelledby="words-title"
      className="px-[clamp(18px,4vw,64px)] py-[clamp(90px,12vw,190px)]"
    >
      <h2
        id="words-title"
        className="mb-[clamp(36px,5vw,72px)] font-heading text-[length:clamp(1.8rem,2.6vw,2.5rem)] font-black"
      >
        מה כתבו לי
      </h2>
      <div className="grid grid-cols-12 gap-x-[3vw] gap-y-[clamp(56px,7vw,110px)] mobile:grid-cols-1">
        {TESTIMONIALS.map((t, i) => (
          <figure
            key={t.name}
            className={cn("m-0", ["col-span-full", "col-[1/7]", "col-[8/13]"][i], "mobile:col-auto")}
          >
            <blockquote
              className={cn(
                "m-0 font-heading font-black",
                i === 0
                  ? "max-w-[21em] text-[length:clamp(1.9rem,4.7vw,4.7rem)] leading-[1.22]"
                  : "text-[length:clamp(1.5rem,2.3vw,2.3rem)] leading-[1.3]",
              )}
            >
              {t.text}
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3.5 text-[1.15rem]">
              <i aria-hidden="true" className="block h-[31px] w-[22px] rounded-[26%/18%] bg-accent" />
              <span>
                <b>{t.name}</b>, {t.role}. {t.project}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
