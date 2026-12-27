import Hang from "@/components/thread/Hang";

/** The thread crossing from one part of the page to the next. It hums when it is touched. */
export default function Strand() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative z-3 h-0">
      <Hang className="absolute! inset-x-0 top-[-90px] h-[180px]" />
    </div>
  );
}
