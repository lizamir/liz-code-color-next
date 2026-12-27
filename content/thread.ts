// The homepage's world: one thread that runs from the tools of the past to the systems of today.

/** What is said while the camera travels along the thread. */
export const FILM = {
  pull: "לראות איך זה עובד",
  then: { title: "פעם הכול היה תלוי בכם.", text: "הפעמון בדלת, הפנקס, כל פנייה ביד." },
  change: { title: "אותו חוט, רק חכם.", text: "אני כותבת את הקוד שעובר בתוכו." },
  now: {
    title: "והיום הכול קורה מעצמו.",
    text: "פנייה נכנסת, מקבלת תשובה ונרשמת ביומן. אני בונה, מחברת ומנהלת, ואתם פנויים ללקוחות.",
  },
  note: "במסך הגדול: המערכת של גנלי, עם נתוני הדגמה. בשאר: דוגמה.",
  /** The screens of the last picture, in the order they light up. */
  screens: {
    lead: "פנייה חדשה",
  },
  /** Requests the visitor can send into the room; the screens answer each one in turn. */
  ask: "שלחו פנייה, ותראו מה קורה:",
  pause: "עצירת התנועה",
  play: "הפעלת התנועה",
  talks: [
    { ask: "יש תור מחר?", chat: ["יש תור מחר?", "כן, ב־17:00", "מעולה!"], diary: "נרשם ביומן", remind: "תזכורת נשלחה" },
    { ask: "אפשר להזיז?", chat: ["אפשר להזיז?", "כן, לחמישי", "תודה!"], diary: "התור הוזז", remind: "תזכורת עודכנה" },
    { ask: "כמה זה עולה?", chat: ["כמה זה עולה?", "הנה המחירון", "תודה!"], diary: "נפתח מעקב", remind: "לחזור מחר" },
  ],
};

/** The old tool that each service replaces, and what it turns into. `ring` is where the thread is tied. Same ids as NIGHT_SERVICES. */
export const ONCE = {
  site: { was: "שלט על הדלת", now: "אתר שעובד", ring: 0.512 },
  booking: { was: "פנקס ועיפרון", now: "יומן שמתמלא", ring: 0.4965 },
  agent: { was: "פעמון על הדלפק", now: "סוכן שעונה", ring: 0.4995 },
  auto: { was: "שעון מעורר", now: "אוטומציה", ring: 0.499 },
  crm: { was: "מגירת כרטיסיות", now: "כרטיס לקוח חי", ring: 0.5005 },
  system: { was: "צרור מפתחות", now: "מערכת אחת", ring: 0.48 },
} as const;
