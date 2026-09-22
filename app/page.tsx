import Link from "next/link";
import {
  ArrowRight, Check, Cpu, Gauge, ShieldCheck, Sparkles,
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import ProjectRow from "@/components/ProjectRow";
import { company, stats } from "@/data/company";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { processSteps, values } from "@/data/capabilities";

export default function Home() {
  const featured = projects.slice(0, 2);

  return (
    <main>
      {/* ---------------- hero ---------------- */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="container hero-inner">
          <div>
            <div className="badge">
              <Sparkles size={14} />
              {company.tagline}
            </div>

            <h1>
              We build digital products that feel{" "}
              <span className="gradient-text">ahead of their time.</span>
            </h1>

            <p className="hero-lead">
              RayzentLabs designs and engineers AI-powered websites, mobile applications,
              automations and premium digital experiences — built around real business
              outcomes, not demos.
            </p>

            <div className="hero-actions">
              <Link className="button" href="/portfolio">
                Explore our work <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link className="button ghost" href="/contact">
                Start a project
              </Link>
            </div>

            <div className="trust-row">
              <span><Check size={15} /> AI-assisted development</span>
              <span><Check size={15} /> Modern architecture</span>
              <span><Check size={15} /> Business-first UX</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orb orb-one" aria-hidden="true" />
            <div className="orb orb-two" aria-hidden="true" />
            <div className="product-shell" aria-hidden="true">
              <div className="product-top">
                <div className="dots"><i /><i /><i /></div>
                <span>{company.domain}</span>
              </div>
              <div className="product-body">
                <div className="mini-sidebar">
                  <span className="active" /><span /><span /><span />
                </div>
                <div className="dashboard">
                  <div className="dashboard-head">
                    <div>
                      <small>AI Operations</small>
                      <h3>Workspace Intelligence</h3>
                    </div>
                    <span className="live">● Live</span>
                  </div>

                  <div className="metric-grid">
                    <div className="metric">
                      <Cpu size={18} /><span>Automation</span><strong>84%</strong>
                    </div>
                    <div className="metric">
                      <Gauge size={18} /><span>Efficiency</span><strong>+41%</strong>
                    </div>
                    <div className="metric">
                      <ShieldCheck size={18} /><span>Uptime</span><strong>99.9%</strong>
                    </div>
                  </div>

                  <div className="ai-panel">
                    <div className="ai-pulse"><Sparkles size={17} /></div>
                    <div>
                      <small>AI copilot</small>
                      <p>Analyzing workflow and suggesting next actions…</p>
                    </div>
                  </div>

                  <div className="chart">
                    {[36, 48, 42, 62, 54, 76, 68, 87, 79, 94].map((v, i) => (
                      <span key={i} style={{ height: `${v}%` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- strip ---------------- */}
      <section className="logo-strip">
        <div className="container strip-inner">
          <span>AI PRODUCTS</span>
          <span>WEB SYSTEMS</span>
          <span>MOBILE APPS</span>
          <span>UI / UX</span>
          <span>AUTOMATION</span>
          <span>MODERN STACKS</span>
        </div>
      </section>

      {/* ---------------- services ---------------- */}
      <section className="section" id="services">
        <div className="container">
          <SectionHeader
            eyebrow="What we build"
            title="Technology with a clear business purpose."
            text="We combine product thinking, design and engineering to build useful digital systems — not just attractive screens."
          />

          <div className="card-grid">
            {services.slice(0, 6).map((service, index) => (
              <Reveal key={service.slug} delay={index * 60}>
                <article className="card">
                  <div className="icon-box"><Icon name={service.icon} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <span className="card-index">0{index + 1}</span>
                </article>
              </Reveal>
            ))}
          </div>

          <p style={{ marginTop: 32 }}>
            <Link className="text-link" href="/services">
              See all services in detail <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      {/* ---------------- stats ---------------- */}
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

      {/* ---------------- featured work ---------------- */}
      <section className="section" id="work">
        <div className="container">
          <SectionHeader
            eyebrow="Selected work"
            title="Products designed to solve real problems."
            text="Every case study covers the business purpose, the AI features shipped, the tools we used to build it and how the design decisions were made."
          />

          <div className="project-list">
            {featured.map((project) => (
              <Reveal key={project.slug}>
                <ProjectRow project={project} />
              </Reveal>
            ))}
          </div>

          <p style={{ marginTop: 40 }}>
            <Link className="button ghost" href="/portfolio">
              View the full portfolio <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      {/* ---------------- process ---------------- */}
      <section className="section section-alt" id="process">
        <div className="container">
          <SectionHeader
            eyebrow="How we work"
            title="From idea to launch, without unnecessary complexity."
            text="Six stages, each ending in something you can see, use or measure."
          />

          <div className="process-grid">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 50}>
                <article className="process-card">
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                  <div className="process-outputs">
                    {step.outputs.map((o) => (
                      <span key={o}>{o}</span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- why us ---------------- */}
      <section className="section">
        <div className="container split">
          <div>
            <div className="eyebrow">Why RayzentLabs</div>
            <h2>AI is not the product. The outcome is.</h2>
            <p className="lead" style={{ marginTop: 16 }}>
              We use AI heavily — in how we build and in what we ship. What we do not do is
              use it as decoration. Every AI feature has to make the product measurably more
              capable, or it does not go in.
            </p>
            <p style={{ marginTop: 28 }}>
              <Link className="text-link" href="/ai-tools">
                See the AI tools behind our work <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </p>
          </div>

          <div className="principle-list">
            {values.slice(0, 4).map((value) => (
              <div className="principle" key={value.title}>
                <Check size={18} aria-hidden="true" />
                <div>
                  <h3>{value.title}</h3>
                  <p>{value.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
