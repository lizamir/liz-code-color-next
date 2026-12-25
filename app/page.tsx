import Header from "@/components/layout/Header";
import NavPill from "@/components/night/NavPill";
import Reveal from "@/components/motion/Reveal";
import Behind from "@/components/night/Behind";
import Closing from "@/components/night/Closing";
import GanliSystem from "@/components/night/GanliSystem";
import Hero from "@/components/night/Hero";
import HowAndWho from "@/components/night/HowAndWho";
import Morning from "@/components/night/Morning";
import NightLoader from "@/components/night/NightLoader";
import OneNight from "@/components/night/OneNight";
import Questions from "@/components/night/Questions";
import Services from "@/components/night/Services";
import Sky from "@/components/night/Sky";
import Sunrise from "@/components/night/Sunrise";
import WhatsAppFloat from "@/components/night/WhatsAppFloat";
import Words from "@/components/night/Words";
import WorkPages from "@/components/night/WorkPages";

/** The business site: one night in a closed business, from the last window to a full calendar in the morning.
 *  Each section says which hour it is (data-hour) and its colors follow. The technical side lives on /dev/. */
export default function Home() {
  return (
    <>
      <NightLoader />
      <div data-hour="night">
        <Header themed={false} />
      </div>
      <main id="main">
        <Hero />
        <OneNight />
        <Behind />
        <Sunrise />
        <Morning />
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
