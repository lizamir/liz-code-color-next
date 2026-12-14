import { SERVICES } from "@/content";
import ServicesAccordion from "./ServicesAccordion";

type Props = { items?: typeof SERVICES; id?: string; eyebrow?: string; lead?: string };

/** The list of services. The props let the technical page show its own version. */
export default function Services({
  items = SERVICES,
  id = "services",
  eyebrow = "מה אני בונה",
  lead = "ארבעה דברים שאני בונה לעסקים, ומה תקבלו מכל אחד.",
}: Props) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 id={`${id}-title`} className="title">
              מה נבנה <em>יחד?</em>
            </h2>
          </div>
          <p className="lead">{lead}</p>
        </div>

        <ServicesAccordion items={items} />
      </div>
    </section>
  );
}
