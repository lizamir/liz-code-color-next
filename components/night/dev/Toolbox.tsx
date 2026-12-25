import { STACK } from "@/content";
import { giant, room } from "@/components/night/look";

/** The toolbox as large type, one line per field. */
export default function Toolbox() {
  return (
    <section id="stack" data-hour="dusk" aria-labelledby="stack-title" className={room}>
      <h2 id="stack-title" className={giant}>
        ארגז הכלים.
      </h2>
      <dl className="m-0 mt-[clamp(30px,4vw,64px)]">
        {STACK.map((g) => (
          <div
            key={g.group}
            className="grid grid-cols-[minmax(0,1fr)_minmax(0,3.4fr)] items-baseline gap-x-[4vw] gap-y-2 border-t-2 border-line py-[clamp(18px,2vw,32px)] mobile:grid-cols-1"
          >
            <dt className="text-[1.15rem] font-bold text-accent">{g.group}</dt>
            <dd className="m-0">
              <ul className="m-0 flex list-none flex-wrap gap-x-[1.1em] gap-y-1 p-0 text-[length:clamp(1.3rem,2.5vw,2.5rem)] leading-[1.35] font-bold">
                {g.items.map((it) => (
                  <li key={it}>
                    <bdi>{it}</bdi>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
