import { useRef, type MouseEvent, type PointerEvent } from "react";

type Slide = {
  /** where the finger is, and how far it came since it took hold */
  move: (x: number, dx: number) => void;
  /** the finger let go (or the page took over) after a real slide */
  end?: () => void;
  off?: boolean;
};

/**
 * Sliding something sideways with a finger or a mouse, from any point on it. Up and down stays with the page (give the
 * element `touch-action: pan-y`), a small move is still a tap, and letting go of a slide is not a click.
 */
export function useSlide({ move, end, off }: Slide) {
  const held = useRef<{ x: number; id: number; far: boolean } | null>(null);
  const slid = useRef(false);
  const drop = () => {
    const h = held.current;
    held.current = null;
    if (!h?.far) return;
    slid.current = true;
    setTimeout(() => (slid.current = false), 60);
    end?.();
  };
  return {
    onPointerDown(e: PointerEvent<HTMLElement>) {
      if (off || e.button) return;
      held.current = { x: e.clientX, id: e.pointerId, far: false };
    },
    onPointerMove(e: PointerEvent<HTMLElement>) {
      const h = held.current;
      if (!h || h.id !== e.pointerId) return;
      // a mouse that was let go outside is no longer holding
      if (!e.buttons) return drop();
      const dx = e.clientX - h.x;
      if (!h.far) {
        if (Math.abs(dx) < 6) return;
        h.far = true;
        e.currentTarget.setPointerCapture(e.pointerId);
      }
      move(e.clientX, dx);
    },
    onPointerUp: drop,
    onPointerCancel: drop,
    onClickCapture(e: MouseEvent) {
      if (!slid.current) return;
      slid.current = false;
      e.preventDefault();
      e.stopPropagation();
    },
  };
}
