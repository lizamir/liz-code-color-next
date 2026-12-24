import { cn } from "@/lib/ui/cn";

/** The sign on the shop door: two strings and a board. Changing the words flips the board. */
export default function ShopSign({
  title,
  note,
  swing,
  className,
}: {
  title: string;
  note: string;
  swing?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("shop-sign", className)} data-swing={swing ? "" : undefined} aria-hidden="true">
      <div
        key={title}
        className="sign-flip rounded-[22px] bg-[linear-gradient(170deg,#fffdf7,#ece6d6)] px-3 pt-10 pb-5 text-center text-navy shadow-[inset_0_0_0_6px_#fff8,inset_0_-5px_0_#cfc6af,0_24px_30px_-12px_#0008]"
      >
        <b className="block font-heading text-[length:var(--sign,5.6rem)] leading-[1.12] font-black">{title}</b>
        <span className="text-[1.05rem] font-bold">{note}</span>
      </div>
    </div>
  );
}
