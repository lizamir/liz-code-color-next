import { cn } from "@/lib/ui/cn";

/** Says plainly that what is on screen is a demo. */
export default function DemoTag({ children = "הדגמה", className }: { children?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-[8px] border-[1.5px] border-current px-2.5 py-1 text-[0.95rem] leading-none font-bold",
        className,
      )}
    >
      {children}
    </span>
  );
}
