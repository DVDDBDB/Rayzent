import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { aiSolutions } from "@/data/capabilities";
import { aiPrinciples } from "@/data/ai-tools";

export const metadata = {
  title: "AI Solutions",
  description:
    "AI-powered website development, AI application development, automation, integrations, AI-assisted UI/UX design and custom AI solutions from RayzentLabs.",
  alternates: { canonical: "/ai-solutions" },
};

export default function AiSolutionsPage() {
  return (
    <main>
      <PageHero
        crumb="AI Solutions"
        eyebrow="AI Solutions"
        title="AI that does specific, useful work inside your product."
        text="Assistants grounded in your own data, document understanding, forecasting, semantic search and automation — built with evaluation, guardrails and cost control, so they hold up in production rather than in a demo."
      />

      <section className="section">
        <div className="container">
          <div className="card-grid two">
            {aiSolutions.map((item, index) => (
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
        <div className="container">
          <SectionHeader
            eyebrow="How we build AI"
            title="The rules we do not bend."
            text="AI features fail in production for predictable reasons. These are the practices that keep ours from failing."
          />
          <div className="card-grid two">
            {aiPrinciples.map((principle, i) => (
              <Reveal key={principle.title} delay={i * 60}>
                <article className="card">
                  <h3>{principle.title}</h3>
                  <p>{principle.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <p style={{ marginTop: 36 }}>
            <Link className="text-link" href="/ai-tools">
              See the full AI stack we build with <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <CTA
        title="Not sure whether AI is the right answer?"
        text="That is a fair question and we will give you a straight answer. Send us the problem and we will tell you whether AI genuinely helps, or whether ordinary software solves it better and cheaper."
      />
    </main>
  );
}
