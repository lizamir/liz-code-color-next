import type { Project } from "@/content";
import { giant, mainButton, quietLink, room, window_ } from "@/components/night/look";
import { cn } from "@/lib/ui/cn";

/** Right under the stage: what the project is in a few lines, and the way to the live work. */
export default function CaseIntro({ p, links }: { p: Project; links: Project["links"] }) {
  return (
    <section
      data-hour="day"
      aria-labelledby="ci-title"
      className={cn(room, "grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-x-[5vw] gap-y-10 mobile:grid-cols-1")}
    >
      <h2 id="ci-title" className={giant}>
        הסיפור בקצרה.
      </h2>
      <div className="self-end">
        <p className="text-[length:clamp(1.35rem,2.1vw,2rem)] leading-[1.45] font-bold">{p.summary}</p>
        <p className="mt-6 max-w-[58ch] text-[1.15rem] leading-[1.65] text-muted">{p.challenge}</p>
        {p.soon && (
          <p className="mt-8 flex items-center gap-3 text-[1.15rem] font-bold">
            <i aria-hidden="true" className={cn("block w-[20px] bg-lamp", window_)} />
            {p.soon}
          </p>
        )}
        {links.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            {links.map((l, k) => (
              <a
                key={l.href}
                className={k === 0 ? mainButton : quietLink}
                href={l.href}
                {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
