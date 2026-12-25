import Image from "next/image";
import { DEV_SERVICES } from "@/content";
import { giant, itemTitle, room } from "@/components/night/look";
import { cn } from "@/lib/ui/cn";

/** How Liz works with a team: four strengths, each with what it means in practice. */
export default function HowIWork() {
  return (
    <section
      id="dev-services"
      data-hour="mist"
      aria-labelledby="dev-services-title"
      className={cn(room, "grid grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] gap-[5vw] mobile:grid-cols-1 mobile:gap-10")}
    >
      <h2 id="dev-services-title" className={cn(giant, "self-start wide:sticky wide:top-[110px]")}>
        מה אני מביאה לצוות.
      </h2>
      <ol className="m-0 grid list-none gap-[clamp(40px,4.6vw,76px)] p-0">
        {DEV_SERVICES.map((s) => (
          <li
            key={s.title}
            className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-start gap-x-[clamp(20px,2.6vw,44px)] mobile:grid-cols-1"
          >
            <div>
              <h3 className={itemTitle}>{s.title}</h3>
              <p className="mt-3 max-w-[54ch] text-[1.15rem] leading-[1.6] text-muted">{s.text}</p>
              <ul className="m-0 mt-4 grid list-none gap-2 p-0">
                {s.gets.map((g) => (
                  <li key={g} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-[1.1rem] font-bold">
                    <i
                      aria-hidden="true"
                      className="mt-[0.34em] block h-[0.95em] w-[0.67em] rounded-[26%/18%] bg-accent"
                    />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
            <figure className="m-0 mobile:order-first mobile:mb-5">
              <Image
                src={s.shot}
                alt={s.shotAlt}
                width={960}
                height={516}
                sizes="(max-width: 900px) 92vw, 31vw"
                className="block h-auto w-full rounded-[18px] shadow-[0_0_0_1.5px_var(--line)]"
              />
              {s.shotNote && <figcaption className="mt-2 text-[0.95rem] text-muted">{s.shotNote}</figcaption>}
            </figure>
          </li>
        ))}
      </ol>
    </section>
  );
}
