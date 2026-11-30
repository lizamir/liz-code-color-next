import { FAQ, PROCESS, SERVICES, SHOWCASE, SITE } from "@/content";
import { whatsappLink } from "@/lib/links";
import type { Mood } from "../three/lammyMotion";

/** Something the visitor can do from a reply: open a link, jump to a section, or start the tour. */
export type LammyAction =
  | { kind: "link"; label: string; href: string; external?: boolean; whatsapp?: boolean }
  | { kind: "section"; label: string; hash: string }
  | { kind: "tour"; label: string };

export type LammyReply = { text: string; mood: Mood; actions?: LammyAction[] };

/** The short questions offered as buttons in the chat. */
export const QUICK_QUESTIONS = ["סיור באתר", "מה ליז בונה?", "כמה זה עולה?", "איך מתחילים?", "לראות עבודות"];

// The FAQ answers are in Liz's own voice ("I send an offer"), so Lammy quotes her instead of speaking as her.
const faq = (q: string) => `ליז אומרת: "${FAQ.find((f) => f.q === q)?.a ?? ""}"`;
const wa = (label = "לכתוב לליז בוואטסאפ", message = "היי ליז, הגעתי מהאתר ואשמח לדבר.") =>
  ({ kind: "link", label, href: whatsappLink(message), external: true, whatsapp: true }) as const;

type Intent = { words: string[]; reply: () => LammyReply };

/**
 * What Lammy knows. Every answer is built from the site's own content (content/*), so she never says
 * anything the site doesn't. Order matters: the first intent whose word appears in the question wins.
 */
const INTENTS: Intent[] = [
  {
    words: ["סיור", "תראי לי", "להסתובב", "מדריכה"],
    reply: () => ({
      text: "בכיף! אני לוקחת אותך לסיבוב קצר בין החלקים של האתר.",
      mood: "happy",
      actions: [{ kind: "tour", label: "יוצאים לסיור" }],
    }),
  },
  {
    words: ["מאיפה את", "מנוע תוכן", "מנוע התוכן", "פוסטים", "אינסטגרם", "קרוסלה", "למה קוראים לך", "השם שלך"],
    reply: () => ({
      text: "נולדתי במנוע התוכן של ליז! זו אוטומציה ב‑n8n שקוראת חדשות, כותבת פוסטים בקול שלי ומציירת אותי בקרוסלות. השם שלי בא מ״למה״: אני שואלת את השאלות שמתביישים לשאול.",
      mood: "happy",
      actions: [{ kind: "link", label: "לראות את המנוע ואת הפוסטים", href: "/work/content-engine/" }],
    }),
  },
  {
    words: ["מחיר", "עולה", "עלות", "תקציב", "כסף", "הצעת מחיר"],
    reply: () => ({
      text: faq("כמה זה עולה?"),
      mood: "neutral",
      actions: [wa("לבקש הצעה בוואטסאפ", "היי ליז, אשמח לקבל הצעה לפרויקט.")],
    }),
  },
  {
    words: ["כמה זמן", "לו״ז", 'לו"ז', "לוז", "מתי מוכן", "זמנים", "דדליין"],
    reply: () => ({
      text: `הזמנים נקבעים לפי מה שבונים. ${PROCESS[1].text}`,
      mood: "thinking",
      actions: [wa("לשאול את ליז על לו״ז", "היי ליז, רציתי לשאול על לוחות זמנים לפרויקט.")],
    }),
  },
  {
    words: ["מתחילים", "להתחיל", "שלב ראשון", "איך עובדים", "תהליך"],
    reply: () => ({
      text: `${faq("איך מתחילים?")} אחר כך: ${PROCESS.slice(1)
        .map((s) => s.title)
        .join(", ")}.`,
      mood: "happy",
      actions: [{ kind: "section", label: "לראות את התהליך", hash: "#process" }],
    }),
  },
  {
    words: ["לראות לפני", "לבדוק", "קישור חי", "הפתעות"],
    reply: () => ({ text: faq("אפשר לראות את האתר לפני שהוא עולה?"), mood: "happy" }),
  },
  {
    words: ["לעדכן", "לבד", "לשנות תוכן", "ניהול"],
    reply: () => ({ text: faq("אוכל לעדכן את האתר לבד?"), mood: "neutral" }),
  },
  {
    words: ["טלפון", "מובייל", "נייד", "נגיש"],
    reply: () => ({ text: faq("האתר יעבוד טוב בטלפון?"), mood: "happy" }),
  },
  {
    words: ["אחרי", "תמיכה", "ליווי", "תחזוקה"],
    reply: () => ({ text: faq("מה קורה אחרי שהאתר עולה?"), mood: "neutral" }),
  },
  {
    words: ["אוטומצי", "וואטסאפ", "יומן", "תזכור", "n8n", "תורים"],
    reply: () => ({
      text: `${SERVICES[2].title}: ${SERVICES[2].text}`,
      mood: "happy",
      actions: [{ kind: "section", label: "לראות איך זה עובד", hash: "#automation" }],
    }),
  },
  {
    words: ["בוט", "עוזר", "צ'אט", "צאט", "בינה", "ai"],
    reply: () => ({
      text: `${SERVICES[3].title}: ${SERVICES[3].text} (כמוני, רק מחובר למידע של העסק שלכם.)`,
      mood: "happy",
      actions: [{ kind: "section", label: "לקרוא על זה", hash: "#automation" }],
    }),
  },
  {
    words: ["דף נחיתה", "קמפיין", "השקה"],
    reply: () => ({
      text: `${SERVICES[1].title}: ${SERVICES[1].text}`,
      mood: "neutral",
      actions: [{ kind: "section", label: "לשירותים", hash: "#services" }],
    }),
  },
  {
    words: ["עבודות", "פרויקט", "דוגמ", "תיק", "לקוחות"],
    reply: () => ({
      text: `הנה כמה מהפרויקטים: ${SHOWCASE.slice(0, 5)
        .map((p) => p.title)
        .join(", ")}. לכל אחד יש עמוד עם הסיפור המלא.`,
      mood: "happy",
      actions: [{ kind: "section", label: "לעבודות", hash: "#work" }],
    }),
  },
  {
    words: ["בונה", "שירות", "עושה", "אתר"],
    reply: () => ({
      text: `ליז בונה ${SERVICES.map((s) => s.title).join("; ")}.`,
      mood: "happy",
      actions: [{ kind: "section", label: "לשירותים", hash: "#services" }],
    }),
  },
  {
    words: ["מגייס", "משרה", "קורות חיים", "cv", "סטאק", "טכנולוג", "react", "next"],
    reply: () => ({
      text: "לצד הטכני יש עמוד נפרד, עם הסטאק, הפרויקטים והניסיון, וגם קורות חיים להדפסה.",
      mood: "neutral",
      actions: [
        { kind: "link", label: "לעמוד הטכני", href: "/dev/" },
        { kind: "link", label: "לקורות החיים", href: "/resume/" },
      ],
    }),
  },
  {
    words: ["מי ליז", "על ליז", "ליז", "מי את", "מי זאת"],
    reply: () => ({
      text: `${SITE.person}, ${SITE.role}. אני לאמי, המדריכה של האתר. אני עונה רק ממה שכתוב כאן, ומה שלא אדע, אעביר לליז.`,
      mood: "happy",
      actions: [{ kind: "section", label: "להכיר את ליז", hash: "#about" }],
    }),
  },
  {
    words: ["קשר", "לדבר", "מייל", "אימייל", "להתקשר", "פגישה"],
    reply: () => ({
      text: "הכי מהיר זה וואטסאפ. אפשר גם במייל, או למלא בריף קצר בתחתית העמוד.",
      mood: "happy",
      actions: [
        wa(),
        { kind: "link", label: "מייל", href: `mailto:${SITE.email}` },
        { kind: "section", label: "לבריף", hash: "#contact" },
      ],
    }),
  },
  {
    words: ["תודה", "מעולה", "אחלה", "יופי"],
    reply: () => ({ text: "בשמחה! אני כאן אם עולה עוד שאלה.", mood: "happy" }),
  },
  {
    words: ["היי", "הי", "שלום", "מה נשמע", "בוקר טוב", "ערב טוב"],
    reply: () => ({
      text: "היי! אני לאמי. אפשר לשאול אותי על השירותים, התהליך, העבודות, או לצאת לסיור קצר.",
      mood: "happy",
    }),
  },
];

/** Lowercases and drops punctuation, so "כמה זה עולה???" and "כמה זה עולה" match the same. */
const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[?!.,:;()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Finds Lammy's answer to a question. When she doesn't know, she says so and offers to pass it to Liz. */
export function answer(question: string): LammyReply {
  const q = normalize(question);
  if (!q) return { text: "על מה תרצו לשאול?", mood: "thinking" };
  const tokens = q.split(" ");
  // short words ("הי", "ai", "בוט") must be a whole word, or they would match inside longer words;
  // a one-letter Hebrew prefix is allowed ("הבוט", "באתר", "לליז")
  const whole = (t: string, w: string) =>
    t === w || (t.length === w.length + 1 && "הבלומשכ".includes(t[0]) && t.slice(1) === w);
  const has = (w: string) => (w.length <= 3 ? tokens.some((t) => whole(t, w)) : q.includes(w));
  const hit = INTENTS.find((i) => i.words.some(has));
  if (hit) return hit.reply();
  return {
    text: "על זה אין לי תשובה מהאתר, ואני לא רוצה לנחש. אפשר לשלוח את השאלה לליז, והיא תענה בעצמה.",
    mood: "sad",
    actions: [wa("לשלוח את השאלה לליז", `היי ליז, שאלה מהאתר: ${question.trim()}`)],
  };
}
