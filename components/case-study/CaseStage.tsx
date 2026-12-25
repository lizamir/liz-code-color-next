import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content";
import Arrow from "@/components/ui/Arrow";
import { screenOf } from "@/lib/projectScreens";

// Five columns of screens on a tilted table: phones and desktops in turn, three to a column.
const COLUMNS = ["m", "d", "m", "d", "m"] as const;

/**
 * The top of a project page: the project's own screens laid out on a tilted table that fills the screen,
 * a dark veil, and the name over it. Scrolling pushes the camera into the table (`--p` from lib/scroll-fx/scrub).
 */
export default function CaseStage({ p }: { p: Project }) {
  // the name in two weights: light first part, bold rest ("GLOW" STUDIO, "MAAGAL" · STUDIO)
  const parts = p.title.includes(" · ") ? p.title.split(" · ") : p.title.split(" ");
  const [first, ...rest] = parts;
  const latin = /[a-z]/i.test(p.title);
  return (
    <section className="cs-stage" data-hour="night" data-scrub="0 0" data-scrub-rest="0" aria-labelledby="cs-title">
      <div className="cs-field" aria-hidden="true">
        <div className="cs-plane">
          {COLUMNS.map((kind, c) => (
            <div key={c} className={`cs-col cs-col-${kind}`} style={{ "--c": c } as React.CSSProperties}>
              {[0, 1, 2].map((r) => (
                <div key={r} className={`cs-screen cs-screen-${kind}`}>
                  <Image
                    src={screenOf(p, kind, c + r)}
                    alt=""
                    width={kind === "d" ? 1440 : 560}
                    height={kind === "d" ? 900 : 1212}
                    sizes={kind === "d" ? "30vw" : "14vw"}
                    priority={c < 3 && r < 2}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="cs-veil" aria-hidden="true" />

      <div className="cs-copy">
        <Link className="cs-back" href="/#work">
          <Arrow dir="right" size={16} /> כל העבודות
        </Link>
        <h1 id="cs-title" className="cs-title" dir={latin ? "ltr" : "rtl"} aria-label={p.title}>
          <span>{first}</span> {rest.length > 0 && <b>{rest.join(" ")}</b>}
        </h1>
        <p className="cs-kicker">{p.kicker}</p>
      </div>

      <dl className="cs-meta">
        <div>
          <dt>תפקיד</dt>
          <dd>{p.role.join(", ")}</dd>
        </div>
        <div>
          <dt>כלים</dt>
          <dd dir="ltr">{p.stack.slice(0, 4).join(", ")}</dd>
        </div>
        <div>
          <dt>שנה</dt>
          <dd>{p.year}</dd>
        </div>
      </dl>
    </section>
  );
}
