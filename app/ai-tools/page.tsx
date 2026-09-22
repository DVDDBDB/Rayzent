import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { toolCategories, aiPrinciples } from "@/data/ai-tools";

export const metadata = {
  title: "AI Tools & Technologies",
  description:
    "The AI models, coding assistants, design tools, automation platforms and deployment tooling RayzentLabs uses across design, development, testing, content and deployment.",
  alternates: { canonical: "/ai-tools" },
};

export default function AiToolsPage() {
  return (
    <main>
      <PageHero
        crumb="AI Stack"
        eyebrow="AI Tools & Technologies"
        title="The AI stack behind everything we build."
        text="Not a logo wall. This is what we actually use, at which stage of the work, and what each tool is genuinely good for — across design, development, automation, testing, content and deployment."
      />

      {toolCategories.map((category, catIndex) => (
        <section
          className={catIndex % 2 === 1 ? "section section-alt" : "section"}
          key={category.id}
          id={category.id}
        >
          <div className="container">
            <SectionHeader
              eyebrow={`Layer 0${catIndex + 1}`}
              title={category.title}
              text={category.intro}
            />

            <div className="tool-rows">
              {category.tools.map((tool, i) => (
                <Reveal key={tool.name} delay={i * 40}>
                  <article className="tool-row">
                    <div>
                      <strong>{tool.name}</strong>
                      <span className="kind">{tool.kind}</span>
                    </div>
                    <div>
                      <p>{tool.usedFor}</p>
                      <div className="stage-tags">
                        {tool.stage.map((stage) => (
                          <span key={stage}>{stage}</span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Our position on AI"
            title="Fast, but accountable."
            text="AI makes us considerably faster. It does not make us less responsible for what ships."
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
        </div>
      </section>

      <CTA
        title="Want this stack pointed at your problem?"
        text="Tell us what you are building. We will tell you which parts of this actually apply and which are overkill for your stage."
      />
    </main>
  );
}
