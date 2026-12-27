import { SITE } from "@/content";
import Wordmark from "@/components/ui/Wordmark";
import { cn } from "@/lib/ui/cn";

/** The link that wraps the logo, in the header and the footer. */
export const brandLink = "brand inline-flex min-h-[44px] items-center gap-0";

/** The name as one thread, and what is done here under it. */
export default function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="grid justify-items-center gap-[5px] leading-none" dir="ltr">
      <Wordmark className="w-[146px]" />
      <small className={cn("text-[0.84rem] leading-none font-normal", onDark ? "text-white" : "text-ink")}>
        {SITE.tagline}
      </small>
    </span>
  );
}
