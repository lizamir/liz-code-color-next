import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Reveal from "@/components/motion/Reveal";
import NavPill from "@/components/night/NavPill";
import WhatsAppFloat from "@/components/night/WhatsAppFloat";
import DevClosing from "@/components/night/dev/DevClosing";
import DevOpening from "@/components/night/dev/DevOpening";
import HowIWork from "@/components/night/dev/HowIWork";
import LeadProject from "@/components/night/dev/LeadProject";
import Path from "@/components/night/dev/Path";
import ProjectList from "@/components/night/dev/ProjectList";
import Toolbox from "@/components/night/dev/Toolbox";
import Loader from "@/components/thread/Loader";
import Strand from "@/components/thread/Strand";
import { DEV_NAV } from "@/content";
import { pageMeta } from "@/lib/siteHead";

const TITLE = "מפתחת Full‑Stack ו‑AI";
const DESCRIPTION =
  "ליז חג׳ג׳, מפתחת Full‑Stack, יישום AI ואוטומציות: React, Next.js, TypeScript, Supabase, n8n, סוכני AI ואינטגרציות. פרויקטים, קוד וקורות חיים.";

export const metadata: Metadata = pageMeta(TITLE, DESCRIPTION, "/dev/");

/** The technical half of the site, for recruiters and dev teams: the lead project, code, tools and the path. */
export default function DevPage() {
  return (
    <>
      <Loader />
      <div data-hour="night">
        <Header nav={DEV_NAV} other={{ href: "/", label: "לבעלי עסקים" }} themed={false} />
      </div>
      <main id="main" className="dev">
        <DevOpening />
        <LeadProject />
        <Strand />
        <ProjectList />
        <HowIWork />
        <Path />
        <Toolbox />
      </main>
      <DevClosing />
      <WhatsAppFloat />
      <NavPill />
      <Reveal />
    </>
  );
}
