import type { Metadata } from "next";
import Link from "next/link";
import ShopSign from "@/components/night/ShopSign";
import { giant, quietLink } from "@/components/night/look";
import { cn } from "@/lib/ui/cn";

export const metadata: Metadata = {
  title: "הדף לא נמצא",
  robots: { index: false },
  alternates: { canonical: null },
};

/** The 404 page: a closed door in a site that is open. */
export default function NotFound() {
  return (
    <main
      id="main"
      data-hour="night"
      className="grid min-h-svh grid-cols-[minmax(0,1.5fr)_auto] items-center gap-[5vw] px-[clamp(18px,4vw,64px)] py-16 mobile:grid-cols-1 mobile:content-center"
    >
      <div>
        <h1 className={cn(giant, "wide:text-[length:min(7.2vw,16svh)]")}>הדף הזה סגור.</h1>
        <p className="mt-5 text-[length:clamp(1.2rem,1.8vw,1.7rem)] text-muted">
          אולי הקישור ישן, ואולי נפלה טעות בהקלדה. שאר האתר פתוח.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Link className="btn rounded-[12px] bg-lamp text-navy" href="/">
            לדף הבית
          </Link>
          <Link className={quietLink} href="/#work">
            לעבודות
          </Link>
          <Link className={quietLink} href="/accessibility/">
            הצהרת נגישות
          </Link>
        </div>
      </div>
      <ShopSign title="404" note="הדף לא נמצא" swing className="w-[min(300px,60vw)] mobile:order-first" />
    </main>
  );
}
