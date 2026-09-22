import { Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { webCapabilities, webFaqs } from "@/data/capabilities";

export const metadata = {
  title: "Web Development",
  description:
    "Modern responsive websites, business websites, SaaS platforms, AI-powered websites and custom web applications built with Next.js, React and TypeScript.",
  alternates: { canonical: "/web-development" },
};

const stack = [
  "Next.js", "React", "TypeScript", "Node.js", "Tailwind / CSS Modules",
  "PostgreSQL", "MongoDB", "Prisma", "REST & GraphQL", "Vercel", "Docker", "Playwright",
];

export default function WebDevelopmentPage() {
  return (
    <main>
      <PageHero
        crumb="Web Development"
        eyebrow="Web Development"
        title="Websites and web applications built to perform, not just to look finished."
        text="Server-rendered, responsive and measured against real Core Web Vitals. Componentised so your team can extend it, and structured so search engines and AI answer engines can actually read it."
      />

      <section className="section">
        <div className="container">
          <div className="card-grid two">
            {webCapabilities.map((item, index) => (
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
              title="Modern tools, chosen for the problem."
              text="We do not pick a stack because it is fashionable. We pick what will still be maintainable in three years, and what your next developer will recognise."
            />
          </div>
          <div className="stack-cloud">
            {stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Questions" title="What clients usually ask first." />
          <div className="faq-list">
            {webFaqs.map((faq) => (
              <article className="faq-item" key={faq.q}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Need a website that earns its keep?"
        text="Send us your current site or the brief for the new one. We will come back with an honest read on what to fix, what to rebuild and what to leave alone."
      />
    </main>
  );
}
