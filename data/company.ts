export const company = {
  name: "RayzentLabs",
  domain: "rayzentlabs.com",
  url: "https://rayzentlabs.com",
  tagline: "AI-native digital product studio",
  headline: "We build AI-powered websites, apps and digital systems.",
  shortDescription:
    "RayzentLabs designs and engineers AI-powered websites, mobile applications, automations and premium digital experiences for businesses that want to move faster.",
  email: "hello@rayzentlabs.com",
  // Replace with your real numbers / handles before launch.
  phone: "[ADD PHONE NUMBER]",
  location: "Available worldwide · Remote-first",
  responseTime: "We reply to every project enquiry within 1 business day.",
  social: [
    { label: "LinkedIn", href: "[ADD LINKEDIN URL]", handle: "/company/rayzentlabs" },
    { label: "GitHub", href: "[ADD GITHUB URL]", handle: "@rayzentlabs" },
    { label: "X (Twitter)", href: "[ADD X URL]", handle: "@rayzentlabs" },
    { label: "Instagram", href: "[ADD INSTAGRAM URL]", handle: "@rayzentlabs" },
    { label: "Dribbble", href: "[ADD DRIBBBLE URL]", handle: "@rayzentlabs" },
  ],
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "AI Solutions", href: "/ai-solutions" },
  { label: "Web", href: "/web-development" },
  { label: "Apps", href: "/app-development" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "AI Stack", href: "/ai-tools" },
  { label: "Services", href: "/services" },
] as const;

export const footerNav = [
  {
    title: "Company",
    links: [
      { label: "About RayzentLabs", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Capabilities",
    links: [
      { label: "AI Solutions", href: "/ai-solutions" },
      { label: "Web Development", href: "/web-development" },
      { label: "App Development", href: "/app-development" },
      { label: "AI Tools & Technologies", href: "/ai-tools" },
    ],
  },
] as const;

export const stats = [
  { value: "AI-native", label: "Every build ships with AI in the workflow" },
  { value: "2–6 wks", label: "Typical time from kickoff to first live release" },
  { value: "100%", label: "Custom code — no page-builder lock-in" },
  { value: "24 hrs", label: "Average response time on new enquiries" },
] as const;
