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

/** The business site as one journey along one thread: from the bell of an old shop to the screens of today, past the
 *  tools it replaces, and up to the visitor's own name on a plate. The technical side lives on
 *  /dev/. */
export default function Home() {
  return (
    <>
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
    </>
  );
}
