import { cn } from "@/lib/ui/cn";

/**
 * A paragraph whose words fill in one by one as you scroll through it (lib/scroll-fx/fillText).
 * The text stays one real paragraph for screen readers and search; the spans only change color.
 */
export default function FillText({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <p className={cn("fill-text", className)} data-fill>
      {words.map((w, i) => (
        <span key={i} data-w>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
