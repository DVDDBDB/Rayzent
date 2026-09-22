import { Mail, MapPin, Clock, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { company } from "@/data/company";

export const metadata = {
  title: "Contact",
  description:
    "Start a project with RayzentLabs. Send a project enquiry, email us directly or connect on social — we reply to every enquiry within one business day.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        crumb="Contact"
        eyebrow="Contact"
        title="Tell us what you want to build."
        text="The more you tell us about the problem, the more useful our first reply will be. Rough ideas are welcome — you do not need a finished spec to start a conversation."
      />

      <section className="section">
        <div className="container contact-layout">
          <div>
            <h2 style={{ marginBottom: 12 }}>Project enquiry</h2>
            <p className="lead" style={{ marginBottom: 28 }}>
              Fill this in and we will come back with an honest view of scope, approach and
              whether we are the right team for it.
            </p>
            <ContactForm />
          </div>

          <div className="contact-aside">
            <div className="contact-card">
              <h3>Email us directly</h3>
              <a className="big" href={`mailto:${company.email}`}>
                <Mail size={18} aria-hidden="true" />
                {company.email}
              </a>
              <p style={{ marginTop: 14 }}>{company.responseTime}</p>
            </div>

            <div className="contact-card">
              <h3>Details</h3>
              <div style={{ display: "grid", gap: 14, marginTop: 4 }}>
                <p style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <MapPin size={17} aria-hidden="true" style={{ color: "var(--cyan)", flexShrink: 0, marginTop: 3 }} />
                  {company.location}
                </p>
                <p style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <Phone size={17} aria-hidden="true" style={{ color: "var(--cyan)", flexShrink: 0, marginTop: 3 }} />
                  {company.phone}
                </p>
                <p style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <Clock size={17} aria-hidden="true" style={{ color: "var(--cyan)", flexShrink: 0, marginTop: 3 }} />
                  Monday to Friday, replies within one business day
                </p>
              </div>
            </div>

            <div className="contact-card">
              <h3>Follow RayzentLabs</h3>
              <div className="social-list">
                {company.social.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    {...(item.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {item.label}
                    <span>{item.handle}</span>
                  </a>
                ))}
              </div>
              <p style={{ marginTop: 16, fontSize: "0.8rem", color: "var(--text-muted)" }}>
                Social links are placeholders — set the real URLs in <code>data/company.ts</code>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
