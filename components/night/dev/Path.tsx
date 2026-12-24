import Link from "next/link";
import { CREDENTIALS } from "@/content";
import { giant, itemTitle, room, window_ } from "@/components/night/look";
import { cn } from "@/lib/ui/cn";

/** The path so far, as the windows of one evening lighting up in order. */
export default function Path() {
  return (
    <section id="experience" data-hour="night" aria-labelledby="path-title" className={room}>
      <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-end gap-x-[5vw] gap-y-8 mobile:grid-cols-1">
        <h2 id="path-title" className={giant}>
          מהנדסת חשמל לסוכני AI.
        </h2>
        <div>
          <p className="max-w-[52ch] text-[1.2rem] leading-[1.6] text-muted">
            הניסיון שלי במערכות ובאינטגרציות הוא הבסיס לעבודה שלי היום. אני מפתחת בעזרת Claude Code ומשלבת AI מתוך הבנה
            של הצורך העסקי, ולא רק של הטכנולוגיה.
          </p>
          <Link className="btn mt-6 rounded-[12px] bg-lamp text-navy" href="/resume/">
            לקורות החיים המלאים
          </Link>
        </div>
      </div>
      <ol className="m-0 mt-[clamp(44px,6vw,96px)] grid list-none gap-[clamp(26px,3vw,48px)] p-0">
        {CREDENTIALS.map((c, i) => (
          <li
            key={c.title}
            data-in=""
            style={{ ["--i" as string]: i }}
            className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-[clamp(18px,3vw,48px)] wide:ms-[calc(var(--i)*5.5vw)]"
          >
            <i aria-hidden="true" className={cn("lights-up block w-[clamp(44px,5vw,78px)] bg-lamp", window_)} />
            <div>
              <h3 className={itemTitle}>{c.title}</h3>
              <p className="mt-1 text-[1.1rem] font-bold text-lamp">{c.sub}</p>
              <p className="mt-1.5 max-w-[52ch] text-[1.1rem] leading-[1.55] text-muted">{c.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
