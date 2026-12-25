import Image from "next/image";
import type { Project } from "@/content";
import { island } from "@/components/ui/Devices";
import { screenOf } from "@/lib/projectScreens";

/** The address shown in the browser bar: the live link's host and path, or the site's own address. */
function address(p: Project) {
  const live = p.links.find((l) => !l.href.includes("github.com"));
  if (!live) return `lizhajage.co.il/work/${p.slug}`;
  if (live.href.startsWith("/")) return `lizhajage.co.il${live.href}`;
  return live.href.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/** A phone built in CSS around the project's phone screenshot. */
function Phone({ p, i = 0, className }: { p: Project; i?: number; className?: string }) {
  return (
    <div className={`cx-phone ${className ?? ""}`}>
      <i className={island} />
      <Image src={screenOf(p, "m", i)} alt="" width={560} height={1212} sizes="(max-width: 900px) 40vw, 18vw" />
    </div>
  );
}

/**
 * The project's screens staged in 3D, the way a studio presents its work: a phone leaning on a sunlit wall,
 * phones lying on a table, a laptop that opens as you scroll and a browser that turns to face you.
 * Everything is built in CSS around the project's real screenshots; the moves read `--p` (lib/scroll-fx/scrub).
 */
export default function CaseShowcase({ p }: { p: Project }) {
  return (
    <section className="cx" data-hour="dawn" aria-label={`המסכים של ${p.title}`}>
      <div className="cx-grid">
        <figure className="cx-tile cx-wall" data-scrub="1 0.2">
          <div className="cx-light" aria-hidden="true" />
          <div className="cx-lean">
            <Phone p={p} />
          </div>
          <figcaption className="sr-only">{p.title} בטלפון</figcaption>
        </figure>

        <figure className="cx-tile cx-table" data-scrub="1 0.2">
          <div className="cx-iso" aria-hidden="true">
            <Phone p={p} className="cx-iso-a" />
            <Phone p={p} i={1} className="cx-iso-b" />
            <Phone p={p} className="cx-iso-c" />
          </div>
          <figcaption className="sr-only">שלושה טלפונים עם האתר, מונחים על שולחן</figcaption>
        </figure>

        <figure className="cx-tile cx-wide cx-desk" data-scrub="1 0.45">
          <div className="cx-laptop" aria-hidden="true">
            <div className="cx-lid">
              <div className="cx-screen">
                <Image
                  src={screenOf(p, "d", 1)}
                  alt=""
                  width={1440}
                  height={900}
                  sizes="(max-width: 900px) 90vw, 760px"
                />
              </div>
            </div>
            <div className="cx-base" />
          </div>
          <figcaption className="sr-only">{p.title} במחשב נייד</figcaption>
        </figure>

        <figure className="cx-tile cx-wide cx-browse" data-scrub="1 0.4">
          <div className="cx-pair" aria-hidden="true">
            <div className="cx-window">
              <div className="cx-bar">
                <i />
                <i />
                <i />
                <span dir="ltr">{address(p)}</span>
              </div>
              <Image
                src={screenOf(p, "d", 0)}
                alt=""
                width={1440}
                height={900}
                sizes="(max-width: 900px) 90vw, 820px"
              />
            </div>
            <Phone p={p} className="cx-front" />
          </div>
          <figcaption className="sr-only">{p.title} בדפדפן ובטלפון</figcaption>
        </figure>
      </div>
    </section>
  );
}
