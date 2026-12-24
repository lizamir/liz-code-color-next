import { ENGINE_POSTS } from "@/content";
import { edge, giant, room } from "@/components/night/look";
import { cn } from "@/lib/ui/cn";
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
        className={cn("grid scroll-mt-[60px] gap-[clamp(36px,5vw,80px)]", room)}
        id="engine-flow"
        aria-labelledby="engine-flow-title"
      >
        <div className="reveal grid gap-2">
          <h2 id="engine-flow-title" className={giant}>
            שתי אוטומציות, דמות אחת.
          </h2>
          <p className="mt-3 max-w-[60ch] text-[1.2rem] text-muted">
            ערכת המותג רצה פעם אחת ויוצרת את גיליון הדמות. המנוע רץ כל פעם שמפעילים אותו, ומצייר איתו כל שקף.
          </p>
        </div>
        <FlowDiagram />
      </section>

      <section className={cn("grid gap-[clamp(36px,5vw,80px)]", edge)} aria-labelledby="engine-posts-title">
        <div className="reveal grid gap-2">
          <h2 id="engine-posts-title" className={giant}>
            מה המנוע הכין ביום אחד.
          </h2>
          <p className="mt-3 max-w-[60ch] text-[1.2rem] text-muted">
            ארבע טיוטות משתי הרצות ב־29.11.2026, כמו שהגיעו במייל, לפני עריכה. שתיים מהן קרוסלות של 4 שקפים: אפשר לדפדף.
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
