import Link from "next/link";
import { NAV, SITE, type NavItem } from "@/content";
import FitWord from "@/components/layout/FitWord";

const WORDMARK = "Liz Code & Color";

/** The footer of every page: links, and the name across the full width with its slot lit last. */
export default function NightFooter({ nav = NAV, base = "" }: { nav?: NavItem[]; base?: string }) {
  return (
    <footer className="px-[clamp(18px,4vw,64px)] pb-[84px]">
      <div className="flex flex-wrap justify-between gap-x-12 gap-y-4 border-t-[1.5px] border-line pt-6">
        <nav aria-label="קישורים בתחתית העמוד">
          <ul className="m-0 flex list-none flex-wrap gap-x-7 p-0 [&_a]:inline-flex [&_a]:min-h-[44px] [&_a]:min-w-[44px] [&_a]:items-center [&_a]:font-bold [&_a:hover]:underline">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={`${base}${n.href}`}>{n.label}</a>
              </li>
            ))}
            <li>
              <Link href="/">לבעלי עסקים</Link>
            </li>
            <li>
              <Link href="/dev/">למגייסים ולצוותי פיתוח</Link>
            </li>
            <li>
              <Link href="/resume/">קורות חיים</Link>
            </li>
            <li>
              <Link href="/accessibility/">הצהרת נגישות</Link>
            </li>
          </ul>
        </nav>
        <ul className="m-0 flex list-none flex-wrap gap-x-7 p-0 [&_a]:inline-flex [&_a]:min-h-[44px] [&_a]:min-w-[44px] [&_a]:items-center [&_a]:font-bold [&_a:hover]:underline">
          <li>
            <a href={SITE.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href={SITE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${SITE.email}`} dir="ltr">
              {SITE.email}
            </a>
          </li>
        </ul>
      </div>
      <p className="mt-3 text-[1rem] text-muted">© {new Date().getFullYear()} ליז חג׳ג׳. עוצב ונכתב בקוד, בישראל.</p>
      <div className="mt-[clamp(28px,4vw,60px)]" dir="ltr">
        <div className="hop overflow-hidden" data-in="">
          <FitWord className="m-0 w-max font-heading text-[100px] leading-[1.12] font-black whitespace-nowrap">
            {[...WORDMARK].map((c, i) => (
              <span key={i} style={{ ["--i" as string]: i }} className="whitespace-pre">
                {c}
              </span>
            ))}
            <span
              style={{ ["--i" as string]: WORDMARK.length }}
              className="slot-last ms-[0.12em] h-[0.62em] w-[0.42em] rounded-[26%/18%]"
            />
          </FitWord>
        </div>
      </div>
    </footer>
  );
}
