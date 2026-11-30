import Image from "next/image";
import Link from "next/link";
import { SHOWCASE as PROJECTS } from "@/content";

// The 3D motion is lib/scroll-fx/coverFlow + app/styles/motion/scroll-fx.css (`.gallery-*`).
const tile =
  "gallery-tile group/tile relative block w-[clamp(260px,26vw,380px)] flex-none rounded-[22px] border border-line bg-card p-[10px] pb-[14px] text-ink no-underline shadow-[0_30px_60px_-34px_rgba(44,21,32,0.5)] mobile:w-[78vw] mobile:snap-center";
const shot =
  "block aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-paper-2 [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:object-top";
const caption = "mt-[10px] flex items-baseline justify-between gap-3 px-[6px]";

/**
 * A row of real project screenshots at the top of the curtain: it turns like a 3D carousel while you scroll,
 * and each tile opens the project's page. On phones it is a plain swipeable row.
 */
export default function WorkGallery() {
  return (
    <section
      className="relative overflow-hidden pt-[90px] pb-[70px] mobile:pt-[64px] mobile:pb-[40px]"
      aria-labelledby="gallery-title"
      data-gallery
    >
      <div className="container mb-[34px] flex items-end justify-between gap-6 mobile:mb-[22px]">
        <div>
          <p className="eyebrow text-accent-ink">FROM THE STUDIO</p>
          <h2
            id="gallery-title"
            className="tracking-[-0.03em] [font:800_clamp(1.6rem,3vw,2.4rem)/1.15_var(--font-display)]"
          >
            מה יצא <em className="font-handwriting text-[1.2em] font-normal text-accent-ink not-italic">מהשולחן</em>{" "}
            לאחרונה
          </h2>
        </div>
        <a
          href="#work"
          className="hidden text-[0.95rem] font-bold text-accent-ink underline underline-offset-4 wide:inline"
        >
          לכל העבודות
        </a>
      </div>
      <div className="gallery-stage">
        <ul
          className="gallery-track m-0 flex list-none gap-[clamp(18px,2.4vw,36px)] p-0 ps-[max(24px,calc((100vw_-_1240px)/2))] pe-[24px] mobile:snap-x mobile:snap-mandatory mobile:[scrollbar-width:none] mobile:overflow-x-auto mobile:pb-[12px]"
          data-gallery-track
        >
          {PROJECTS.map((p) => (
            <li key={p.slug} className="flex-none">
              <Link href={`/work/${p.slug}/`} className={tile} data-tile data-cursor="לפרויקט">
                <span className={shot}>
                  <Image
                    src={`/mock/${p.mock}-d.webp`}
                    alt=""
                    width={760}
                    height={475}
                    sizes="(max-width: 900px) 78vw, 380px"
                  />
                </span>
                <span className={caption}>
                  <strong dir="ltr" className="tracking-[-0.02em] [font:800_1.15rem/1.2_var(--font-display)]">
                    {p.title}
                  </strong>
                  <small className="truncate text-[0.82rem] font-bold text-muted">{p.kicker}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
