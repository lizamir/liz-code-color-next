// The homepage's opening story: three windows light up in one night, and the building turns out to be the calendar.
// Every name, hour and conversation is a demo, and the page says so.

export const STORY_DAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי"];
export const STORY_HOURS = ["10:00", "12:00", "14:30", "16:30"];
/** Who else is in the calendar in the morning, hour by hour (the three night slots are filled by the story). */
export const STORY_NAMES = [
  ["מאיה", "גלי", "רותם", "ענבל", "סתיו"],
  ["שירה", "אורית", "טל", "", "איילת"],
  ["הילה", "קרן", "מור", "אפרת", ""],
  ["תמר", "נטע", "לילך", "גאיה", "ליהי"],
];

export type Line = { from: "client" | "agent"; text: string };
export type Choice = { label: string; reply: Line[]; row: number; note?: string };
export type Night = {
  time: string;
  who: string;
  col: number;
  /** the window that lights up */
  row: number;
  ask: Line[];
  /** what the visitor is asked to do */
  prompt: string;
  choices: Choice[];
};

export const NIGHTS: Night[] = [
  {
    time: "23:47",
    who: "נועה",
    col: 2,
    row: 3,
    ask: [
      { from: "client", text: "היי, יש תור לטיפול פנים ביום שלישי?" },
      { from: "agent", text: "היי! ביום שלישי פנוי ב־10:00 וב־16:30. מה נוח לך?" },
    ],
    prompt: "בחרו לנועה שעה",
    choices: [
      {
        label: "10:00",
        row: 0,
        reply: [
          { from: "client", text: "10:00 מעולה" },
          { from: "agent", text: "נקבע. תזכורת תגיע יום לפני." },
        ],
      },
      {
        label: "16:30",
        row: 3,
        reply: [
          { from: "client", text: "16:30 מעולה" },
          { from: "agent", text: "נקבע. תזכורת תגיע יום לפני." },
        ],
      },
    ],
  },
  {
    time: "01:12",
    who: "רוני",
    col: 3,
    row: 1,
    ask: [{ from: "client", text: "אפשר לקבוע לרביעי ב־12:00? ואיפה חונים אצלכם?" }],
    prompt: "הסוכן מחפש במידע של העסק",
    choices: [
      {
        label: "לתת לו לענות",
        row: 1,
        reply: [
          { from: "agent", text: "יש חניה חינם מאחורי הבניין, הכניסה מהצד. וקבעתי לך לרביעי ב־12:00." },
          { from: "client", text: "מושלם, תודה" },
        ],
      },
    ],
  },
  {
    time: "05:04",
    who: "דנה",
    col: 4,
    row: 2,
    ask: [
      { from: "client", text: "יש לי רגישות בעור. הטיפול מתאים לי?" },
      { from: "agent", text: "על זה צריכה לענות בעלת העסק. העברתי לה את השאלה." },
    ],
    prompt: "הסוכן לא מנחש. ההחלטה שלכם",
    choices: [
      {
        label: "מתאים, לקבוע לה",
        row: 2,
        reply: [{ from: "agent", text: "בעלת העסק אישרה. קבעתי לך לחמישי ב־14:30." }],
      },
      {
        label: "אחזור אליה בבוקר",
        row: 2,
        note: "לחזור לדנה",
        reply: [{ from: "agent", text: "בעלת העסק תחזור אליך בבוקר. שמרתי לך את חמישי ב־14:30." }],
      },
    ],
  },
];

/** What is said beside the building, between one window and the next. */
export const BETWEEN = [
  { title: "החלון הפך לתור.", text: "אף אחד לא התעורר. ובינתיים נדלק עוד חלון." },
  { title: "עוד שעה נתפסה.", text: "כל חלון בבניין הוא שעה ביומן. אחד אחרון דולק." },
  { title: "נגמר הלילה.", text: "נשאר רק להפוך את השלט." },
];
export const MORNING = {
  title: ["בוקר טוב.", "היומן מלא."],
  text: "החלונות הצהובים הם מה שקרה הלילה, בזמן שישנתם.",
};
