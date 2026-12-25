import Link from "next/link";
import type { Project } from "@/content";
import { quietLink } from "@/components/night/look";

/** The technical details, folded at the end of the page: stack, link to the code, and the technical page. */
export default function CaseTech({ stack, code }: { stack: string[]; code?: Project["links"][number] }) {
  return (
    <div data-hour="day" className="px-[clamp(18px,4vw,64px)] py-[clamp(60px,8vw,120px)]">
      <details className="group/t border-y-2 border-line">
        <summary className="flex cursor-pointer items-center gap-4 py-7 font-heading text-[length:clamp(1.4rem,2.4vw,2.2rem)] font-black [list-style:none] [&::-webkit-details-marker]:hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="block w-[0.8em] flex-none text-accent [transition:rotate_0.3s] group-open/t:rotate-45"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.4"
            strokeLinecap="round"
          >
            <path d="M12 3v18M3 12h18" />
          </svg>
          הצד הטכני, למפתחים ולמגייסים
        </summary>
        <div className="grid gap-5 pb-8">
          <ul
            aria-label="טכנולוגיות"
            dir="ltr"
            className="m-0 flex list-none flex-wrap justify-end gap-x-[1.1em] gap-y-1 p-0 text-[length:clamp(1.2rem,2vw,1.8rem)] font-bold"
          >
            {stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-7 gap-y-2">
            {code && (
              <a className={quietLink} href={code.href} target="_blank" rel="noreferrer">
                {code.label}
              </a>
            )}
            <Link className={quietLink} href="/dev/">
              לעמוד המקצועי
            </Link>
          </div>
        </div>
      </details>
    </div>
  );
}
