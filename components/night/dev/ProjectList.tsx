import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/content";
import { giant, quietLink, room } from "@/components/night/look";
import { cn } from "@/lib/ui/cn";

// everything but the lead project, plus the clinic's agent that the homepage shows
const LIST = PROJECTS.filter((p) => !p.cv && (!p.archived || p.slug === "telegram-bot"));

/** Every project in a row: the name, what it is, what it is built with, the case page and the code. */
export default function ProjectList() {
  return (
    <section id="dev-projects" data-hour="day" aria-labelledby="dev-projects-title" className={room}>
      <h2 id="dev-projects-title" className={giant}>
        עוד פרויקטים.
      </h2>
      <ul className="m-0 mt-[clamp(30px,4vw,64px)] grid list-none p-0">
        {LIST.map((p) => {
          const code = p.links.find((l) => l.href.includes("github.com"));
          return (
            <li
              key={p.slug}
              className="group/row relative grid grid-cols-[minmax(0,1fr)_clamp(200px,24vw,400px)] items-center gap-x-[5vw] gap-y-5 border-t-2 border-line py-[clamp(24px,2.6vw,44px)] [transition:background_0.25s] hover:bg-paper-2 mobile:grid-cols-1"
            >
              <div>
                <h3
                  dir={/[a-z]/i.test(p.title) ? "ltr" : "rtl"}
                  className="text-right font-heading text-[length:clamp(1.65rem,3.3vw,3.4rem)] leading-[1.08] font-black [text-wrap:balance]"
                >
                  <Link
                    href={`/work/${p.slug}/`}
                    data-title={p.title}
                    className="decoration-[0.06em] underline-offset-[0.14em] group-hover/row:underline before:absolute before:inset-0"
                  >
                    {p.title.split(" · ").map((part) => (
                      <span key={part} className="block">
                        {part}{" "}
                      </span>
                    ))}
                  </Link>
                </h3>
                <p className="mt-3 text-[1.2rem] leading-[1.45] font-bold">{p.kicker}</p>
                <p className="mt-1.5 text-[1.05rem] leading-[1.5] text-muted">
                  <bdi dir="ltr">{p.stack.join(", ")}</bdi>
                </p>
                {code && (
                  <a className={cn(quietLink, "relative z-1 mt-2")} href={code.href} target="_blank" rel="noreferrer">
                    לקוד<span className="sr-only"> של {p.title}</span>
                  </a>
                )}
              </div>
              <Image
                src={`/mock/${p.mock}-d.webp`}
                alt=""
                width={1440}
                height={900}
                sizes="(max-width: 900px) 92vw, 400px"
                loading="lazy"
                className="block h-auto w-full rounded-[14px] shadow-[0_0_0_1.5px_var(--line)] [transition:translate_0.5s_var(--ease-out)] mobile:order-first wide:group-hover/row:translate-x-[10px]"
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
