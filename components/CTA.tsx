import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { company } from "@/data/company";

export default function CTA({
  title = "Have something you want built?",
  text = "Tell us what you are trying to achieve. We will come back with an honest view of scope, approach and what AI can genuinely do for it.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="cta-band">
      <div className="container">
        <div className="cta-box">
          <div>
            <div className="eyebrow">Start a project</div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta-actions">
            <Link className="button" href="/contact">
              Start a project <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a className="text-link" href={`mailto:${company.email}`}>
              {company.email} <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
