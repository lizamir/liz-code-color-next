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
  // an alarm clock on the sill
  <path
    key="2"
    fillRule="evenodd"
    d="M35 50a21 21 0 1 0 .1 0zM35 56a15 15 0 1 1-.1 0zM33 60h4v13h-4zM25 70h12v4H25zM17 47l11-7 4 6-11 7zM53 47l-11-7-4 6 11 7z"
  />,
  // curtains
  <path key="3" d="M0 0h70v5H0zM0 5h24C22 40 14 64 6 100H0zM70 5H46c2 35 10 59 18 95h6z" opacity=".8" />,
  // a table lamp
  <path key="4" d="M24 42h22l10 28H14zM33 70h4v24h-4zM22 94h26v6H22z" />,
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
