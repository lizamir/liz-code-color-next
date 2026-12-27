import { TESTIMONIALS } from "@/content";
import { cn } from "@/lib/ui/cn";

/** What stands on each window's sill: a turntable, headphones, balloons. */
const SILL = [
  "M4 62h112v26H4zM60 20a44 15 0 1 0 .1 0zm0 11a10 3.500 0 1 1-.1 0zM96 6h5v34l-22 9-2-4 19-8z",
  "M60 6C30 6 16 28 16 52h10c0-21 12-36 34-36s34 15 34 36h10C104 28 90 6 60 6zM12 52h20v36H20a8 8 0 0 1-8-8zM88 52h20v28a8 8 0 0 1-8 8H88z",
  "M34 6c13 0 20 10 20 21S44 50 36 52l3 5h-3v31h-3V57h-4l3-5C24 50 14 38 14 27S21 6 34 6zM84 16c12 0 19 9 19 19S94 57 86 59l3 5h-3v24h-3V64h-4l3-5c-8-2-17-14-17-24s7-19 19-19z",
];

/** Three real messages, each in a window of the building. Its light goes on when the visitor gets to it. */
export default function Words() {
  return (
    <section
      data-hour="mist"
      aria-labelledby="words-title"
      className="px-[clamp(18px,4vw,64px)] py-[clamp(80px,10vw,150px)]"
    >
      <h2
        id="words-title"
        className="mb-[clamp(28px,3.6vw,56px)] font-heading text-[length:clamp(2.1rem,4.3vw,4.3rem)] leading-[1.12] font-black"
      >
        מה כתבו לי
      </h2>
      <div className="grid grid-cols-2 gap-[clamp(16px,2.4vw,40px)] mobile:grid-cols-1">
        {TESTIMONIALS.map((t, i) => (
          <figure key={t.name} data-in="" className={cn("word", i === 0 && "col-span-full")}>
            <blockquote
              className={cn(
                "m-0 font-heading font-black",
                i === 0
                  ? "max-w-[24em] text-[length:clamp(1.5rem,3.3vw,3.3rem)] leading-[1.25]"
                  : "text-[length:clamp(1.3rem,1.9vw,1.9rem)] leading-[1.35]",
              )}
            >
              {t.text}
            </blockquote>
            <figcaption className="word-by text-[1.15rem]">
              <span>
                <b>{t.name}</b>, {t.role}
                <span className="block">{t.project}</span>
              </span>
              <svg viewBox="0 0 120 88" aria-hidden="true" fillRule="evenodd">
                <path d={SILL[i]} />
              </svg>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
