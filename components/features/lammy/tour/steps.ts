import type { Gesture, Mood } from "../three/lammyMotion";

/** One stop of Lammy's tour: the section she brings you to, what she says there, and how she looks. */
export type TourStep = { hash: string; title: string; text: string; mood: Mood; gesture: Gesture };

/** The tour of the business home page. The words describe what is really in each section. */
export const HOME_TOUR: TourStep[] = [
  {
    hash: "#top",
    title: "נעים מאוד, אני לאמי",
    text: "אני המדריכה של האתר של ליז. אני אקח אתכם לסיבוב קצר, ואפשר לעצור מתי שרוצים.",
    mood: "happy",
    gesture: "wave",
  },
  {
    hash: "#services",
    title: "מה ליז בונה",
    text: "אתרים, דפי נחיתה, אוטומציות לוואטסאפ וליומן, ועוזרים דיגיטליים. כל כרטיס מסביר מה מקבלים.",
    mood: "neutral",
    gesture: "point",
  },
  {
    hash: "#work",
    title: "עבודות אמיתיות",
    text: "כאן הפרויקטים. לחיצה על פרויקט פותחת את הסיפור המלא: מה הייתה הבעיה ומה נבנה.",
    mood: "happy",
    gesture: "point",
  },
  {
    hash: "#automation",
    title: "הצד החכם",
    text: "פה רואים איך פנייה מהאתר הופכת להודעה, לתור ביומן ולתזכורת. החבר שלי הרובוט גר כאן.",
    mood: "surprised",
    gesture: "point",
  },
  {
    hash: "#process",
    title: "איך עובדים יחד",
    text: "ארבעה שלבים, משיחת היכרות ועד מסירה, עם קישור חי לבדיקה בכל שלב.",
    mood: "neutral",
    gesture: "point",
  },
  {
    hash: "#faq",
    title: "שאלות ששואלים",
    text: "התשובות הקצרות לשאלות שחוזרות. ואם משהו חסר, אפשר לשאול גם אותי.",
    mood: "thinking",
    gesture: "idle",
  },
  {
    hash: "#contact",
    title: "בואו נדבר",
    text: "כאן כותבים לליז: בוחרים מה צריך, והודעה מוכנה נפתחת בוואטסאפ. זהו, סיימנו!",
    mood: "happy",
    gesture: "cheer",
  },
];
