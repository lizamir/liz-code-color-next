import localFont from "next/font/local";
import Header from "@/components/layout/Header";
import NavPill from "@/components/night/NavPill";
import Reveal from "@/components/motion/Reveal";
import GanliSystem from "@/components/night/GanliSystem";
import HowAndWho from "@/components/night/HowAndWho";
import Questions from "@/components/night/Questions";
import WhatsAppFloat from "@/components/night/WhatsAppFloat";
import Closing from "@/components/thread/Closing";
import Film from "@/components/thread/Film";
import Loader from "@/components/thread/Loader";
import Magnia from "@/components/thread/Magnia";
import Reel from "@/components/thread/Reel";
import Services from "@/components/thread/Services";
import Strand from "@/components/thread/Strand";
import Words from "@/components/thread/Words";

// the quiet weight of Ribua, for every headline after the opening
const fine = localFont({
  variable: "--font-ribua-fine",
  src: [{ path: "./fonts/ribua/Ribua-Regular.woff2", weight: "400" }],
  display: "swap",
});

/** The business site as one journey along one thread: from the bell of an old shop to the screens of today, past the
 *  tools it replaces, and up to the visitor's own name on a plate. `data-world` repaints the tokens for this page
 *  (motion/thread.css). The technical side lives on /dev/. */
export default function Home() {
  return (
    <div data-world="thread" className={fine.variable}>
      <Loader />
      <div data-hour="night">
        <Header themed={false} />
      </div>
      <main id="main">
        <Film />
        <Services />
        <Magnia />
        <GanliSystem />
        <Strand />
        <Words />
        <Reel />
        <Strand />
        <HowAndWho />
        <Questions />
      </main>
      <Closing />
      <WhatsAppFloat />
      <NavPill />
      <Reveal />
    </div>
  );
}
