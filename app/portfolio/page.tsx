import PageHero from "@/components/PageHero";
import ProjectRow from "@/components/ProjectRow";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Portfolio",
  description:
    "Detailed case studies of the websites and applications RayzentLabs has built — the AI features shipped, the tools used, the design process and the business outcomes.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  const aiFeatureCount = projects.reduce((total, p) => total + p.aiFeatures.length, 0);
  const toolCount = new Set(projects.flatMap((p) => p.aiTools.map((t) => t.name))).size;

  return (
    <main>
      <PageHero
        crumb="Portfolio"
        eyebrow="Portfolio"
        title="Real products, documented properly."
        text="Each case study covers what the product does, why the business needed it, the AI features inside it, the tools we built it with, how the interface was designed and what shipped at the end."
      />

      <section className="section-tight section-alt">
        <div className="container">
          <div className="stat-grid">
            <div className="stat">
              <strong className="gradient-text">{projects.length}</strong>
              <span>Products documented end to end</span>
            </div>
            <div className="stat">
              <strong className="gradient-text">{aiFeatureCount}</strong>
              <span>AI features shipped inside them</span>
            </div>
            <div className="stat">
              <strong className="gradient-text">{toolCount}</strong>
              <span>AI tools used across design and build</span>
            </div>
            <div className="stat">
              <strong className="gradient-text">100%</strong>
              <span>Custom code, fully owned by the client</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Case studies"
            title="What we have built."
            text="Open any project for the full breakdown — features, AI functionality, technology, UI/UX approach, process and results."
          />

          <div className="project-list">
            {projects.map((project) => (
              <Reveal key={project.slug}>
                <ProjectRow project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Want to see yours here next?"
        text="Tell us what you are trying to build. We will come back with an approach, a realistic scope and where AI genuinely earns its place in it."
      />
    </main>
  );
}
