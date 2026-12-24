import Image from "next/image";
import { BRAND_KIT, ENGINE_FLOW, type EngineStation } from "@/content";

// The travelling light is CSS (app/styles/motion/content-engine.css): each station lights up in turn, by --i.
const station =
  "engine-station relative grid [align-content:start] gap-1.5 rounded-[20px] border border-white/15 bg-white/[0.06] p-[18px] text-white";
const tool = "text-right text-[0.72rem] font-extrabold tracking-[0.14em] text-on-deep-2 [direction:ltr]";

function Station({ s, i, total }: { s: EngineStation; i: number; total: number }) {
  return (
    <li className={station} style={{ ["--i" as string]: i, ["--n" as string]: total }}>
      <span className="flex items-center justify-between gap-2">
        <b className="[font:800_1.08rem/1.25_var(--font-display)]">{s.title}</b>
        <span
          className="engine-no grid h-[28px] w-[28px] flex-none place-items-center rounded-full border border-white/25 text-[0.8rem] font-extrabold"
          aria-hidden="true"
        >
          {i + 1}
        </span>
      </span>
      <span className="text-[0.95rem] leading-[1.5] text-on-deep-2">{s.text}</span>
      <small className={tool}>{s.tool}</small>
    </li>
  );
}

/**
 * The two n8n workflows as one diagram: the brand kit runs once and hands its character sheet to the daily
 * engine, whose nine stations light up in order like data moving through them. Stands still with reduced motion.
 */
export default function FlowDiagram() {
  return (
    <div className="grid grid-cols-[0.8fr_2.2fr] gap-6 rounded-[36px] bg-deep p-[clamp(22px,3.4vw,48px)] text-white tablet:grid-cols-[1fr]">
      <div className="grid [align-content:start] gap-4">
        <p className="text-right text-[0.8rem] font-extrabold tracking-[0.16em] text-accent-light [direction:ltr]">
          ONCE · BRAND KIT
        </p>
        <h3 className="[font:800_1.5rem/1.2_var(--font-display)]">ערכת המותג</h3>
        <ol className="m-0 grid list-none gap-3 p-0">
          {BRAND_KIT.map((s, i) => (
            <Station key={s.id} s={s} i={i} total={BRAND_KIT.length} />
          ))}
        </ol>
        <figure className="m-0 overflow-hidden rounded-[18px] border border-white/15 bg-[#e6e6e6]">
          <Image
            src="/work/content-engine/character-sheet.webp"
            alt="גיליון הדמות של לאמי: מבט מקדימה, מהצד ומאחור, חמש הבעות, ארבע תנוחות ושתי תאורות"
            width={1400}
            height={933}
            sizes="(max-width: 1100px) 92vw, 320px"
            className="block h-auto w-full"
            loading="lazy"
          />
          <figcaption className="bg-deep-2 px-3 py-2 text-[0.82rem] text-on-deep-2">
            גיליון הדמות שהערכה יצרה. ממנו המנוע מצייר את לאמי בכל שקף.
          </figcaption>
        </figure>
      </div>

      <div className="grid [align-content:start] gap-4">
        <p className="text-right text-[0.8rem] font-extrabold tracking-[0.16em] text-accent-light [direction:ltr]">
          DAILY · CONTENT ENGINE
        </p>
        <h3 className="[font:800_1.5rem/1.2_var(--font-display)]">מנוע התוכן</h3>
        <ol className="engine-flow m-0 grid list-none grid-cols-[repeat(3,1fr)] gap-3 p-0 small:grid-cols-[1fr]">
          {ENGINE_FLOW.map((s, i) => (
            <Station key={s.id} s={s} i={i} total={ENGINE_FLOW.length} />
          ))}
        </ol>
        <p className="text-[0.95rem] text-on-deep-2">
          בכל הרצה עד שתי כתבות עוברות את כל התחנות. כל כתבה עוברת לבד, וכל שקף שלה עובר לבד בציור ובשמירה.
        </p>
      </div>
    </div>
  );
}
