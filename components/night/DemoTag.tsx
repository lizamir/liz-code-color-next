import { cn } from "@/lib/ui/cn";

/** Says plainly that what is on screen is a demo. Text only: an outline would make it look like a button. */
export default function DemoTag({ children = "הדגמה", className }: { children?: string; className?: string }) {
  return (
    <span className={cn("inline-flex w-fit items-center gap-2 text-[1rem] leading-none text-muted", className)}>
      <i aria-hidden="true" className="block h-2 w-2 flex-none rounded-full bg-accent" />
      {children}
    </span>
  );
}
