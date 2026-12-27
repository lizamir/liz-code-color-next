"use client";

import { useEffect, useState } from "react";
import { NIGHT_SERVICES } from "@/content";
import DemoTag from "@/components/night/DemoTag";
import ServiceExample from "@/components/night/ServiceExample";
import { useScrollSteps } from "@/lib/hooks/useScrollSteps";

/** How long the doors take to close before the lift moves on. */
const DOORS = 420;

/**
 * The services as a lift ride through the building of the story: from a website on the ground floor up to a whole
 * system on the top one. Scrolling rides it, the floor buttons ride it too, and on every floor the doors open to a
 * small example that works.
 */
export default function Services() {
  const { step, go, motionOff, scene, stage } = useScrollSteps(NIGHT_SERVICES.length);
  // the floor behind the doors: it changes only while they are closed
  const [arrived, setArrived] = useState(0);
  const at = motionOff ? step : arrived;
  useEffect(() => {
    if (step === arrived) return;
    const t = setTimeout(() => setArrived(step), DOORS);
    return () => clearTimeout(t);
  }, [step, arrived]);

  return (
    <section id="services" data-hour="day" aria-labelledby="services-title" className="scene lift" {...scene}>
      <div ref={stage} className="scene-stage lift-stage">
        <h2 id="services-title" className="lift-title">
          <span className="block">מתחילים מאתר.</span> <span className="block">מגיעים עד מערכת שלמה.</span>
        </h2>
        <div role="group" aria-label="השירותים, קומה אחר קומה" className="lift-floors">
          {NIGHT_SERVICES.map((s, i) => (
            <button key={s.id} type="button" aria-pressed={i === step} onClick={() => go(i)} className="lift-floor">
              <b>{i + 1}</b> <span>{s.name}</span>
            </button>
          ))}
        </div>
        <div className="lift-shaft" style={{ ["--at" as string]: step }}>
          <i className="lift-rail" aria-hidden="true" />
          <div className="lift-cab" data-closed={at === step ? undefined : ""}>
            <p className="lift-now" aria-hidden="true">
              {step + 1}
            </p>
            {NIGHT_SERVICES.map((s, i) => (
              <div key={s.id} className="lift-room" data-on={i === at ? "" : undefined}>
                <h3 className="lift-name">{s.name}</h3>
                <p className="lift-text">{s.text}</p>
                <div className="min-w-0 self-start">
                  <DemoTag className="mb-3 flex mobile:mb-2 mobile:text-[0.85rem]">דוגמה, אפשר ללחוץ</DemoTag>
                  <ServiceExample id={s.id} />
                </div>
              </div>
            ))}
            <i className="lift-door" aria-hidden="true" />
            <i className="lift-door" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
