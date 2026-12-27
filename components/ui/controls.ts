// One family for everything that can be pressed: full round ends, two heights (54 for an action, 44 for a choice),
// one text size, and the label always in the exact middle. What cannot be pressed never gets an outline.

/** a dark island that holds tabs, or the logo */
export const isle = "rounded-full border border-line bg-card p-1 text-ink";

/** the tab you are on: a quiet light surface, flat */
export const lit = "bg-[color-mix(in_srgb,var(--ink)_14%,transparent)]";

/** a tab inside an island: where am I */
export const tab =
  "inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full px-[18px] text-center leading-none font-normal text-muted [transition:color_0.2s,box-shadow_0.3s] hover:text-ink aria-current:text-ink aria-pressed:text-ink";
export const tabLit = "aria-pressed:bg-[color-mix(in_srgb,var(--ink)_14%,transparent)]";

/** a choice the visitor makes */
export const chip =
  "inline-flex min-h-[var(--tap,44px)] cursor-pointer items-center justify-center rounded-full px-5 text-center text-[1.05rem] leading-none font-normal shadow-[inset_0_0_0_1.5px_var(--edge,#8a7f78)] [transition:background_0.2s,color_0.2s,box-shadow_0.2s] hover:shadow-[inset_0_0_0_1.5px_currentColor] aria-pressed:bg-lamp aria-pressed:text-navy aria-pressed:shadow-none";
