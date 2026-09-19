import {
  ArrowRight,
  Bot,
  Code2,
  Layers3,
  Smartphone,
  Sparkles,
  WandSparkles,
  Workflow,
  Check,
  Cpu,
  Gauge,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import SectionHeader from "@/components/SectionHeader";
import { projects, services, stack } from "@/data/site";

const icons = [Bot, Code2, Smartphone, Layers3, Workflow, WandSparkles];

export default function Home() {
  return (
    <main id="top">
      <Navbar />

      <section className="hero">
        <div className="hero-grid-bg" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="badge">
              <Sparkles size={14} />
              AI-native digital product studio
            </div>

            <h1>
              We build digital products that feel{" "}
              <span className="gradient-text">ahead of their time.</span>
            </h1>

            <p className="hero-lead">
              RayzentLabs creates AI-powered websites, applications,
              automations and premium digital experiences designed around
              real business outcomes.
            </p>

            <div className="hero-actions">
              <a className="button" href="#work">
                Explore our work <ArrowRight size={18} />
              </a>
              <a className="button ghost" href="#contact">
                Start a project
              </a>
            </div>

            <div className="trust-row">
              <span><Check size={15} /> AI-assisted development</span>
              <span><Check size={15} /> Modern architecture</span>
              <span><Check size={15} /> Business-first UX</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orb orb-one" />
            <div className="orb orb-two" />
            <div className="product-shell">
              <div className="product-top">
                <div className="dots"><i /><i /><i /></div>
                <span>rayzentlabs.ai</span>
              </div>
              <div className="product-body">
                <div className="mini-sidebar">
                  <span className="active" />
                  <span />
                  <span />
                  <span />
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
                      <Cpu size={20} />
                      <span>Automation</span>
                      <strong>84%</strong>
                    </div>
                    <div className="metric">
                      <Gauge size={20} />
                      <span>Efficiency</span>
                      <strong>+41%</strong>
                    </div>
                    <div className="metric">
                      <ShieldCheck size={20} />
                      <span>Reliability</span>
                      <strong>99.9%</strong>
                    </div>
                  </div>

                  <div className="ai-panel">
                    <div className="ai-pulse"><Sparkles size={18}/></div>
                    <div>
                      <small>AI copilot</small>
                      <p>Analyzing workflow and suggesting next actions…</p>
                    </div>
                  </div>

                  <div className="chart">
                    {[36, 48, 42, 62, 54, 76, 68, 87, 79, 94].map((v, i) => (
                      <span key={i} style={{height: `${v}%`}} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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

      <section className="section" id="services">
        <div className="container">
          <SectionHeader
            eyebrow="What we build"
            title="Technology with a clear business purpose."
            text="We combine product thinking, design and engineering to build useful digital systems—not just attractive screens."
          />

          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = icons[index];
              return (
                <article className="service-card" key={service.title}>
                  <div className="icon-box"><Icon size={22} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="card-index">0{index + 1}</span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section dark-panel-section" id="work">
        <div className="container">
          <SectionHeader
            eyebrow="Selected work"
            title="Products designed to solve real problems."
            text="A portfolio structure ready for your live projects, screenshots, demos, AI features, technologies and business outcomes."
          />

          <div className="projects">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name}>
                <div className={`project-preview preview-${index + 1}`}>
                  <div className="preview-window">
                    <div className="preview-bar"><i/><i/><i/></div>
                    <div className="preview-content">
                      <div className="preview-nav" />
                      <div className="preview-main">
                        <div className="preview-title" />
                        <div className="preview-subtitle" />
                        <div className="preview-cards">
                          <span/><span/><span/>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="project-copy">
                  <div className="project-number">0{index + 1}</div>
                  <small>{project.type}</small>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.tags.map(tag => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="process">
        <div className="container">
          <SectionHeader
            eyebrow="Our process"
            title="From idea to launch, without unnecessary complexity."
          />
          <div className="process-grid">
            {[
              ["01", "Discover", "We understand the business, users, workflows, constraints and success metrics."],
              ["02", "Design", "We shape information architecture, flows, wireframes and a premium interface system."],
              ["03", "Build", "We engineer the product with scalable code, APIs, AI features and modern infrastructure."],
              ["04", "Launch & improve", "We test, deploy, measure usage and iterate based on real-world feedback."]
            ].map(([n,t,d]) => (
              <article className="process-card" key={n}>
                <span>{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section stack-section" id="stack">
        <div className="container stack-wrap">
          <div>
            <SectionHeader
              eyebrow="Technology"
              title="Modern tools. Chosen for the problem."
              text="We use proven frameworks and AI platforms to move fast without compromising maintainability."
            />
          </div>
          <div className="stack-cloud">
            {stack.map(item => <span key={item}>{item}</span>)}
          </div>
        </div>
      </section>

      <section className="section principles">
        <div className="container principles-grid">
          <div>
            <div className="eyebrow">Why RayzentLabs</div>
            <h2>AI is not the product. The outcome is.</h2>
          </div>
          <div className="principle-list">
            {[
              ["Business-first thinking", "Every feature should have a reason to exist."],
              ["AI where it matters", "We use AI to improve capability, speed and user experience—not as decoration."],
              ["Premium UX", "Clear hierarchy, strong typography and intuitive interaction come standard."],
              ["Built to evolve", "Our systems are structured so new features and integrations can be added cleanly."]
            ].map(([title, text]) => (
              <div className="principle" key={title}>
                <Check size={18}/>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-box">
          <div>
            <div className="eyebrow light">Have an idea?</div>
            <h2>Let’s turn it into something people want to use.</h2>
            <p>
              Tell us what you want to build. We can help with strategy,
              interface design, development, AI integration and launch.
            </p>
          </div>
          <div className="contact-actions">
            <a className="button light-btn" href="mailto:hello@rayzentlabs.com">
              hello@rayzentlabs.com <ArrowRight size={18}/>
            </a>
            <p>rayzentlabs.com</p>
          </div>
        </div>
      </section>

      <footer>
        <div className="container footer-inner">
          <a className="brand" href="#top">
            <span className="brand-mark">R</span>
            <span>Rayzent<span className="accent">Labs</span></span>
          </a>
          <p>AI · Web · Apps · Design · Automation</p>
          <p>© {new Date().getFullYear()} RayzentLabs</p>
        </div>
      </footer>
    </main>
  );
}
