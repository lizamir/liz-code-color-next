/** The hour between two parts of the page: evening falls or the sun comes up, so no color meets its opposite.
 *  `start` and `end` are the papers of its neighbours, when they differ from the usual ones. */
export default function Sky({ to, start, end }: { to: "evening" | "sunrise"; start?: string; end?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`sky sky-${to}`}
      style={{ ["--sky-start" as string]: start, ["--sky-end" as string]: end }}
    />
  );
}
