import { cn } from "@/lib/ui/cn";

/** What is going on behind each window: drawn as silhouettes against the light. */
const ROOMS = [
  // a hanging lamp over a table
  <path
    key="0"
    d="M34 0h2v24h-2zM22 36a13 12 0 0 1 26 0zM10 78h50v4H10zM16 82h3v18h-3zM51 82h3v18h-3zM30 78v-9h9v9z"
  />,
  // a plant on the sill
  <path
    key="1"
    d="M22 80h26l-4 20H26zM34 80c-2-18-16-20-19-32 12 1 19 12 20 22 0-16 1-28 10-36 4 14-3 26-7 36 4-8 11-13 18-12-3 11-12 14-19 22z"
  />,
  // someone working late
  <path key="2" d="M35 40a9 9 0 1 1 .1 0zM19 82c0-24 5-37 16-37s16 13 16 37zM4 82h62v5H4zM9 60h20l4 21H13z" />,
  // curtains
  <path key="3" d="M0 0h70v5H0zM0 5h24C22 40 14 64 6 100H0zM70 5H46c2 35 10 59 18 95h6z" opacity=".8" />,
  // a cat on the sill
  <path
    key="4"
    d="M26 100c-3-20 3-28 9-32-3-4-4-9-3-17l6 5h7l6-5c1 9 0 14-4 18 6 6 8 16 7 31zM54 100c8-2 9-12 5-20 9 7 9 20 1 20z"
  />,
  // blinds, half way down
  <path key="5" d="M0 0h70v4H0zM0 9h70v4H0zM0 18h70v4H0zM0 27h70v4H0zM0 36h70v4H0zM0 45h70v5H0zM60 50h1.6v22H60z" />,
  // a bookshelf
  <path
    key="6"
    d="M8 46h54v3H8zM8 74h54v3H8zM12 28h5v18h-5zM18 24h6v22h-6zM25 30h4v16h-4zM33 27l5-1 4 19-5 1zM48 34h10v12H48zM12 58h6v16h-6zM19 55h4v19h-4zM30 62h14v12H30zM50 56h5v18h-5zM56 59h4v15h-4z"
  />,
];

/** A window of the building: dark glass, or a lit room with something in it (see .win in motion/window.css). */
export default function Window({ room, on, className }: { room: number; on?: boolean; className?: string }) {
  return (
    <i aria-hidden="true" data-on={on ? "" : undefined} className={cn("win", className)}>
      <svg viewBox="0 0 70 100" preserveAspectRatio="xMidYMax slice" focusable="false">
        {ROOMS[room % ROOMS.length]}
      </svg>
    </i>
  );
}
