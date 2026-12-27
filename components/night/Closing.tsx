"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { NAV, WISHES, type NavItem } from "@/content";
import NightFooter from "@/components/night/NightFooter";
import Shop from "@/components/night/Shop";
import { chip } from "@/components/ui/controls";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { mailLink, whatsappLink } from "@/lib/links";

/** A blank in the sentence. It takes the rest of the line and grows to more lines, so long answers are never cut. */
function Blank({
  id,
  value,
  onChange,
  hint,
  max,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  hint: string;
  max: number;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.height = "0";
      el.style.height = `${el.scrollHeight + 4}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, [value]);
  return (
    <textarea
      ref={ref}
      id={id}
      rows={1}
      value={value}
      maxLength={max}
      placeholder={hint}
      autoComplete="off"
      onChange={(e) => onChange(e.target.value.replace(/\n/g, " "))}
      onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
      className="block min-h-[46px] min-w-0 flex-1 resize-none overflow-hidden border-0 border-b-[4px] border-solid border-lamp bg-transparent p-0 px-1 text-inherit [font:inherit] placeholder:text-muted placeholder:opacity-100 mobile:w-full mobile:basis-full"
    />
  );
}

/** The end, in daylight so it stands out: one sentence about the business becomes a ready WhatsApp message, and its name goes up on the shop's sign. It is sent only from WhatsApp. */
export default function Closing({
  nav = NAV,
  base = "",
  sign,
}: {
  nav?: NavItem[];
  base?: string;
  /** what the name of the business is written on; the shop, unless a page brings its own */
  sign?: (biz: string) => ReactNode;
}) {
  const [biz, setBiz] = useState("");
  const [wish, setWish] = useState("");
  const message = `היי ליז, יש לי ${biz.trim() || "עסק"}, ואני רוצה ${wish.trim() || "לשמוע מה אפשר לבנות"}.`;

  return (
    <>
      <section
        data-hour="day"
        id="contact"
        aria-labelledby="contact-title"
        className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-end gap-x-[4vw] gap-y-8 px-[clamp(18px,4vw,64px)] pt-[clamp(70px,8vw,120px)] mobile:grid-cols-1"
      >
        <div className="pb-[clamp(30px,7vw,100px)] mobile:pb-0">
          <h2 id="contact-title" className="font-heading text-[length:clamp(1.4rem,1.9vw,2rem)] font-black">
            ספרו לי על העסק
          </h2>
          <div className="mt-[clamp(24px,3.4vw,52px)] grid grid-cols-[minmax(0,1fr)] gap-[0.15em] font-heading text-[length:clamp(1.45rem,2.6vw,2.8rem)] leading-[1.25] font-black mobile:gap-[0.7em]">
            <div className="flex flex-wrap items-start gap-x-[0.28em]">
              <label htmlFor="biz">יש לי</label>
              <Blank id="biz" value={biz} onChange={setBiz} hint="איזה עסק?" max={120} />
            </div>
            <div className="flex flex-wrap items-start gap-x-[0.28em]">
              <label htmlFor="wish">ואני רוצה</label>
              <Blank id="wish" value={wish} onChange={setWish} hint="מה חסר לכם?" max={300} />
            </div>
          </div>
          <div role="group" aria-label="הצעות להשלמת המשפט" className="mt-8 flex flex-wrap gap-2.5">
            {WISHES.map((w) => (
              <button key={w} type="button" aria-pressed={wish === w} onClick={() => setWish(w)} className={chip}>
                {w}
              </button>
            ))}
          </div>
          <div className="mt-[clamp(32px,4vw,60px)] flex flex-wrap items-center gap-x-8 gap-y-5">
            <a className="btn btn-wa" href={whatsappLink(message)} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={22} /> לפתוח בוואטסאפ
            </a>
            <a
              className="inline-flex min-h-[44px] items-center border-b-2 border-current text-[1.15rem] font-bold"
              href={mailLink("פנייה מהאתר", message)}
            >
              או במייל
            </a>
            <p className="basis-full text-[1.1rem] text-muted" aria-live="polite">
              <span id="message">״{message}״</span>
              <br />
              ההודעה נשלחת רק כשתלחצו שליחה.
            </p>
          </div>
        </div>
        {/* the shop from the process, and now it is theirs */}
        {sign?.(biz) ?? (
          <Shop stage={3} sign={biz.trim() || "העסק שלכם"} className="w-full mobile:order-first mobile:max-w-[270px]" />
        )}
      </section>

      {/* the day ends where the page began */}
      <div data-hour="night" className="overflow-hidden pt-[clamp(36px,4vw,60px)]">
        <NightFooter nav={nav} base={base} />
      </div>
    </>
  );
}
