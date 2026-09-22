import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Check, ChevronRight, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { company } from "@/data/company";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: "Project not found" };

  return {
    title: `${project.name} — ${project.type}`,
    description: project.summary,
    alternates: { canonical: `/portfolio/${project.slug}` },
    openGraph: {
      title: `${project.name} — ${project.type} | RayzentLabs`,
      description: project.summary,
      images: [project.cover],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    creator: { "@type": "Organization", name: company.name, url: company.url },
    dateCreated: project.year,
    keywords: project.tags.join(", "),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* ---------- hero ---------- */}
      <section className="page-hero">
        <div className="page-hero-bg" aria-hidden="true" />
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={12} aria-hidden="true" />
            <Link href="/portfolio">Portfolio</Link>
            <ChevronRight size={12} aria-hidden="true" />
            <span>{project.name}</span>
          </nav>

          <div className="project-meta">
            <span className="pill accent">{project.type}</span>
            <span className="pill">{project.year}</span>
            <span className="pill">{project.status}</span>
          </div>

          <h1>{project.name}</h1>
          <p className="lead" style={{ fontSize: "1.15rem", marginBottom: 12 }}>
            {project.tagline}
          </p>
          <p className="lead">{project.summary}</p>
        </div>
      </section>

      {/* ---------- cover ---------- */}
      <section className="section-tight">
        <div className="container">
          <div className="project-shot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.cover} alt={`${project.name} interface`} />
          </div>
        </div>
      </section>

      {/* ---------- body ---------- */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container detail-layout">
          <div>
            {/* business purpose */}
            <div className="detail-block">
              <div className="eyebrow">Business purpose</div>
              <h2>Why this product exists</h2>
              <p className="lead" style={{ marginTop: 16 }}>{project.businessPurpose}</p>

              <div className="card-grid two" style={{ marginTop: 28 }}>
                <article className="card">
                  <h3>The problem</h3>
                  <p>{project.problem}</p>
                </article>
                <article className="card">
                  <h3>Who it is for</h3>
                  <p>{project.audience}</p>
                </article>
              </div>
            </div>

            {/* features */}
            <div className="detail-block">
              <div className="eyebrow">Functionality</div>
              <h2>Key features</h2>
              <p className="lead">What the product does, in the order it matters to the people using it.</p>
              <div className="feature-grid">
                {project.features.map((feature, i) => (
                  <Reveal key={feature.title} delay={i * 40}>
                    <article className="feature">
                      <h4><Check size={16} aria-hidden="true" />{feature.title}</h4>
                      <p>{feature.detail}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* AI features */}
            <div className="detail-block">
              <div className="eyebrow">AI functionality</div>
              <h2>AI features inside the product</h2>
              <p className="lead">
                The AI that users actually touch — each one built against real data with a
                defined fallback when confidence is low.
              </p>
              <div className="feature-grid">
                {project.aiFeatures.map((feature, i) => (
                  <Reveal key={feature.title} delay={i * 40}>
                    <article className="feature ai">
                      <h4><Sparkles size={16} aria-hidden="true" />{feature.title}</h4>
                      <p>{feature.detail}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* AI tools */}
            <div className="detail-block">
              <div className="eyebrow">Build stack</div>
              <h2>AI tools used to build it</h2>
              <p className="lead">Which tool did what during design, development and testing.</p>
              <div className="tool-rows">
                {project.aiTools.map((tool) => (
                  <article className="tool-row" key={tool.name}>
                    <div><strong>{tool.name}</strong></div>
                    <p>{tool.role}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* technologies */}
            <div className="detail-block">
              <div className="eyebrow">Engineering</div>
              <h2>Technologies &amp; frameworks</h2>
              <p className="lead">The stack this product runs on.</p>
              <div className="tech-groups">
                {project.tech.map((group) => (
                  <div className="tech-group" key={group.group}>
                    <h4>{group.group}</h4>
                    <div className="tags">
                      {group.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* UI/UX */}
            <div className="detail-block">
              <div className="eyebrow">Design</div>
              <h2>UI/UX approach</h2>
              <p className="lead">The interface decisions that shaped how this product feels to use.</p>
              <div className="feature-grid">
                {project.uiux.map((item) => (
                  <article className="feature" key={item.title}>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* process */}
            <div className="detail-block">
              <div className="eyebrow">Delivery</div>
              <h2>Development process</h2>
              <p className="lead">How the project actually ran, stage by stage.</p>
              <div className="timeline">
                {project.process.map((step) => (
                  <div className="timeline-item" key={step.phase}>
                    <div className="timeline-step">{step.phase}</div>
                    <p>{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* AI impact */}
            <div className="detail-block">
              <div className="eyebrow">Acceleration</div>
              <h2>How AI improved the development process</h2>
              <ul className="impact-list">
                {project.aiImpact.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* screenshots */}
            <div className="detail-block">
              <div className="eyebrow">Previews</div>
              <h2>Screenshots &amp; demonstrations</h2>
              <p className="lead">
                Interface previews from the product. Replace these with live screenshots in
                <code style={{ fontFamily: "var(--font-mono)", fontSize: "0.85em" }}> data/projects.ts</code> as
                the product evolves.
              </p>
              <div className="shot-grid">
                {project.screenshots.map((shot) => (
                  <Reveal key={shot.src} className="shot">
                    <figure>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={shot.src} alt={shot.alt} loading="lazy" />
                      <figcaption>{shot.caption}</figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* results */}
            <div className="detail-block">
              <div className="eyebrow">Outcome</div>
              <h2>Key results &amp; functionality delivered</h2>
              <ul className="result-list">
                {project.results.map((result) => (
                  <li key={result}>
                    <Check size={16} aria-hidden="true" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ---------- aside ---------- */}
          <aside className="detail-aside">
            <dl className="aside-group">
              <dt>Project type</dt>
              <dd>{project.type}</dd>
            </dl>
            <dl className="aside-group">
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </dl>
            <dl className="aside-group">
              <dt>Status</dt>
              <dd>{project.status}</dd>
            </dl>
            <dl className="aside-group">
              <dt>Core stack</dt>
              <dd>
                <div className="tags" style={{ marginTop: 6 }}>
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </dd>
            </dl>
            <dl className="aside-group">
              <dt>Links</dt>
              <dd>
                <div style={{ display: "grid", gap: 10, marginTop: 8 }}>
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      className="text-link"
                      href={link.href}
                      {...(link.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {link.note ?? link.label} <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </dd>
            </dl>
            <Link className="button small" href="/contact">
              Build something like this <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>

      {/* ---------- next project ---------- */}
      <section className="section-tight section-alt">
        <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "space-between", alignItems: "center" }}>
          <Link className="text-link" href="/portfolio">
            <ArrowLeft size={15} aria-hidden="true" /> All projects
          </Link>
          <Link className="text-link" href={`/portfolio/${next.slug}`}>
            Next: {next.name} <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CTA />
    </main>
  );
}
