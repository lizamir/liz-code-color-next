/** The homepage's icon set: thin lines, and one filled slot in each (the light, or the booking). */
const PATHS = {
  site: (
    <>
      <rect x="6" y="10" width="36" height="28" rx="5" />
      <path d="M6 18h36M12 14h.01M17 14h.01" />
      <rect className="fill-current stroke-none" x="28" y="23" width="7" height="10" rx="2" />
    </>
  ),
  agent: (
    <>
      <path d="M8 12h32v22H24l-8 7v-7H8z" />
      <rect className="fill-current stroke-none" x="16" y="18" width="6" height="9" rx="2" />
      <rect className="fill-current stroke-none" x="26" y="18" width="6" height="9" rx="2" />
    </>
  ),
  book: (
    <>
      <rect x="7" y="10" width="34" height="31" rx="5" />
      <path d="M7 19h34M16 6v8M32 6v8" />
      <rect className="fill-current stroke-none" x="26" y="25" width="7" height="10" rx="2" />
    </>
  ),
  chat: (
    <>
      <path d="M24 7a17 17 0 0 0-14.6 25.700L7 41l8.500-2.300A17 17 0 1 0 24 7z" />
      <path d="M16 25l5 5 11-11" />
    </>
  ),
  system: (
    <>
      <rect x="7" y="8" width="14" height="32" rx="4" />
      <rect x="27" y="8" width="14" height="13" rx="4" />
      <rect className="fill-current stroke-none" x="27" y="27" width="14" height="13" rx="4" />
    </>
  ),
};
export type NightIconName = keyof typeof PATHS;

export default function NightIcon({ name, className }: { name: NightIconName; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}
