import Image from "next/image";
import Link from "next/link";
import { NAV, SITE, type NavItem } from "@/content";
import Logo, { brandLink } from "@/components/layout/Logo";

const title = "m-0 mb-1 text-[1rem] leading-[1.3] font-normal text-muted";
const list =
  "m-0 grid list-none justify-items-start p-0 [&_a]:inline-flex [&_a]:min-h-[44px] [&_a]:min-w-[44px] [&_a]:items-center [&_a]:text-[1.1rem] [&_a]:underline-offset-[0.3em] [&_a:hover]:underline";

/** The footer of every page: who, what is on this page, what else there is, and how to talk. */
export default function NightFooter({ nav = NAV, base = "" }: { nav?: NavItem[]; base?: string }) {
  return (
    <footer className="px-[clamp(18px,4vw,64px)] pb-[96px]">
      <div className="grid grid-cols-[minmax(0,1.7fr)_repeat(3,minmax(0,1fr))] gap-x-[4vw] gap-y-10 border-t border-line pt-[clamp(36px,4vw,60px)] mobile:grid-cols-2">
        <div className="mobile:col-span-2">
          <Link className={brandLink} href="/" aria-label={`${SITE.brand}, ${SITE.tagline}, לדף הבית`}>
            <Logo />
          </Link>
          <p className="mt-4 max-w-[30ch] text-[1.1rem] leading-[1.5] text-muted">
            אתרים, סוכני AI ואוטומציות, מהשיחה הראשונה ועד אחרי שהכול באוויר.
          </p>
        </div>
        <nav aria-label="קישורים בתחתית העמוד">
          <p className={title}>{base ? "בדף הבית" : "בעמוד הזה"}</p>
          <ul className={list}>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={`${base}${n.href}`}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className={title}>עוד באתר</p>
          <ul className={list}>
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
        </div>
        <div className="mobile:col-span-2">
          <p className={title}>לדבר איתי</p>
          <ul className={list}>
            <li>
              <a href={SITE.whatsapp} target="_blank" rel="noreferrer">
                וואטסאפ
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} dir="ltr">
                {SITE.email}
              </a>
            </li>
            <li>
              <a href={SITE.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={SITE.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>
      <Image src="/thread/sign.webp" alt="" width={1900} height={643} sizes="100vw" className="foot-sign" />
      <p className="mt-[clamp(30px,4vw,56px)] text-[1rem] text-muted">
        © {new Date().getFullYear()} ליז חג׳ג׳. עוצב ונכתב בקוד, בישראל.
      </p>
    </footer>
  );
}
