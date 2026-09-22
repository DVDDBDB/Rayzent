"use client";

import { useState } from "react";
import { ArrowRight, Send } from "lucide-react";
import { company } from "@/data/company";

const interests = [
  "AI Development",
  "Website Development",
  "Mobile App",
  "UI/UX Design",
  "AI Automation",
  "API Integration",
  "Not sure yet",
];

const budgets = [
  "Under $2,000",
  "$2,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
  "Prefer to discuss",
];

type Status = "idle" | "sending" | "sent" | "mailto";

export default function ContactForm() {
  const [picked, setPicked] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");

  const toggle = (item: string) =>
    setPicked((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, interests: picked }),
      });

      if (response.ok) {
        setStatus("sent");
        form.reset();
        setPicked([]);
        return;
      }
    } catch {
      /* fall through to the mail-client fallback below */
    }

    // No mail provider configured yet — hand the enquiry to the visitor's mail client
    // so nothing is silently lost. Configure RESEND_API_KEY + CONTACT_TO to send directly.
    const body = [
      `Name: ${data.name ?? ""}`,
      `Email: ${data.email ?? ""}`,
      `Company: ${data.companyName ?? ""}`,
      `Budget: ${data.budget ?? ""}`,
      `Timeline: ${data.timeline ?? ""}`,
      `Interested in: ${picked.join(", ") || "—"}`,
      "",
      "Project details:",
      data.message ?? "",
    ].join("\n");

    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
      `Project enquiry — ${data.name ?? "New enquiry"}`
    )}&body=${encodeURIComponent(body)}`;
    setStatus("mailto");
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="field-row">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" type="text" required autoComplete="name" placeholder="Jane Mehta" />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" />
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="companyName">Company (optional)</label>
          <input id="companyName" name="companyName" type="text" autoComplete="organization" placeholder="Company name" />
        </div>
        <div className="field">
          <label htmlFor="timeline">Ideal timeline</label>
          <select id="timeline" name="timeline" defaultValue="">
            <option value="" disabled>Select a timeline</option>
            <option>As soon as possible</option>
            <option>Within 1 month</option>
            <option>1–3 months</option>
            <option>Just exploring</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label id="interest-label">What do you need?</label>
        <div className="chip-group" role="group" aria-labelledby="interest-label">
          {interests.map((item) => (
            <button
              key={item}
              type="button"
              className="chip"
              aria-pressed={picked.includes(item)}
              onClick={() => toggle(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <label htmlFor="budget">Budget range</label>
        <select id="budget" name="budget" defaultValue="">
          <option value="" disabled>Select a range</option>
          {budgets.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
        <span className="hint">A rough range helps us propose a realistic scope.</span>
      </div>

      <div className="field">
        <label htmlFor="message">Tell us about the project</label>
        <textarea
          id="message"
          name="message"
          required
          placeholder="What are you building, who is it for, and what does success look like?"
        />
      </div>

      <button className="button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send project enquiry"}
        {status === "sending" ? null : <Send size={17} aria-hidden="true" />}
      </button>

      {status === "sent" ? (
        <p className="form-status" role="status">
          Thanks — your enquiry is in. {company.responseTime}
        </p>
      ) : null}

      {status === "mailto" ? (
        <p className="form-status" role="status">
          Your mail app should have opened with the enquiry ready to send. If it did not,
          email us directly at {company.email}.
        </p>
      ) : null}

      <p className="form-note">
        Prefer email? Write to{" "}
        <a className="text-link" href={`mailto:${company.email}`}>
          {company.email} <ArrowRight size={14} aria-hidden="true" />
        </a>
      </p>
    </form>
  );
}
