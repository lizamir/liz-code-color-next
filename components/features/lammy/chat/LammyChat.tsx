"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { cn } from "@/lib/ui/cn";
import * as c from "../lammyClasses";
import { answer, QUICK_QUESTIONS, type LammyAction, type LammyReply } from "./brain";

type Message = { from: "lammy"; reply: LammyReply } | { from: "visitor"; text: string };

const HELLO: LammyReply = {
  text: "היי, אני לאמי! אני מכירה את כל מה שכתוב באתר. על מה תרצו לשאול?",
  mood: "happy",
};

type Props = {
  onClose: () => void;
  onReply: (reply: LammyReply) => void;
  onAction: (action: LammyAction) => void;
};

/** Lammy's chat window: answers from the site's content, quick questions, and a hand-off to Liz on WhatsApp. */
export default function LammyChat({ onClose, onReply, onAction }: Props) {
  const [messages, setMessages] = useState<Message[]>([{ from: "lammy", reply: HELLO }]);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => inputRef.current?.focus(), []);
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  const ask = (question: string) => {
    const text = question.trim();
    if (!text || thinking) return;
    setMessages((m) => [...m, { from: "visitor", text }]);
    setDraft("");
    setThinking(true);
    // a short pause, so the reply reads as a reply and not a flash
    window.setTimeout(() => {
      const reply = answer(text);
      setThinking(false);
      setMessages((m) => [...m, { from: "lammy", reply }]);
      onReply(reply);
    }, 550);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(draft);
  };

  return (
    <div className={c.panel} role="dialog" aria-label="צ׳אט עם לאמי" onKeyDown={(e) => e.key === "Escape" && onClose()}>
      <div className={c.panelHead}>
        <span className={c.panelAvatar} aria-hidden="true">
          🦙
        </span>
        <div>
          <p className="[font:800_1.02rem/1.2_var(--font-display)]">לאמי</p>
          <p className="text-[0.8rem] text-on-deep-2">המדריכה של האתר</p>
        </div>
        <button type="button" className={c.closeButton} onClick={onClose} aria-label="לסגור את הצ׳אט">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <div className={c.log} ref={logRef} role="log" aria-live="polite">
        {messages.map((m, i) =>
          m.from === "visitor" ? (
            <p key={i} className={c.msgVisitor}>
              {m.text}
            </p>
          ) : (
            <div key={i} className="grid justify-items-start gap-2">
              <p className={c.msgLammy}>{m.reply.text}</p>
              {m.reply.actions && (
                <div className="flex flex-wrap gap-2">
                  {m.reply.actions.map((a) => (
                    <ActionButton key={a.label} action={a} onAction={onAction} />
                  ))}
                </div>
              )}
            </div>
          ),
        )}
        {thinking && (
          <span className={c.typing} aria-label="לאמי כותבת">
            {[0, 1, 2].map((d) => (
              <span key={d} className={c.typingDot} style={{ animationDelay: `${d * 0.15}s` }} />
            ))}
          </span>
        )}
      </div>

      <div className={c.chips} aria-label="שאלות מהירות">
        {QUICK_QUESTIONS.map((q) => (
          <button key={q} type="button" className={cn(c.pill, "flex-none")} onClick={() => ask(q)}>
            {q}
          </button>
        ))}
      </div>

      <form className={c.form} onSubmit={submit}>
        <label htmlFor="lammy-input" className="sr-only">
          שאלה ללאמי
        </label>
        <input
          id="lammy-input"
          ref={inputRef}
          className={c.input}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="שאלו אותי משהו…"
          autoComplete="off"
          maxLength={200}
        />
        <button type="submit" className={c.send} disabled={!draft.trim() || thinking} aria-label="לשלוח">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </button>
      </form>
      <p className={c.note}>לאמי עונה רק ממה שכתוב באתר, ולא שומרת את השיחה. מה שהיא לא יודעת עובר לליז.</p>
    </div>
  );
}

/** A reply's action as a pill: WhatsApp green for WhatsApp, a link for pages, a button for sections and the tour. */
function ActionButton({ action, onAction }: { action: LammyAction; onAction: (a: LammyAction) => void }) {
  if (action.kind === "link") {
    return (
      <a
        className={action.whatsapp ? c.pillWa : c.pill}
        href={action.href}
        {...(action.external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {action.whatsapp && <WhatsAppIcon />}
        {action.label}
      </a>
    );
  }
  return (
    <button type="button" className={action.kind === "tour" ? c.pillDark : c.pill} onClick={() => onAction(action)}>
      {action.label}
    </button>
  );
}
