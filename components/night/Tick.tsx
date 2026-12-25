import { cn } from "@/lib/ui/cn";

/** The mark of a list line. */
export default function Tick({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      focusable="false"
      className={cn("mt-[0.34em] block h-[0.9em] w-[0.9em]", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 10.5l4.6 4.6L17 5.4" />
    </svg>
  );
}
