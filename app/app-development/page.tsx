import { Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { appCapabilities, appFaqs } from "@/data/capabilities";

export const metadata = {
  title: "App Development",
  description:
    "Android and iOS applications, AI-powered mobile apps, custom app development, user-friendly interfaces and API integrations built by RayzentLabs.",
  alternates: { canonical: "/app-development" },
};

const appStack = [
  "React Native", "Expo", "TypeScript", "Progressive Web Apps",
  "Node.js", "FastAPI", "MongoDB", "PostgreSQL",
  "Push notifications", "OTP & SMS", "Payment gateways", "Offline sync",
];

export default function AppDevelopmentPage() {
  return (
    <main>
      <PageHero
        crumb="App Development"
        eyebrow="App Development"
        title="Applications people keep on their home screen."
        text="Android and iOS from one codebase, backed by a documented API, designed for the real conditions of use — one hand, bright sunlight, patchy signal and a user in a hurry."
      />

      <section className="section">
        <div className="container">
          <div className="card-grid two">
            {appCapabilities.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <article className="card">
                  <span className="card-index">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                  <ul className="check-list">
                    {item.points.map((point) => (
                      <li key={point}>
                        <Check size={15} aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <div>
            <SectionHeader
              eyebrow="Technology"
              title="One codebase, both stores, one API."
              text="Cross-platform by default, native where a feature genuinely needs it, and a shared backend so business logic exists in exactly one place."
            />
          </div>
          <div className="stack-cloud">
            {appStack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Questions" title="What clients usually ask first." />
          <div className="faq-list">
            {appFaqs.map((faq) => (
              <article className="faq-item" key={faq.q}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Got an app idea that needs to become real?"
        text="Tell us what it needs to do and who will use it. We will map the smallest version worth shipping and what it takes to get there."
      />
    </main>
  );
}
