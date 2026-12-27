import Header from "@/components/layout/Header";
import NavPill from "@/components/night/NavPill";
import Reveal from "@/components/motion/Reveal";
import Closing from "@/components/night/Closing";
import GanliSystem from "@/components/night/GanliSystem";
import HowAndWho from "@/components/night/HowAndWho";
import NightLoader from "@/components/night/NightLoader";
import Questions from "@/components/night/Questions";
import Services from "@/components/night/Services";
import Sky from "@/components/night/Sky";
import WhatsAppFloat from "@/components/night/WhatsAppFloat";
import WindowStory from "@/components/night/WindowStory";
import Words from "@/components/night/Words";
import WorkPages from "@/components/night/WorkPages";

/** The business site as one story in one building: a night of three windows, a lift ride through the services, a shop
 *  that is built while you scroll, and the visitor's own name on its sign. Each section says which hour it is
 *  (data-hour) and its colors follow. The technical side lives on /dev/. */
export default function Home() {
  return (
    <>
      <NightLoader />
      <div data-hour="night">
        <Header themed={false} />
      </div>
      <main id="main">
        <WindowStory />
        <Services />
        <GanliSystem />
        <Words />
        <Sky to="evening" />
        <WorkPages />
        <HowAndWho />
        <Questions />
        <Sky to="sunrise" />
      </main>
      <Closing />
      <WhatsAppFloat />
      <NavPill />
      <Reveal />
    </>
  );
}
