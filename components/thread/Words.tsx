import { TESTIMONIALS } from "@/content";
import Hang from "@/components/thread/Hang";
import { cn } from "@/lib/ui/cn";

const PLACE = [
  { drop: 54, className: "wide:w-[42%]" },
  { drop: 104, className: "wide:w-[27%] wide:mt-[50px] mobile:self-end" },
  { drop: 70, className: "wide:w-[27%] wide:mt-[16px]" },
];

/** Three real messages, each on an old paper tag that hangs on the thread. */
export default function Words() {
  return (
    <section data-hour="dusk" aria-labelledby="words-title" className="wall overflow-clip py-[clamp(80px,10vw,150px)]">
      <h2
        id="words-title"
        className="px-[clamp(18px,4vw,64px)] font-heading text-[length:clamp(1.6rem,2.8vw,3rem)] leading-[1.12] font-black"
      >
        מה כתבו לי
      </h2>
      <Hang className="flex items-start justify-between gap-[2%] px-[clamp(18px,4vw,64px)] pt-[120px] mobile:flex-col mobile:gap-[74px] mobile:pt-[84px]">
        {TESTIMONIALS.map((t, i) => (
          <figure
            key={t.name}
            data-hang="0.5"
            data-hang-y="0.12"
            data-drop={PLACE[i].drop}
            className={cn("tag mobile:w-[88%]", PLACE[i].className)}
          >
            <blockquote
              className={cn(
                "m-0 font-heading leading-[1.35] font-black [text-wrap:pretty]",
                i === 0
                  ? "text-[length:clamp(1.15rem,1.75vw,1.8rem)]"
                  : "text-[length:clamp(1.02rem,1.15vw,1.2rem)] mobile:text-[1.12rem]",
              )}
            >
              {t.text}
            </blockquote>
            <figcaption className="mt-4 text-[1.05rem] leading-[1.4]">
              <b>{t.name}</b>, {t.role}
              <span className="block">{t.project}</span>
            </figcaption>
          </figure>
        ))}
      </Hang>
    </section>
  );
}
