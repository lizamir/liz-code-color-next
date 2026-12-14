import Image from "next/image";
import Link from "next/link";
import { SHOWCASE } from "@/content";

// The motion lives in lib/scroll-fx/workStack.ts and app/styles/motion/work-stack.css (`.ws*`).

/**
 * The curtain opens on a stage: Liz's real projects stand in a diagonal 3D stack, and scrolling flips through
 * them one by one while the caption says which project is in front. Each card opens its project page.
 * With reduced motion, or on a phone, the stack becomes a plain swipeable row.
 */
export default function WorkStack() {
  const n = SHOWCASE.length;
  return (
    <section className="ws" aria-labelledby="ws-title" data-ws style={{ ["--n" as string]: n }}>
      <div className="ws-sticky">
        <div className="ws-copy container">
          <p className="eyebrow">מהסטודיו</p>
          <h2 id="ws-title" className="title">
            {n} עבודות, <em>כל אחת עולם משלה</em>
          </h2>
          <p className="lead mt-4 max-w-[26rem]">
            גללו כדי לדפדף בערימה. לחיצה על עבודה פותחת את הסיפור המלא: מה היה צריך, ומה נבנה.
          </p>
          <a href="#work" className="ws-all">
            לכל העבודות עם הפירוט
          </a>
        </div>

        <div className="ws-scene" aria-hidden="false">
          <ol className="ws-rail" aria-label="עבודות נבחרות">
            {SHOWCASE.map((p, i) => (
              <li key={p.slug} className="ws-item" style={{ ["--i" as string]: i }}>
                <Link
                  href={`/work/${p.slug}/`}
                  className="ws-card"
                  data-title={p.title}
                  data-sub={p.kicker}
                  data-cursor="לסיפור המלא"
                  aria-label={`${p.title}: ${p.kicker}. לסיפור המלא`}
                >
                  <span className="ws-in">
                    <span className="ws-bar" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <Image
                      src={`/mock/${p.mock}-d.webp`}
                      alt=""
                      width={1440}
                      height={900}
                      sizes="(max-width: 900px) 80vw, 34vw"
                      loading={i < 3 ? "eager" : "lazy"}
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>

        <div className="ws-hud container" aria-live="polite">
          <p className="ws-cap">
            <b data-ws-num>01/{String(n).padStart(2, "0")}</b>
            <span data-ws-text>
              {SHOWCASE[0].title} · {SHOWCASE[0].kicker}
            </span>
          </p>
          <span className="ws-ticks" aria-hidden="true">
            {SHOWCASE.map((p, i) => (
              <i key={p.slug} className={i === 0 ? "on" : undefined} />
            ))}
          </span>
        </div>
      </div>
    </section>
  );
}
