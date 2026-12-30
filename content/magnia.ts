// The flagship: Magnia, a made-up kitchen shop with a real site, a real management system and real automations.
// It is Liz's final project at Focus AI. The page says that the shop, its clients and the kitchen photos are not real.

export const MAGNIA = {
  live: "https://magnia-site.magnia-site.workers.dev/",
  title: ["מקדימה, אתר של מטבחים.", "מאחורי החזית, כל העסק."],
  who: "פרויקט הדגל שלי: אתר, סוכן AI, מערכת ניהול ואוטומציות, במקום אחד.",
  site: "Magnia · האתר",
  panel: "Magnia · מערכת הניהול",
  /** `side` says which face of the project is on the screen */
  steps: [
    { id: "enter", name: "נכנסים", side: "site", text: "האתר נפתח בתוך המטבח. גוללים פנימה, והמגירות נפתחות." },
    {
      id: "design",
      name: "מעצבים",
      side: "site",
      text: "מטבח בתלת־ממד: מחליפים דלתות, משטח וידיות, ורואים מיד.",
    },
    { id: "talk", name: "מדברים", side: "site", text: "כמה שאלות קצרות במקום טופס. בסוף נפתח תיק, רק אם הסכימו." },
    {
      id: "handle",
      name: "מטפלים",
      side: "panel",
      text: "החזית זזה, ומאחוריה אותה לקוחה: מה ידוע, מה חסר, ומייל שמחכה לאישור.",
    },
    { id: "run", name: "מריצים", side: "panel", text: "כל האוטומציות ברשימה אחת: מה פועל, מתי, ומה עוד בטיוטה." },
    { id: "edit", name: "עורכים", side: "site", text: "בעלת העסק לוחצת על כותרת באתר, וכותבת. בלי לקרוא לי." },
  ],
  note: "Magnia היא חנות לדוגמה, פרויקט הגמר שלי ב־Focus AI. המסכים אמיתיים, השמות והפניות לדוגמה, ותמונות המטבח נוצרו ב־AI.",
  enter: "להיכנס לאתר",
  story: "איך זה בנוי",
} as const;

/** One request from the first message to a ready file (the project's own page). */
export const MAGNIA_REQUEST = {
  title: ["לקוח כותב בלילה.", "הסוכן עונה מיד."],
  who: "פנייה אחת, מההודעה הראשונה ועד תיק שמוכן לפגישה.",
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
  note: "הדגמה של המהלך. הסוכן ותמונת המטבח בנויים, ועוד לא פורסמו. תמונות המטבח נוצרו ב־AI.",
  more: "אותו סוכן יכול לענות גם בקליניקה, בסטודיו או בכל עסק שמקבל פניות.",
  cta: "אני רוצה סוכן כזה",
} as const;

/** The ten workflows in n8n, in the order a client meets them. A snapshot: update `state` and `checked` after publishing. */
export const MAGNIA_FLOWS = {
  checked: "30.12.2026",
  groups: [
    {
      who: "הלקוח",
      flows: [
        { name: "סוכן שירות הלקוחות", text: "עונה מתוך המסמכים של העסק, ומתאים חומרים מהקטלוג.", state: "draft" },
        { name: "יועץ העיצוב", text: "מי שמתלבט מקבל שניים או שלושה כיוונים.", state: "on" },
        { name: "תמונת המטבח", text: "מצילום של המטבח היום לתמונה של אותו חדר אחרי השינוי.", state: "draft" },
      ],
    },
    {
      who: "המזכירה",
      flows: [
        { name: "שמירת ליד", text: "הפרטים נשמרים רק אם הלקוח הסכים.", state: "on" },
        { name: "העברה למזכירה", text: "סיכום קצר, עם הדחיפות למעלה.", state: "on" },
        { name: "בניית תיק לקוח", text: "בודקת כל שעה מה חסר, ומנסחת מייל שמחכה לאישור.", state: "on" },
      ],
    },
    {
      who: "המתכננת",
      flows: [
        { name: "קביעת פגישה", text: "הלקוח בוחר שעה פנויה, והיא נכנסת ליומן.", state: "on" },
        { name: "הצעת מחיר", text: "כמויות פנימה, PDF החוצה. יוצא רק אחרי אישור.", state: "on" },
      ],
    },
    {
      who: "מאחורי הקלעים",
      flows: [
        { name: "טעינת מאגר הידע", text: "מכניסה למאגר את המסמכים שהסוכן עונה מהם.", state: "manual" },
        { name: "בדיקת מאגר הידע", text: "80 שאלות של לקוחות, לבדוק שהתשובה הנכונה נמצאת.", state: "manual" },
      ],
    },
  ],
  states: { on: "פועל", draft: "נבנה, עוד לא פורסם", manual: "מפעילים ידנית" },
} as const;
