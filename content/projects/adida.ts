import type { Project } from "./types";

// Real client: Adi's handmade, personalized gifts. This is version 3 (December 2026), waiting for launch
// and not linked yet; the official address still serves version 2, the pink 3D room.
export const adida: Project = {
  slug: "adida",
  mock: "adida",
  no: "01",
  title: "ADIDA · GIFT STUDIO",
  kicker: "אתר מותג למתנות עם שם",
  summary:
    "האתר הוא קופסת מתנה שצוללים לתוכה: הסרט נפתח, עוברים מחדר לחדר, כותבים שם ורואים אותו על המתנה. ההזמנה עצמה נשלחת לעדי בוואטסאפ.",
  categories: ["web", "brand"],
  year: "2026",
  role: ["מיתוג", "עיצוב UX/UI", "פיתוח", "הדמיות מוצר"],
  stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  cover: "/work/adida.webp",
  coverAlt: "Adida: אריזת מתנה אדומה עם פפיון סאטן ורוד והכותרת ״מתנה שאין לה תאומה״",
  tone: "pink",
  featured: true,
  // at launch: remove this line and add the official address to links (and in content/night.ts)
  soon: "האתר החדש עולה בקרוב",
  links: [{ href: "https://github.com/lizamir/adida/tree/v3", label: "לצפייה בקוד", external: true }],
  challenge:
    "עדי מכינה ביד מתנות עם שם, ואין שתי מתנות זהות. הגרסה הקודמת הייתה חנות תלת ממדית שמסתובבים בה. היא הייתה שמחה, אבל הציגה מוצרים ופחות את עדי. בגרסה החדשה רצינו שירגישו את רגע הפתיחה של המתנה, ושיראו אותה עם השם עוד לפני שהיא נעשית.",
  approach: [
    "כל האתר הוא קופסה אחת. בגלילה הפפיון נפתח, צוללים דרך ארבעה חדרים לפי אירוע (לידה, גננת, חברה, בית), ובסוף הכול נכנס לקופסה והיא נסגרת.",
    "השם הוא החוט שמחבר: כותבים אותו פעם אחת בפתיחה, והוא מופיע על כל המתנות בהמשך, בארבעה סוגי כתב לבחירה.",
    "התנועה בנויה משכבות תמונה שגדלות עם הגלילה, בלי וידאו ובלי ספריית תלת מימד. מי שביקש להפחית תנועה מקבל את אותם חדרים אחד מתחת לשני.",
  ],
  highlights: [
    { title: "הדמיה עם השם", text: "בוחרים מתנה, כותבים שם ורואים איך היא תיראה." },
    { title: "הקופסה שלי", text: "אוספים כמה מתנות, והבקשה נפתחת כהודעה מוכנה לעדי." },
    { title: "לכל הגן", text: "עשר כוסות עם עשרה שמות על במה שמסתובבת, להזמנות גדולות." },
    { title: "תודות אמיתיות", text: "הודעות שעדי קיבלה, כתובות על תגי מתנה, בלי שמות." },
  ],
  gallery: [
    { src: "/work/adida-room.webp", alt: "חדר הגננת: כוס זכוכית עם השם נועה מול חלון עגול", w: 1440, h: 900 },
    { src: "/work/adida-crowd.webp", alt: "לכל הגן, לכל הצוות: כוסות עם שמות על במה ורודה", w: 1440, h: 900 },
    { src: "/work/adida-thanks.webp", alt: "הודעות תודה בכתב יד על תגי מתנה שתלויים על סרט", w: 1440, h: 900 },
    { src: "/work/adida-packing.webp", alt: "הכול נכנס: הקופסה האדומה נסגרת על המתנות", w: 1440, h: 900 },
  ],
};
