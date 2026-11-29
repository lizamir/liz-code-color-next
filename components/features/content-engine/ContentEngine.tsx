import { ENGINE_POSTS } from "@/content";
import FlowDiagram from "./FlowDiagram";
import PostCard from "./PostCard";

/**
 * The content engine's own section on its project page: how the two workflows connect, then four real drafts
 * from one day's run, exactly as they arrived in the summary email.
 */
export default function ContentEngine() {
  return (
    <>
      <section
        className="reveal mt-16 grid scroll-mt-[120px] gap-6"
        id="engine-flow"
        aria-labelledby="engine-flow-title"
      >
        <div className="grid gap-2">
          <p className="eyebrow text-accent-ink">HOW IT RUNS</p>
          <h2
            id="engine-flow-title"
            className="tracking-[-0.03em] [font:800_clamp(1.8rem,3.4vw,2.6rem)/1.15_var(--font-display)]"
          >
            שתי אוטומציות,{" "}
            <em className="font-handwriting text-[1.2em] font-normal text-accent-ink not-italic">דמות אחת</em>
          </h2>
          <p className="max-w-[60ch] text-[1.05rem] text-muted">
            ערכת המותג רצה פעם אחת ויוצרת את גיליון הדמות. המנוע רץ כל פעם שמפעילים אותו, ומצייר איתו כל שקף.
          </p>
        </div>
        <FlowDiagram />
      </section>

      <section className="mt-16 grid gap-6" aria-labelledby="engine-posts-title">
        <div className="reveal grid gap-2">
          <p className="eyebrow text-accent-ink">REAL OUTPUT · 29.11.2026</p>
          <h2
            id="engine-posts-title"
            className="tracking-[-0.03em] [font:800_clamp(1.8rem,3.4vw,2.6rem)/1.15_var(--font-display)]"
          >
            מה המנוע הכין{" "}
            <em className="font-handwriting text-[1.2em] font-normal text-accent-ink not-italic">ביום אחד</em>
          </h2>
          <p className="max-w-[60ch] text-[1.05rem] text-muted">
            ארבע טיוטות משתי הרצות, כמו שהגיעו במייל, לפני עריכה. שתיים מהן קרוסלות של 4 שקפים: אפשר לדפדף.
          </p>
        </div>
        <div className="mx-auto grid w-full max-w-[980px] grid-cols-[repeat(2,minmax(0,1fr))] [align-items:start] gap-6 mobile:grid-cols-[1fr]">
          {ENGINE_POSTS.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </>
  );
}
