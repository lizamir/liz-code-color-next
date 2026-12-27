"use client";

import { useState } from "react";
import type { ServiceId } from "@/content";
import { cn } from "@/lib/ui/cn";

// Small working examples, one per service. Everything in them is a demo and stays on the page.

const chip =
  "min-h-[46px] rounded-[12px] px-4 py-2 text-[1.05rem] font-bold shadow-[inset_0_0_0_2px_#8a7f78] [transition:background_0.2s,color_0.2s] hover:shadow-[inset_0_0_0_2px_#fff] aria-pressed:bg-lamp aria-pressed:text-navy aria-pressed:shadow-none";
const card = "rounded-[18px] bg-cream p-5 text-navy";

function Chips<T extends string>({
  label,
  items,
  value,
  onPick,
}: {
  label: string;
  items: readonly T[];
  value: T | null;
  onPick: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2.5">
      {items.map((i) => (
        <button key={i} type="button" className={chip} aria-pressed={i === value} onClick={() => onPick(i)}>
          {i}
        </button>
      ))}
    </div>
  );
}

const SITES = {
  קליניקה: ["העור שלך, בידיים טובות", "לקביעת טיפול"],
  סטודיו: ["שיעור ראשון, בלי לחץ", "לשריון מקום"],
  מספרה: ["תספורת שמחזיקה גם בבית", "לקביעת תור"],
} as const;
function Site() {
  const [kind, setKind] = useState<keyof typeof SITES>("קליניקה");
  return (
    <>
      <Chips label="סוג העסק" items={Object.keys(SITES) as (keyof typeof SITES)[]} value={kind} onPick={setKind} />
      <div className={cn(card, "mt-4 overflow-hidden p-0")} aria-live="polite">
        <div aria-hidden="true" className="flex gap-1.5 bg-mist px-4 py-3">
          <i className="h-3.5 w-2.5 rounded-[4px] bg-navy" />
          <i className="h-3.5 w-2.5 rounded-[4px] bg-haze" />
          <i className="h-3.5 w-2.5 rounded-[4px] bg-haze" />
        </div>
        <div className="px-6 pt-6 pb-7 mobile:px-4 mobile:pt-4 mobile:pb-4">
          <b className="block font-heading text-[2rem] leading-[1.15] font-black [text-wrap:balance] mobile:text-[1.45rem]">
            {SITES[kind][0]}
          </b>
          <span className="mt-5 inline-block rounded-[10px] bg-navy px-5 py-2.5 font-bold text-white mobile:mt-3">
            {SITES[kind][1]}
          </span>
        </div>
      </div>
    </>
  );
}

function Booking() {
  const [slot, setSlot] = useState<string | null>("16:30");
  return (
    <>
      <Chips
        label="שעות פנויות ביום שלישי"
        items={["10:00", "12:30", "16:30", "18:00"]}
        value={slot}
        onPick={setSlot}
      />
      <div className={cn(card, "mt-4 min-h-[118px]")} aria-live="polite">
        {slot ? (
          <>
            <b className="block text-[1.2rem]">התור נקבע: יום שלישי, {slot}</b>
            <p className="mt-2 text-slate">ביום שני תגיע תזכורת בוואטסאפ, והשעה כבר חסומה ביומן.</p>
          </>
        ) : (
          <p className="text-slate">בחרו שעה, ותראו מה הלקוחה מקבלת.</p>
        )}
      </div>
    </>
  );
}

const ANSWERS = {
  "מתי פתוח?": "פתוח בימים ראשון עד חמישי, 09:00 עד 19:00. לקבוע לך תור?",
  "אפשר לבטל?": "כן, עד 24 שעות לפני. לבטל את התור של מחר?",
  "יש הנחה לחברות?": "את זה אני לא יודע. העברתי את השאלה לבעלת העסק, והיא תחזור אליך.",
} as const;
function Agent() {
  const [q, setQ] = useState<keyof typeof ANSWERS>("מתי פתוח?");
  return (
    <>
      <Chips label="שאלה לסוכן" items={Object.keys(ANSWERS) as (keyof typeof ANSWERS)[]} value={q} onPick={setQ} />
      <div className="mt-4 flex min-h-[130px] flex-col gap-2.5" aria-live="polite">
        <span className="w-fit rounded-[18px] rounded-ss-[5px] bg-cream px-4 py-2.5 text-navy">{q}</span>
        <span className="w-fit max-w-[88%] self-end rounded-[18px] rounded-ee-[5px] bg-lamp px-4 py-2.5 font-bold text-navy">
          {ANSWERS[q]}
        </span>
      </div>
    </>
  );
}

const FLOW = ["פנייה מהאתר", "תשובה ללקוחה", "תור ביומן", "תזכורת"];
function Auto() {
  const [run, setRun] = useState(0);
  return (
    <>
      <button type="button" className={chip} onClick={() => setRun((r) => r + 1)}>
        {run ? "להפעיל שוב" : "להפעיל פנייה אחת"}
      </button>
      <ol key={run} className="mt-4 grid list-none grid-cols-4 gap-3 p-0 small:gap-2">
        {FLOW.map((f, i) => (
          <li key={f} className="grid content-start gap-2 text-[1rem] leading-[1.25] font-bold small:text-[0.9rem]">
            <i
              aria-hidden="true"
              style={{ animationDelay: `${i * 0.45}s` }}
              className={cn(
                "block aspect-[1.5] rounded-[16px]",
                run ? "flow-light bg-lamp" : i === 0 ? "bg-lamp" : "bg-coal",
              )}
            />
            {f}
          </li>
        ))}
      </ol>
      <p className="sr-only" aria-live="polite">
        {run ? "הפנייה עברה את כל השלבים" : ""}
      </p>
    </>
  );
}

const STAGES = ["פנייה חדשה", "דיברנו", "נקבע תור"];
function Crm() {
  const [people, setPeople] = useState([
    { name: "נועה", at: 0 },
    { name: "דנה", at: 1 },
    { name: "שירה", at: 2 },
  ]);
  return (
    <ul className={cn(card, "m-0 list-none py-2")}>
      {people.map((p, i) => (
        <li
          key={p.name}
          className="flex flex-wrap items-center justify-between gap-x-4 border-b border-hair py-2.5 last:border-0"
        >
          <b className="font-heading text-[1.3rem] font-black">{p.name}</b>
          <button
            type="button"
            className="flex min-h-[46px] items-center gap-2.5 rounded-[10px] px-3 font-bold text-navy hover:bg-mist"
            aria-label={`${p.name}: ${STAGES[p.at]}. להעביר לשלב הבא`}
            onClick={() => setPeople((l) => l.map((x, j) => (j === i ? { ...x, at: (x.at + 1) % STAGES.length } : x)))}
          >
            <span aria-hidden="true" className="flex gap-1">
              {STAGES.map((s, k) => (
                <i key={s} className={cn("h-5 w-3.5 rounded-[5px]", k <= p.at ? "bg-navy" : "bg-sky")} />
              ))}
            </span>
            {STAGES[p.at]}
          </button>
        </li>
      ))}
    </ul>
  );
}

const PARTS = ["אתר", "יומן", "סוכן", "תשלומים", "הרשאות", "דוחות"];
function System() {
  const [on, setOn] = useState(["אתר", "יומן", "סוכן"]);
  return (
    <>
      <div role="group" aria-label="החלקים של המערכת" className="grid grid-cols-3 gap-2.5">
        {PARTS.map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={on.includes(p)}
            onClick={() => setOn((l) => (l.includes(p) ? l.filter((x) => x !== p) : [...l, p]))}
            className="grid aspect-[2.2] min-h-[48px] w-full place-items-center rounded-[14px] bg-coal text-[1rem] font-bold shadow-[inset_0_0_0_2px_#8a7f78] [transition:background_0.25s,color_0.25s] hover:shadow-[inset_0_0_0_2px_#fff] aria-pressed:bg-lamp aria-pressed:text-navy aria-pressed:shadow-none small:aspect-[1.6]"
          >
            {p}
          </button>
        ))}
      </div>
      <p className="mt-4 text-[1.15rem] font-bold" aria-live="polite">
        {on.length === 0 && "בחרו ממה מתחילים."}
        {on.length === 1 && `מתחילים מחלק אחד: ${on[0]}.`}
        {on.length > 1 && `${on.length} חלקים, כניסה אחת, מידע אחד.`}
      </p>
    </>
  );
}

const EXAMPLES: Record<ServiceId, () => React.ReactNode> = {
  site: Site,
  booking: Booking,
  agent: Agent,
  auto: Auto,
  crm: Crm,
  system: System,
};

export default function ServiceExample({ id }: { id: ServiceId }) {
  const Example = EXAMPLES[id];
  return <Example />;
}
