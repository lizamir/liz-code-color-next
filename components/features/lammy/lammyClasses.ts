// Tailwind classes of Lammy's widget, kept here so the components read as structure.

/** The fixed corner that holds Lammy, her bubbles and the chat. Above the phone's bottom nav on small screens. */
export const dock =
  "fixed bottom-[14px] end-[10px] z-[290] flex flex-col items-end mobile:bottom-[calc(80px_+_env(safe-area-inset-bottom,0px))] mobile:end-[4px] print:hidden";

/** The canvas box and the transparent button on top of it. */
export const stage = "relative h-[176px] w-[136px] mobile:h-[124px] mobile:w-[96px]";
export const avatarButton =
  "absolute inset-0 cursor-pointer rounded-[40%] border-0 [background:transparent] focus-visible:outline-[3px] focus-visible:outline-offset-[-6px] focus-visible:outline-accent";
export const nameTag =
  "pointer-events-none absolute bottom-[2px] left-1/2 [translate:-50%_0] rounded-full border border-line bg-card px-[10px] py-[2px] text-[0.78rem] font-bold whitespace-nowrap text-ink shadow-[0_6px_16px_-8px_rgba(44,21,32,0.4)]";

/** A speech bubble above Lammy (greeting and tour). */
export const bubble =
  "relative mb-1 w-[min(330px,calc(100vw_-_24px))] rounded-[24px_24px_8px_24px] border border-line bg-card p-[18px] text-ink shadow-[0_24px_60px_-24px_rgba(44,21,32,0.45)] animate-[lammy-pop_0.4s_var(--ease-spring)] [transform-origin:left_bottom]";
export const bubbleTitle = "mb-1 [font:800_1.08rem/1.3_var(--font-display)]";
export const bubbleText = "text-[1rem] leading-[1.55] text-ink-2";
export const bubbleRow = "mt-[14px] flex flex-wrap items-center gap-2";

/** Small pill buttons inside the bubbles and the chat. */
export const pill =
  "inline-flex min-h-[40px] items-center gap-[6px] rounded-full border border-line bg-card px-[14px] text-[0.92rem] font-bold text-ink [transition:background_0.2s,border-color_0.2s] hover:border-accent hover:bg-accent-soft";
export const pillDark =
  "inline-flex min-h-[40px] items-center gap-[6px] rounded-full border-0 bg-ink px-[16px] text-[0.92rem] font-bold text-on-ink [transition:transform_0.2s] hover:[transform:translateY(-1px)]";
export const pillWa =
  "inline-flex min-h-[40px] items-center gap-[6px] rounded-full border-0 bg-[#0e7a3f] px-[14px] text-[0.92rem] font-bold text-white hover:bg-[#0b6534]";

/** The chat window. */
export const panel =
  "mb-1 flex max-h-[min(580px,calc(100svh_-_200px))] w-[min(370px,calc(100vw_-_20px))] flex-col overflow-hidden rounded-[28px] border border-line bg-card text-ink shadow-[0_30px_80px_-28px_rgba(44,21,32,0.55)] animate-[lammy-pop_0.4s_var(--ease-spring)] [transform-origin:left_bottom]";
export const panelHead = "flex items-center gap-3 bg-deep px-[18px] py-[14px] text-white";
export const panelAvatar =
  "grid h-[38px] w-[38px] flex-none place-items-center rounded-full bg-[#f2dcc0] text-[1.3rem] shadow-[inset_0_-3px_0_#ee93af]";
export const closeButton =
  "ms-auto grid h-[40px] w-[40px] place-items-center rounded-full border-0 [background:transparent] text-white/80 hover:bg-white/10 hover:text-white";
export const log = "flex min-h-[180px] flex-1 flex-col gap-[10px] overflow-y-auto overscroll-contain p-[16px]";
export const msgLammy =
  "max-w-[88%] self-start rounded-[20px_20px_20px_6px] bg-accent-soft px-[14px] py-[10px] text-[0.98rem] leading-[1.55] text-ink";
export const msgVisitor =
  "max-w-[85%] self-end rounded-[20px_20px_6px_20px] bg-ink px-[14px] py-[10px] text-[0.98rem] leading-[1.5] text-on-ink";
export const typing = "flex gap-1 self-start rounded-[20px] bg-accent-soft px-[14px] py-[13px]";
export const typingDot = "h-[7px] w-[7px] rounded-full bg-accent animate-[lammy-dot_1s_infinite]";
export const chips = "flex gap-2 overflow-x-auto px-[16px] pb-[10px] [scrollbar-width:none]";
export const form = "flex items-center gap-2 border-t border-line p-[10px]";
export const input =
  "min-h-[44px] flex-1 rounded-full border border-line bg-paper px-[16px] text-[1rem] text-ink placeholder:text-muted focus:border-accent focus:outline-none";
export const send =
  "grid h-[44px] w-[44px] flex-none place-items-center rounded-full border-0 bg-accent text-on-accent disabled:opacity-40";
export const note = "px-[16px] pb-[10px] text-[0.78rem] leading-[1.4] text-muted";

/** A quiet text button ("later", "stop"). */
export const textButton =
  "ms-auto min-h-[40px] border-0 [background:transparent] px-1 text-[0.9rem] font-bold text-muted underline-offset-4 hover:underline";
