import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content";
import Arrow from "@/components/ui/Arrow";

/** One half of the closing pair: the project's screen in the dark, and its name large over it. */
function Half({ p, label, dir }: { p: Project; label: string; dir: "prev" | "next" }) {
  return (
    <Link href={`/work/${p.slug}/`} className={`cn-half cn-${dir}`} data-cursor="לפרויקט">
      <Image src={p.cover} alt="" width={1600} height={1000} sizes="(max-width: 900px) 100vw, 50vw" loading="lazy" />
      <span className="cn-copy">
        <span className="cn-label">
          {dir === "next" ? <Arrow dir="left" size={22} /> : <Arrow dir="right" size={22} />}
          {label}
        </span>
        <b dir="ltr">
          {p.title.split(" · ").map((part) => (
            <span key={part} className="block">
              {part}
            </span>
          ))}
        </b>
        <small>{p.kicker}</small>
      </span>
    </Link>
  );
}

/** The way out of a project page: the previous and the next project, side by side across the full width. */
export default function CaseNext({ prev, next }: { prev: Project; next: Project }) {
  return (
    <nav className="cn" aria-label="פרויקטים נוספים">
      <Half p={next} label="הפרויקט הבא" dir="next" />
      <Half p={prev} label="הפרויקט הקודם" dir="prev" />
    </nav>
  );
}
