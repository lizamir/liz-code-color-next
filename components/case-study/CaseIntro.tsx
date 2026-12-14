import type { Project } from "@/content";
import Arrow from "@/components/ui/Arrow";
import { cn } from "@/lib/ui/cn";

/** Right under the stage: what the project is in a few lines, and the way to the live work. */
export default function CaseIntro({ p, links }: { p: Project; links: Project["links"] }) {
  return (
    <section className="ci container" aria-labelledby="ci-title">
      <div className="ci-head">
        <h2 id="ci-title" className="title">
          על <em>הפרויקט</em>
        </h2>
        {links.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-3">
            {links.map((l, k) => (
              <a
                key={l.href}
                className={cn("btn", k === 0 ? "btn-accent" : "btn-ghost")}
                href={l.href}
                {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                <span>
                  {l.label} <Arrow dir={l.external ? "out" : "left"} />
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
      <div className="ci-text">
        <p className="ci-lead">{p.summary}</p>
        <p className="text-muted">{p.challenge}</p>
      </div>
    </section>
  );
}
