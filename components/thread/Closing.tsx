"use client";

import { useState } from "react";
import { NAV, WISHES, type NavItem } from "@/content";
import NightFooter from "@/components/night/NightFooter";
import { quietLink } from "@/components/night/look";
import Hang from "@/components/thread/Hang";
import { chip } from "@/components/ui/controls";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { mailLink, whatsappLink } from "@/lib/links";
import { cn } from "@/lib/ui/cn";

const field =
  "mt-3 block min-h-[60px] w-full rounded-[16px] border-0 bg-card px-5 text-[1.2rem] text-ink shadow-[inset_0_0_0_1.5px_var(--edge)] [transition:box-shadow_0.2s] placeholder:text-muted placeholder:opacity-100 hover:shadow-[inset_0_0_0_1.5px_var(--ink)] focus:shadow-none focus:outline-2 focus:outline-offset-0 focus:outline-accent";
const label = "text-[1.2rem] leading-[1.3]";

/**
 * The end of the thread. On one side two short questions; on the other, what the answers make: the name of the
 * business on a plate that hangs on the thread, and under it the message as it will be sent. It is sent only from
 * WhatsApp or the mail program.
 */
export default function ThreadClosing({ nav = NAV, base = "" }: { nav?: NavItem[]; base?: string }) {
  const [biz, setBiz] = useState("");
  const [pick, setPick] = useState("");
  const [own, setOwn] = useState("");
  const wish = own.trim() || pick;
  const message = `היי ליז, יש לי ${biz.trim() || "עסק"}, ואני רוצה ${wish || "לשמוע מה אפשר לבנות"}.`;
  const name = biz.trim() || "העסק שלכם";
  // a long name is written smaller, on up to three lines
  const size = Math.max(5.2, Math.min(13, 130 / Math.max(8, name.length)));

  return (
    <>
      <section
        data-hour="day"
        id="contact"
        aria-labelledby="contact-title"
        className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start gap-x-[7vw] gap-y-10 px-[clamp(18px,4vw,64px)] pt-[clamp(80px,9vw,140px)] pb-[clamp(60px,7vw,110px)] mobile:grid-cols-1"
      >
        <div>
          <h2
            id="contact-title"
            className="font-heading text-[length:clamp(1.7rem,3vw,3.2rem)] leading-[1.12] [text-wrap:balance]"
          >
            ספרו לי על העסק
          </h2>
          <p className="mt-4 text-[1.2rem] leading-[1.5] text-muted">שתי תשובות קצרות, וההודעה אליי כבר כתובה.</p>

          <div className="mt-[clamp(28px,3.2vw,48px)]">
            <label htmlFor="biz" className={label}>
              איזה עסק יש לכם?
            </label>
            <input
              id="biz"
              value={biz}
              maxLength={60}
              autoComplete="off"
              placeholder="למשל: סטודיו לציפורניים"
              onChange={(e) => setBiz(e.target.value)}
              className={field}
            />
          </div>

          <div className="mt-8" role="group" aria-labelledby="wish-title">
            <p id="wish-title" className={label}>
              מה חסר לכם?
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {WISHES.map((w) => (
                <button
                  key={w}
                  type="button"
                  aria-pressed={wish === w}
                  onClick={() => {
                    setOwn("");
                    setPick(wish === w ? "" : w);
                  }}
                  className={chip}
                >
                  {w}
                </button>
              ))}
            </div>
            <input
              aria-label="מה חסר לכם, במילים שלכם"
              value={own}
              maxLength={200}
              autoComplete="off"
              placeholder="או במילים שלכם"
              onChange={(e) => setOwn(e.target.value)}
              className={field}
            />
          </div>
        </div>

        <div>
          <Hang className="pt-[96px] mobile:pt-[64px]">
            <div
              data-hang="0.03,0.97"
              data-hang-y="0.1"
              data-drop="80"
              className="plate mx-auto max-w-[520px]"
              aria-hidden="true"
            >
              <b style={{ fontSize: `${size}cqw` }}>{name}</b>
            </div>
          </Hang>
          <div className="mx-auto mt-10 max-w-[520px]">
            <p
              id="message"
              aria-live="polite"
              className="m-0 rounded-[22px_22px_22px_5px] bg-card px-6 py-5 text-[1.2rem] leading-[1.5] [overflow-wrap:anywhere]"
            >
              {message}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a className="btn btn-wa" href={whatsappLink(message)} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={22} /> לפתוח בוואטסאפ
              </a>
              <a className={cn(quietLink)} href={mailLink("פנייה מהאתר", message)}>
                או במייל
              </a>
            </div>
            <p className="mt-4 text-[1rem] text-muted">ההודעה נשלחת רק כשתלחצו שליחה.</p>
          </div>
        </div>
      </section>

      <div data-hour="night">
        <NightFooter nav={nav} base={base} />
      </div>
    </>
  );
}
