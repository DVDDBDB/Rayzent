import Link from "next/link";
import { ArrowRight, Check, Target, Eye } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { company, stats } from "@/data/company";
import { processSteps, values } from "@/data/capabilities";

export const metadata = {
  title: "About RayzentLabs",
  description:
    "RayzentLabs is an AI-native digital product studio building websites, mobile applications, automations and premium digital experiences for businesses that want to move faster.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        crumb="About"
        eyebrow="About RayzentLabs"
        title="A studio built around AI, engineering and design judgement."
        text="We are a small, senior team that builds digital products end to end — strategy, interface design, engineering, AI integration and launch. AI sits in our workflow and in what we ship, but every decision is still made by someone who is accountable for the result."
      />

      <section className="section">
        <div className="container split">
          <div>
            <div className="eyebrow">Who we are</div>
            <h2>Built for businesses that need software to actually work.</h2>
          </div>
          <div style={{ display: "grid", gap: 20 }}>
            <p className="lead">
              RayzentLabs started from a simple observation: most businesses do not need
              another dashboard or another AI demo. They need the specific system that
              removes the specific friction costing them time and money every week.
            </p>
            <p className="lead">
              So we work the way a product team works rather than the way an agency does.
              We spend the first week understanding the business, we design the flow before
              the screens, we build in stages you can see working, and we stay honest about
              what a decision costs as well as what it gains.
            </p>
            <p className="lead">
              AI runs through all of it — accelerating how we build, and powering features
              inside the products we ship. What has not changed is who is responsible for
              the outcome.
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight section-alt">
        <div className="container">
          <div className="stat-grid">
            {stats.map((stat) => (
              <div className="stat" key={stat.value}>
                <strong className="gradient-text">{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card-grid two">
            <Reveal>
              <article className="card">
                <div className="icon-box"><Eye size={22} aria-hidden="true" /></div>
                <h3>Our vision</h3>
                <p>
                  A world where a small business can run on software as capable as
                  anything an enterprise buys — because AI has collapsed the cost of
                  building it properly, and because someone took the care to design it well.
                </p>
              </article>
            </Reveal>
            <Reveal delay={80}>
              <article className="card">
                <div className="icon-box"><Target size={22} aria-hidden="true" /></div>
                <h3>Our mission</h3>
                <p>
                  To build AI-powered websites, applications and automations that pay for
                  themselves — engineered to a standard another team could inherit, and
                  designed so the people using them never have to think about the technology.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow="What we focus on"
            title="AI, applications and digital innovation."
            text="Three areas where we think we add the most value, and where most of our work sits."
          />

          <div className="card-grid">
            {[
              {
                title: "Artificial intelligence",
                text: "Assistants grounded in your own data, document understanding, forecasting, semantic search and automation that removes repetitive work — engineered with evaluation sets, guardrails and cost control, not just a prompt and hope.",
              },
              {
                title: "Applications & platforms",
                text: "Web and mobile applications with real backends: authentication, roles, payments, offline behaviour and documented APIs, built so a second developer could pick them up without a handover call.",
              },
              {
                title: "Digital innovation",
                text: "Turning an operational problem into a product. We prototype fast, put something real in front of users early, and grow the system on evidence instead of assumption.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 70}>
                <article className="card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="How we work"
            title="Six stages, each ending in something real."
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
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeader eyebrow="What we believe" title="The principles we actually hold to." />
          <div className="card-grid">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 50}>
                <article className="card">
                  <div className="icon-box"><Check size={20} aria-hidden="true" /></div>
                  <h3>{value.title}</h3>
                  <p>{value.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <p style={{ marginTop: 36 }}>
            <Link className="text-link" href="/portfolio">
              See how this shows up in our work <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <CTA
        title="Want to know if we are a fit?"
        text={`Send us the problem rather than the spec. ${company.responseTime}`}
      />
    </main>
  );
}
