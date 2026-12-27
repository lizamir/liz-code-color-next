/** The type and spacing every page of the night shares. */
export const edge = "px-[clamp(18px,4vw,64px)]";
export const room = `${edge} py-[clamp(80px,11vw,168px)]`;
export const giant =
  "font-heading text-[length:clamp(2.5rem,5.8vw,6rem)] leading-[1.1] font-black [text-wrap:balance] mobile:text-[length:10.4vw]";
export const itemTitle = "font-heading text-[length:clamp(1.55rem,2.4vw,2.3rem)] leading-[1.15] font-black";
/** the brand's shape: a window at night, a booking in the morning */
export const window_ = "aspect-[0.7] rounded-[26%/18%]";
export const mainButton = "btn rounded-[12px] bg-accent text-on-accent";
/** The same button on a dark hour, where the ink would sink into the background. */
export const lightButton = "btn rounded-[12px] bg-white text-navy";
export const quietLink =
  "inline-flex min-h-[50px] min-w-[44px] items-center justify-center gap-2 border-b-2 border-current text-[1.1rem] font-bold [transition:color_0.2s,border-color_0.2s] hover:border-accent hover:text-accent-ink";
