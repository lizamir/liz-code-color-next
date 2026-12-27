import type { Metadata } from "next";
import Link from "next/link";
import { giant, mainButton, quietLink } from "@/components/night/look";
import Hang from "@/components/thread/Hang";

export const metadata: Metadata = {
  title: "הדף לא נמצא",
  robots: { index: false },
  alternates: { canonical: null },
};

/** The 404 page: a plate on the thread, and the ways back. */
export default function NotFound() {
  return (
    <main id="main" data-hour="night" className="wall overflow-clip">
      <Hang className="grid min-h-svh content-center justify-items-center px-[clamp(18px,4vw,64px)] py-16 text-center">
        <div
          data-hang="0.03,0.97"
          data-hang-y="0.1"
          data-drop="80"
          aria-hidden="true"
          className="plate w-[min(420px,72vw)]"
        >
          <b className="text-[24cqw]">404</b>
        </div>
        <h1 className={`${giant} mt-[7svh]`}>הדף הזה לא נמצא</h1>
        <p className="mt-4 text-[length:clamp(1.15rem,1.5vw,1.4rem)] text-muted">
          אולי הקישור ישן, ואולי נפלה טעות בהקלדה. שאר האתר פתוח.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          <Link className={mainButton} href="/">
            לדף הבית
          </Link>
          <Link className={quietLink} href="/#work">
            לעבודות
          </Link>
          <Link className={quietLink} href="/accessibility/">
            הצהרת נגישות
          </Link>
        </div>
      </Hang>
    </main>
  );
}
