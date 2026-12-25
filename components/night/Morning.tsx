"use client";

import { useEffect, useRef, useState } from "react";
import { HOURS, WEEK } from "@/content";
import DemoTag from "@/components/night/DemoTag";
import ShopSign from "@/components/night/ShopSign";
import { cn } from "@/lib/ui/cn";

const cell = "grid place-items-center rounded-[14px] text-center leading-[1.1] mobile:rounded-[11px]";
/** Phones show five hours of the day, so the names stay readable. */
const PHONE_HOURS = [0, 2, 3, 6, 8];

/** 08:00, the brand's signature: the sign flips to open, and the lit windows turn into bookings at once. */
export default function Morning() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setOpen(true), {
      // by how far it came in, not by how much of it fits: on a phone held sideways it is taller than the screen
      rootMargin: "0px 0px -45% 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={root}
      id="morning"
      data-hour="day"
      aria-labelledby="morning-title"
      className="relative flex min-h-svh flex-col overflow-hidden px-[clamp(18px,4vw,64px)] pt-[clamp(88px,12svh,120px)] pb-[clamp(24px,5svh,56px)]"
    >
      <h2
        id="morning-title"
        className="font-heading text-[length:min(7.2vw,12.5svh)] leading-[1.1] font-black mobile:text-[length:11.4vw]"
      >
        <span className="block">בוקר טוב.</span> <span className="block">היומן מלא.</span>
      </h2>
      <ShopSign
        title={open ? "פתוח" : "סגור"}
        note={open ? "והיומן כבר מלא" : "אבל הסוכן ער"}
        className="absolute top-0 left-[7vw] w-[clamp(180px,21vw,340px)] [--sign:clamp(3rem,6vw,6rem)] [--string:clamp(100px,17svh,170px)] mobile:static mobile:mt-4 mobile:w-[46vw] mobile:self-end mobile:[--sign:13vw] mobile:[--string:28px]"
      />

      <table className="mt-[clamp(18px,4svh,44px)] w-full flex-1 table-fixed border-separate border-spacing-[clamp(4px,0.6vw,10px)]">
        <caption className="sr-only">יומן שבועי מלא, הדגמה עם שמות מומצאים</caption>
        <thead>
          <tr>
            <th className="w-[clamp(56px,7vw,110px)]">
              <span className="sr-only">יום</span>
            </th>
            {HOURS.map((h, i) => (
              <th
                key={h}
                scope="col"
                className={cn(
                  "text-[1.05rem] font-bold mobile:text-[0.95rem]",
                  !PHONE_HOURS.includes(i) && "mobile:hidden",
                )}
              >
                <bdi dir="ltr">{h}</bdi>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {WEEK.map((row, y) => (
            <tr key={row.day}>
              <th scope="row" className="text-start text-[1.15rem] font-bold mobile:text-[0.95rem]">
                {row.day}
              </th>
              {row.names.map((name, x) => (
                <td
                  key={HOURS[x]}
                  className={cn("h-[clamp(48px,7.6svh,92px)] p-0", !PHONE_HOURS.includes(x) && "mobile:hidden")}
                >
                  <span
                    data-on={name ? "" : undefined}
                    style={{ ["--d" as string]: `${(x + y) * 45}ms` }}
                    className={cn(
                      cell,
                      "slot h-full font-heading text-[length:clamp(0.95rem,1.5vw,1.5rem)] font-black xs:text-[length:3.85vw]",
                      name ? "text-on-accent" : "border-dashed text-muted",
                      !open && "text-transparent",
                    )}
                  >
                    {name ?? <span className="font-text text-[0.95rem] font-normal">הפסקה</span>}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <DemoTag className="mt-4 text-muted">הדגמה, השמות מומצאים</DemoTag>
    </section>
  );
}
