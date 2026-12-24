import Link from "next/link";
import { DEV_NAV, SITE } from "@/content";
import NightFooter from "@/components/night/NightFooter";
import { giant, quietLink, room } from "@/components/night/look";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { intlPhone } from "@/lib/format";

/** The end of the recruiters' page: the email in huge type, and the other ways to reach Liz. */
export default function DevClosing() {
  return (
    <div data-hour="dawn" className="overflow-hidden">
      <section id="contact" aria-labelledby="dev-contact-title" className={room}>
        <h2 id="dev-contact-title" className={giant}>
          יש לכם משרה או צוות?
        </h2>
        <p className="mt-6 text-[length:clamp(1.2rem,1.8vw,1.7rem)] text-muted">אשמח לשמוע על התפקיד, הצוות והמוצר.</p>
        <a
          href={`mailto:${SITE.email}`}
          dir="ltr"
          className="mt-[clamp(28px,4vw,60px)] block w-fit max-w-full border-b-[4px] border-lamp text-[length:clamp(1.5rem,5vw,5.2rem)] leading-[1.3] font-bold [transition:color_0.2s] hover:text-lamp mobile:min-h-[48px] mobile:text-[length:7.4vw]"
        >
          {SITE.email}
        </a>
        <div className="mt-[clamp(28px,3.4vw,52px)] flex flex-wrap items-center gap-x-8 gap-y-3">
          <a className="btn btn-wa rounded-[14px]" href={SITE.whatsapp} target="_blank" rel="noreferrer">
            <WhatsAppIcon /> וואטסאפ
          </a>
          <a className={quietLink} href={`tel:${intlPhone(SITE.phone)}`}>
            <bdi>{SITE.phone}</bdi>
          </a>
          <Link className={quietLink} href="/resume/">
            קורות חיים
          </Link>
        </div>
      </section>
      <NightFooter nav={DEV_NAV} />
    </div>
  );
}
