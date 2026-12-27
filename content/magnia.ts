// The flagship: an agent and an automation that take one request from the first message to a ready file.
// Magnia is a made-up kitchen shop, Liz's final project at Focus AI, and it is still being built. The page says both.

export const MAGNIA = {
  title: ["לקוח כותב בלילה.", "הסוכן עונה מיד."],
  who: "פרויקט הדגל שלי, בבנייה עכשיו: סוכן AI ואוטומציה לחנות מטבחים.",
  steps: [
    { id: "answer", name: "עונה מיד", text: "בכל שעה, ורק מתוך המידע של העסק. מה שהוא לא יודע עובר לצוות." },
    { id: "ask", name: "לוקח פרטים", text: "שאלה אחת בכל פעם, ושומר רק אחרי שהלקוח הסכים." },
    { id: "show", name: "מראה את התוצאה", text: "הלקוח שולח תמונה של המטבח, ורואה איך הוא יכול להיראות." },
    { id: "hand", name: "מעביר לאדם", text: "המזכירה מקבלת פנייה מסודרת, ומאשרת כל מייל לפני שהוא יוצא." },
    { id: "file", name: "סוגר את התיק", text: "האוטומציה משלימה מה שחסר, ולפגישה מגיעים עם תיק מלא." },
  ],
  chat: {
    time: "22:00",
    lines: [
      { me: true, text: "היי, בא לי לחדש את המטבח" },
      { me: false, text: "איזה כיף! מחליפים חזיתות, או מטבח חדש?" },
    ],
  },
  answers: [
    ["סוג העבודה", "מטבח חדש"],
    ["מתי צריך", "אפריל"],
    ["מה חשוב", "מקום אחסון"],
  ],
  /** what opens in the new kitchen, one after the other */
  parts: [
    { id: "lift", name: "חזיתות שעולות" },
    { id: "drawers", name: "מגירות עם חלוקה פנימית" },
    { id: "bins", name: "מיון פסולת" },
    { id: "pantry", name: "מזווה ומדפי פינה נשלפים" },
    { id: "plinth", name: "מגירה בתוך הסוקל" },
  ],
  open: "לפתוח הכול",
  close: "לסגור הכול",
  slide: "למשוך את החוט בין המטבח לפני ואחרי",
  mail: { to: "למזכירה", title: "פנייה חדשה: מטבח חדש", text: "נוח לדבר אחרי 17:00", ok: "ממתין לאישור שלך" },
  file: { title: "תיק מוכן לפגישה", rows: ["פרטים ומידות", "חומרים שנבחרו", "תמונת המטבח", "שאלות לפגישה"] },
  note: "Magnia היא חנות לדוגמה, פרויקט הגמר שלי ב־Focus AI. תמונות המטבח נוצרו ב־AI, להמחשה.",
  more: "אותו סוכן יכול לענות גם בקליניקה, בסטודיו או בכל עסק שמקבל פניות.",
  cta: "אני רוצה סוכן כזה",
} as const;
