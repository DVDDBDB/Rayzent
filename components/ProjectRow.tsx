import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";

export default function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="project-row">
      <div className="project-shot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={project.cover} alt={`${project.name} interface preview`} loading="lazy" />
      </div>

      <div className="project-body">
        <div className="project-meta">
          <span className="pill accent">{project.type}</span>
          <span className="pill">{project.year}</span>
          <span className="pill">{project.status}</span>
        </div>

        <h3>{project.name}</h3>
        <p>{project.summary}</p>

        <dl className="mini-facts">
          <div>
            <dt>AI features</dt>
            <dd>{project.aiFeatures.length} shipped in-product</dd>
          </div>
          <div>
            <dt>AI tools used</dt>
            <dd>{project.aiTools.map((t) => t.name).slice(0, 2).join(", ")} +{project.aiTools.length - 2} more</dd>
          </div>
        </dl>

        <div className="tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <p style={{ marginTop: 24 }}>
          <Link className="button ghost small" href={`/portfolio/${project.slug}`}>
            Read the full case study <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </p>
      </div>
    </article>
  );
}
