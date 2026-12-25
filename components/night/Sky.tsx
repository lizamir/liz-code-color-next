/** The hour between two parts of the page: evening falls or the sun comes up, so no color meets its opposite. */
export default function Sky({ to, end }: { to: "evening" | "sunrise"; end?: string }) {
  return (
    <div aria-hidden="true" className={`sky sky-${to}`} style={end ? { ["--sky-end" as string]: end } : undefined} />
  );
}
