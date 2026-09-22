import { NextResponse } from "next/server";

/**
 * Project enquiry endpoint.
 *
 * Out of the box no mail provider is configured, so this returns 501 and the
 * contact form falls back to opening the visitor's mail client with the
 * enquiry pre-filled — nothing is silently dropped.
 *
 * To deliver enquiries straight to your inbox, set these environment variables
 * (a `.env.local` file locally, project settings on your host):
 *
 *   RESEND_API_KEY=re_xxxxxxxx
 *   CONTACT_TO=hello@rayzentlabs.com
 *   CONTACT_FROM=website@rayzentlabs.com   # must be a verified sender domain
 *
 * Any other provider works the same way — swap the fetch call below.
 */

type Enquiry = {
  name?: string;
  email?: string;
  companyName?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  interests?: string[];
};

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] as string
  );

export async function POST(request: Request) {
  let body: Enquiry;

  try {
    body = (await request.json()) as Enquiry;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = body.name?.trim();
  const email = body.email?.trim();
  const message = body.message?.trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email and project details are required." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM;

  if (!apiKey || !to || !from) {
    return NextResponse.json(
      { error: "Mail delivery is not configured on this deployment." },
      { status: 501 }
    );
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Company", body.companyName?.trim() || "—"],
    ["Budget", body.budget?.trim() || "—"],
    ["Timeline", body.timeline?.trim() || "—"],
    ["Interested in", body.interests?.join(", ") || "—"],
  ];

  const html = `
    <h2>New project enquiry</h2>
    <table cellpadding="6" style="border-collapse:collapse">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="color:#666">${label}</td><td><strong>${escapeHtml(value)}</strong></td></tr>`
        )
        .join("")}
    </table>
    <h3>Project details</h3>
    <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Project enquiry — ${name}`,
      html,
    }),
  });

  if (!response.ok) {
    return NextResponse.json({ error: "Could not send the enquiry." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
