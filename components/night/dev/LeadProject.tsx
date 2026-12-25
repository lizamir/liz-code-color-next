import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/content";
import { giant, quietLink, room } from "@/components/night/look";

const lead = PROJECTS.find((p) => p.cv)!;

const BOOKED =
  "השיחה עם מוקד אחרי האישור: הלקוחה לחצה ״כן, לאשר״, התור נקבע, ומאחורי הקלעים הוא נוסף ליומן של העסק עם מספר אישור.";

/** The project to open first: Moked, with a frame of its real recorded conversation. */
export default function LeadProject() {
  const [talk, , code] = lead.links;
  return (
    <section id="dev-lead" data-hour="dawn" aria-labelledby="lead-title" className={room}>
      <h2 id="lead-title" className={giant}>
        מוקד. סוכן שלא פועל בלי אישור.
      </h2>
      <div className="mt-[clamp(36px,5vw,80px)] grid grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] items-center gap-[5vw] mobile:grid-cols-1 mobile:gap-10">
        <div>
          <ul className="m-0 grid list-none gap-5 p-0">
            {lead.cv!.bullets.slice(0, 4).map((b) => (
              <li key={b} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 text-[1.15rem] leading-[1.55]">
                <i aria-hidden="true" className="mt-[0.4em] block h-[1.05em] w-[0.74em] rounded-[26%/18%] bg-lamp" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a className="btn rounded-[12px] bg-white text-navy" href={talk.href} target="_blank" rel="noreferrer">
              לראות שיחה מוקלטת
            </a>
            <a className={quietLink} href={code.href} target="_blank" rel="noreferrer">
              לקוד
            </a>
            <Link className={quietLink} href={`/work/${lead.slug}/`} data-title={lead.title}>
              איך זה נבנה
            </Link>
          </div>
        </div>
        <figure className="m-0">
          <div className="rounded-[18px] bg-device p-[10px] shadow-[0_40px_60px_-26px_#0e1124] mobile:mx-auto mobile:max-w-[400px]">
            <Image
              src="/work/moked-booked.webp"
              alt={BOOKED}
              width={1920}
              height={1081}
              sizes="(max-width: 900px) 1px, 52vw"
              className="block h-auto w-full rounded-[10px] mobile:hidden"
            />
            <Image
              src="/work/moked-booked-chat.webp"
              alt={BOOKED}
              width={1000}
              height={1599}
              sizes="(max-width: 900px) 380px, 1px"
              className="hidden h-auto w-full rounded-[10px] mobile:block"
            />
          </div>
          <figcaption className="mt-4 text-[1.02rem] text-muted">שיחה אמיתית שהוקלטה. העסק ״פרווה״ בדוי.</figcaption>
        </figure>
      </div>
    </section>
  );
}
