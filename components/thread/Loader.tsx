import Wordmark from "@/components/ui/Wordmark";
import { SITE } from "@/content";

/**
 * The opening: one thread writes the name across the dark, its end lights up, and the first picture comes out. Pure CSS (motion/thread.css) on the timing of motion/intro.css, once per visit; a click or a key skips it.
 */
export default function Loader() {
  return (
    <div className="intro thread-intro" aria-hidden="true">
      <div className="intro-base" />
      <div className="intro-logo" dir="ltr">
        <Wordmark draw />
        <small dir="auto">{SITE.tagline}</small>
      </div>
    </div>
  );
}
