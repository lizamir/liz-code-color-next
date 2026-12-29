import { MAGNIA_FLOWS } from "@/content";
import { giant, room } from "@/components/night/look";
import { cn } from "@/lib/ui/cn";

type State = keyof typeof MAGNIA_FLOWS.states;

/** A knot on the thread: lit when the workflow runs by itself, open while it waits. */
const knot: Record<State, string> = {
  on: "border-accent bg-accent shadow-[0_0_0_5px_#ff7a5233]",
  draft: "border-accent bg-paper",
  manual: "border-[var(--edge)] bg-paper",
};

/** Everything that works behind Magnia, on four threads, by whom it serves. The state is always written. */
export default function MagniaFlows() {
  return (
    <section data-hour="night" className={room} aria-labelledby="mf-title">
      <div className="flex flex-wrap items-end justify-between gap-x-[5vw] gap-y-5">
        <h2 id="mf-title" className={giant}>
          <span className="block">עשרה תהליכים,</span> <span className="block">לכל אחד תפקיד.</span>
        </h2>
        <p className="max-w-[46ch] text-[1.15rem] leading-[1.6] text-muted">
          כל תהליך הוא זרימה ב־n8n, כלי שמחבר שירותים ומריץ צעדים לבד. המצב נכון ל־{MAGNIA_FLOWS.checked}.
        </p>
      </div>
      <div className="mt-[clamp(40px,5vw,84px)] grid gap-[clamp(38px,4.4vw,72px)]">
        {MAGNIA_FLOWS.groups.map((g) => (
          <div
            key={g.who}
            className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,3fr)] gap-x-[3vw] gap-y-5 mobile:grid-cols-1"
          >
            <h3 className="font-heading text-[length:clamp(1.5rem,2.3vw,2.5rem)] leading-[1.1]">{g.who}</h3>
            <ol className="m-0 grid list-none grid-cols-3 gap-x-[2vw] p-0 mobile:grid-cols-1 mobile:gap-y-7">
              {g.flows.map((f) => (
                <li
                  key={f.name}
                  className="relative before:absolute before:start-0 before:top-[9px] before:h-[3px] before:w-[calc(100%+2vw)] before:bg-[#8f3a3c] last:before:hidden mobile:ps-10 mobile:before:start-[9px] mobile:before:h-[calc(100%+28px)] mobile:before:w-[3px]"
                >
                  <i
                    aria-hidden="true"
                    className={cn(
                      "relative block h-[21px] w-[21px] rounded-full border-[3px] mobile:absolute mobile:start-0",
                      knot[f.state],
                    )}
                  />
                  <h4 className="mt-5 text-[1.35rem] leading-[1.25] font-bold mobile:mt-0">{f.name}</h4>
                  <p className="mt-1.5 max-w-[34ch] text-[1.1rem] leading-[1.5] text-muted">{f.text}</p>
                  <p className={cn("mt-2 text-[1rem]", f.state === "on" ? "font-bold text-accent-ink" : "text-ink")}>
                    {MAGNIA_FLOWS.states[f.state]}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
