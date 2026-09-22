import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { services } from "@/data/services";
import { processSteps } from "@/data/capabilities";

export const metadata = {
  title: "Services",
  description:
    "AI development, website development, mobile app development, UI/UX design, AI automation, software development, API integration and custom digital solutions.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        crumb="Services"
        eyebrow="Services"
        title="Everything needed to take a product from idea to live."
        text="Eight services that combine into one delivery team. Most engagements use several of them, so nothing gets lost in a handoff between vendors."
      />

      <section className="section">
        <div className="container">
          <div className="card-grid two">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 50}>
                <article className="card" id={service.slug}>
                  <span className="card-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="icon-box"><Icon name={service.icon} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <ul className="check-list">
                    {service.deliverables.map((item) => (
                      <li key={item}>
                        <Check size={15} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p style={{ marginTop: 18, fontSize: "0.85rem", color: "var(--text-muted)" }}>
                    <strong style={{ color: "var(--cyan)" }}>Best for: </strong>
                    {service.bestFor}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow="Engagement"
            title="How a project actually runs."
            text="The same six stages whether we are building a marketing site or a multi-role platform — the depth changes, the shape does not."
          />
          <div className="timeline">
            {processSteps.map((step) => (
              <div className="timeline-item" key={step.number}>
                <div className="timeline-step">{step.number} · {step.title}</div>
                <div>
                  <p>{step.detail}</p>
                  <div className="process-outputs" style={{ marginTop: 12 }}>
                    {step.outputs.map((o) => <span key={o}>{o}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p style={{ marginTop: 36 }}>
            <Link className="text-link" href="/portfolio">
              See these services applied in real projects <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <CTA
        title="Not sure which of these you need?"
        text="Most clients are not, at the start. Describe the outcome you want and we will tell you which pieces are actually required — and which ones you can skip."
      />
    </main>
  );
}
