// The homepage's story: one night in a closed business, told by its appointment book.
// Every name, hour and conversation here is a demo, and the page says so next to it.

export const HERO = {
  lines: [
    ["האתר מביא", "פניות."],
    ["הסוכן עונה", "מיד."],
  ],
  lead: "אני בונה לעסקים אתר, ואת מה שעובד מאחוריו: סוכנים שעונים ללקוחות, ואוטומציות שמחברות הכול.",
  cta: "ספרו לי על העסק",
  time: "23:47",
  sign: ["סגור", "אבל הסוכן ער"],
};

export type Talk = { time: string; result: string; lines: { from: "client" | "agent"; text: string }[] };

/** Four conversations of the night. `time` moves the giant clock. */
export const TALKS: Talk[] = [
  {
    time: "23:47",
    result: "נקבע תור",
    lines: [
      { from: "client", text: "היי, יש תור לטיפול פנים ביום שלישי?" },
      { from: "agent", text: "היי! ביום שלישי פנוי ב־10:00 וב־16:30. מה נוח לך?" },
      { from: "client", text: "16:30 מעולה" },
      { from: "agent", text: "נקבע. תזכורת תגיע יום לפני." },
    ],
  },
  {
    time: "01:12",
    result: "נענתה שאלה",
    lines: [
      { from: "client", text: "איפה חונים אצלכם?" },
      { from: "agent", text: "יש חניה חינם מאחורי הבניין, הכניסה מהצד." },
      { from: "client", text: "מושלם, תודה" },
    ],
  },
  {
    time: "03:26",
    result: "הוזז תור",
    lines: [
      { from: "client", text: "אני חייבת להזיז את התור ממחר" },
      { from: "agent", text: "אין בעיה. יום חמישי ב־12:00 פנוי. להעביר?" },
      { from: "client", text: "כן, תודה!" },
      { from: "agent", text: "הועבר, והיומן כבר מעודכן." },
    ],
  },
  {
    time: "05:04",
    result: "הועבר אליכם",
    lines: [
      { from: "client", text: "יש לי רגישות בעור. הטיפול מתאים לי?" },
      { from: "agent", text: "על זה צריכה לענות בעלת העסק. העברתי לה את השאלה, והיא תחזור אליך בבוקר." },
    ],
  },
];

/** One booking, taken apart. */
export const LAYERS = [
  { icon: "site", name: "האתר", text: "הלקוחה נכנסה לאתר בטלפון, קראה על הטיפול ולחצה על כפתור אחד." },
  { icon: "agent", name: "הסוכן", text: "הוא ענה מיד, רק מתוך המידע שהעסק נתן לו, והציע שעות שבאמת פנויות." },
  { icon: "book", name: "היומן", text: "שלישי ב־16:30 נתפס. אף אחד אחר לא יכול לקבוע את אותה שעה." },
  { icon: "chat", name: "וואטסאפ", text: "אישור הגיע ללקוחה באותו רגע, ותזכורת תצא יום לפני התור." },
  { icon: "system", name: "המערכת שלכם", text: "כרטיס הלקוחה נפתח עם הפרטים, וכל מה שנאמר בשיחה שמור שם." },
] as const;

/** The week that filled up overnight (demo names). null is an hour that stays free. */
export const HOURS = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];
export const WEEK: { day: string; names: (string | null)[] }[] = [
  { day: "ראשון", names: ["נועה", "מאיה", "דנה", "שירה", null, "הילה", "תמר", "רוני", "יעל", "ליאור"] },
  { day: "שני", names: ["גלי", "אורית", "מיכל", "עדן", null, "קרן", "נטע", "ענת", "סיון", "אביב"] },
  { day: "שלישי", names: ["רותם", "אלה", "שני", "טל", null, "מור", "דפנה", "לילך", "הדר", "נגה"] },
  { day: "רביעי", names: ["ענבל", "יערה", "חן", "ורד", null, "אפרת", "שקד", "גאיה", "עמית", "רינת"] },
  { day: "חמישי", names: ["סתיו", "איילת", "זוהר", "ליהי", null, "נילי", "אסנת", "כרמל", "מירב", "טליה"] },
];

export const NIGHT_SERVICES = [
  { id: "site", name: "אתר", text: "בניית אתרים ודפי נחיתה שמסבירים במסך הראשון מה אתם עושים, ומובילים ללחיצה אחת." },
  { id: "booking", name: "וואטסאפ ויומן", text: "לקוחות בוחרים שעה פנויה, מקבלים אישור ותזכורת, והיומן מתעדכן לבד." },
  { id: "agent", name: "סוכן AI", text: "עוזר שעונה ללקוחות מתוך המידע של העסק. כשהוא לא יודע, הוא מעביר אליכם." },
  { id: "auto", name: "אוטומציות", text: "הפעולות שחוזרות על עצמן כל יום קורות לבד, מהפנייה ועד התזכורת." },
  { id: "crm", name: "CRM", text: "מקום אחד לכל הלקוחות: מי פנה, מה סוכם ומה הצעד הבא." },
  { id: "system", name: "מערכת שלמה", text: "הכול מחובר: אתר, הרשאות לפי תפקיד, תשלומים, הודעות ואוטומציות." },
] as const;

export type ServiceId = (typeof NIGHT_SERVICES)[number]["id"];

/** The real Ganli system, on demo data, as each role sees it. */
export const GANLI_ROLES = [
  {
    id: "admin",
    label: "מנהלת",
    src: "/work/ganli-role-admin.webp",
    text: "רואה את כל המשפחתון: ילדים, הרשמות, תשלומים ואוטומציות.",
  },
  {
    id: "staff",
    label: "צוות",
    src: "/work/ganli-role-staff.webp",
    text: "רואה את הקבוצה ומעדכן את היום בכמה לחיצות. כספים לא מופיעים אצלו.",
  },
  {
    id: "parent",
    label: "הורה",
    src: "/work/ganli-role-parent.webp",
    text: "רואה רק את הילד שלו: מה אכל, מתי ישן ומי אוסף היום.",
  },
] as const;

/** Works to open and try. `kind` is always shown: a client, Liz's own project, or a demo brand. */
export const NIGHT_WORK = [
  {
    slug: "adida",
    mock: "adida",
    kind: "לקוחה",
    title: "Adida",
    text: "אתר שהוא קופסת מתנה. צוללים פנימה, כותבים שם ורואים אותו על המתנה, והבקשה מגיעה לעדי בוואטסאפ.",
    soon: "עולה בקרוב",
  },
  {
    slug: "telegram-bot",
    // the same page, with its old accent colour repainted to suit this one
    mock: "bot-warm",
    kind: "לקוחה",
    title: "הסוכן של הקליניקה",
    text: "עונה בטלגרם מתוך המידע של הקליניקה, בודק מה פנוי ביומן וקובע תור רק אחרי אישור.",
  },
  {
    slug: "moked",
    mock: "moked",
    // a frame of the real recorded conversation
    screen: "/work/moked-demo-still.webp",
    kind: "פרויקט עצמאי",
    title: "מוקד",
    text: "סוכן שירות שעונה, קובע תורים ופותח פניות לצוות. שום פעולה לא יוצאת בלי אישור.",
    link: { href: "https://lizhajage.co.il/moked/demo.html", label: "לראות שיחה מוקלטת" },
  },
  {
    slug: "maagal-studio",
    mock: "maagal",
    kind: "מותג הדגמה",
    title: "מעגל",
    text: "סטודיו פילאטיס עם טבעת של שמונה אימונים. כל עיגול שבוחרים מחליף את כל המסך.",
    link: { href: "/demos/maagal/", label: "להיכנס לאתר" },
  },
  {
    slug: "glow-studio",
    mock: "glow",
    kind: "מותג הדגמה",
    title: "GLOW",
    text: "סטודיו לטיפוח באור יום. בוחרים תחום טיפול, וההסבר מתחלף במקום.",
    link: { href: "/demos/glow.html", label: "להיכנס לאתר" },
  },
];

/** What the closing sentence offers, so nobody has to start from an empty line. */
export const WISHES = ["אתר חדש", "סוכן שעונה ללקוחות", "יומן ותזכורות", "מערכת שלמה"];
