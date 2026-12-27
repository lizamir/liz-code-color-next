import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Reveal from "@/components/motion/Reveal";
import NightFooter from "@/components/night/NightFooter";
import { giant } from "@/components/night/look";
import { SITE } from "@/content";
import { pageMeta } from "@/lib/siteHead";

export const metadata: Metadata = pageMeta(
  "הצהרת נגישות",
  "הצהרת הנגישות של האתר של ליז חג׳ג׳: מה נעשה, נקודות לתשומת לב ואיך פונים.",
  "/accessibility/",
);

/** The accessibility statement page. */
export default function AccessibilityStatement() {
  return (
    <>
      <div data-hour="night">
        <Header home={false} themed={false} />
      </div>
      <main
        id="main"
        data-hour="day"
        className="grid gap-[clamp(36px,4vw,64px)] px-[clamp(18px,4vw,64px)] pt-[150px] pb-[clamp(80px,10vw,150px)] text-[1.15rem] leading-[1.65] [&_a]:inline-flex [&_a]:min-h-[44px] [&_a]:items-center [&_a]:text-accent-ink [&_a]:underline [&_a]:underline-offset-[0.2em] [&_h2]:mb-4 [&_h2]:font-heading [&_h2]:text-[length:clamp(1.7rem,3vw,2.9rem)] [&_h2]:leading-[1.15] [&_h2]:font-black [&_section]:max-w-[68ch] [&_ul]:grid [&_ul]:gap-3 [&_ul]:ps-[22px]"
      >
        <div>
          <h1 className={giant}>הצהרת נגישות</h1>
          <p className="mt-6 max-w-[52ch] text-[length:clamp(1.25rem,1.8vw,1.7rem)] leading-[1.5]">
            אני רוצה שכל אחד ואחת יוכלו להכיר את העבודות שלי ולפנות אליי, בלי קשר ליכולות או למכשיר. כך האתר בנוי:
          </p>
        </div>

        <section>
          <h2>מה נעשה</h2>
          <ul>
            <li>
              מבנה כותרות וסימון (landmarks) ברורים, קישור ״דילוג לתוכן הראשי״, וניווט מלא במקלדת עם סימון מיקוד בולט.
            </li>
            <li>
              האתר נבנה ונבדק מול רמה AA של WCAG 2.1, הכוללת את דרישות התקן הישראלי ת״י 5568 שתקנות הנגישות מפנות אליו.
              הניגודיות נמדדה בכל עמודי האתר.
            </li>
            <li>
              תפריט נגישות בפינת המסך: הגדלת טקסט (ארבע דרגות), ניגודיות גבוהה, הדגשת קישורים, ריווח שורות ואותיות
              ועצירת אנימציות. כשהאנימציות עצורות, בעמודי הפרויקטים מוצג צילום של הדמו, ואפשר להפעיל אותו בלחיצה.
            </li>
            <li>האתר מכבד את הגדרת ״הפחתת תנועה״ של המכשיר: הגלילה החלקה והאנימציות נעצרות והתוכן זהה.</li>
            <li>הכפתורים והקישורים המרכזיים בגודל נוח למגע (44 פיקסלים), והאתר מותאם לטלפון, לטאבלט ולמחשב.</li>
            <li>
              בעמוד הבית ובעמוד למגייסים יש סצנות שמתקדמות עם הגלילה. אפשר להתקדם בהן גם בכפתורים ובמקלדת, וכשהתנועה
              עצורה הן מוצגות כחלקים רגילים בעמוד.
            </li>
            <li>אין חובה להשתמש בעכבר: גם הדוגמאות של השירותים, החלפת התפקיד והמשפט שהופך להודעה פועלים במקלדת.</li>
          </ul>
        </section>

        <section>
          <h2>נקודות לתשומת לב</h2>
          <ul>
            <li>
              הדמואים של הפרויקטים (בתיקייה demos) הם הדגמות עצמאיות. צריכים מידע מתוך דמו בדרך אחרת? כתבו לי ואשלח
              תיאור או צילומים.
            </li>
            <li>הבדיקה נעשתה על ידי, עם כלים אוטומטיים ובמעבר במקלדת, ואני ממשיכה לבדוק ולעדכן.</li>
          </ul>
        </section>

        <section>
          <h2>השירות עצמו</h2>
          <p>
            העבודה איתי כולה מרחוק, ואין מקום פיזי שמקבל קהל. אפשר לבחור מה שנוח: וואטסאפ, מייל, טלפון או שיחת וידאו.
          </p>
        </section>

        <section>
          <h2>פנייה בנושא נגישות</h2>
          <p className="mb-4">
            נתקלתם בקושי? ספרו לי באיזה עמוד ומה קרה, ואטפל בזה. האחראית לנגישות באתר: {SITE.person}.
          </p>
          <ul>
            <li>
              מייל: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              וואטסאפ:{" "}
              <a href={SITE.whatsapp}>
                <bdi>{SITE.phone}</bdi>
              </a>
            </li>
            <li>עדכון אחרון של ההצהרה: דצמבר 2026</li>
          </ul>
        </section>
      </main>
      <div data-hour="dawn" className="overflow-hidden pt-[clamp(40px,5vw,80px)]">
        <NightFooter base="/" />
      </div>
      <Reveal />
    </>
  );
}
