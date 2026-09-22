export type Capability = {
  title: string;
  detail: string;
  points: string[];
};

export type Faq = { q: string; a: string };

/* ---------- AI Solutions ---------- */

export const aiSolutions: Capability[] = [
  {
    title: "AI-Powered Website Development",
    detail:
      "Websites that do more than present information — they answer questions, qualify visitors and adapt to who is reading.",
    points: [
      "Assistants that answer from your own product and policy content",
      "Semantic site search that understands intent, not just keywords",
      "AI-drafted content and metadata, edited to your voice",
      "Personalised sections based on source, segment or behaviour",
      "Lead qualification before a human ever picks up the thread",
    ],
  },
  {
    title: "AI Application Development",
    detail:
      "Applications with intelligence built into the core flow, not bolted on as a chat bubble in the corner.",
    points: [
      "Copilots that act inside your product, not beside it",
      "Document understanding, extraction and classification",
      "Natural-language interfaces over your own data",
      "Recommendation and ranking logic tuned to your business",
      "Vision features: photo capture, reading extraction, verification",
    ],
  },
  {
    title: "AI Automation",
    detail:
      "The repetitive work your team does every week, handled by a workflow that knows when to ask a human.",
    points: [
      "Document and invoice processing pipelines",
      "Lead routing, enrichment and follow-up drafting",
      "Scheduled reporting written in plain language",
      "Alerting on anomalies in your operational data",
      "Human-in-the-loop checkpoints on anything consequential",
    ],
  },
  {
    title: "AI Integrations",
    detail:
      "Connecting model providers to the systems you already run, with the engineering that keeps it stable.",
    points: [
      "Provider selection, cost modelling and rate-limit handling",
      "Retrieval pipelines over your documents and databases",
      "Streaming responses with graceful degradation",
      "Caching, logging and observability for every AI call",
      "Fallback models and defined low-confidence behaviour",
    ],
  },
  {
    title: "AI-Assisted UI/UX Design",
    detail:
      "AI compresses the exploration phase so more of the budget goes into craft, hierarchy and accessibility.",
    points: [
      "Rapid variant generation for layouts and components",
      "Content-aware design with realistic data from day one",
      "Automated accessibility and contrast review on every screen",
      "Faster prototyping, so decisions are made on working flows",
      "Design system documentation generated and kept current",
    ],
  },
  {
    title: "Custom AI Solutions",
    detail:
      "When the problem is specific to your business, we build the system that fits it.",
    points: [
      "AI feasibility review before anyone writes code",
      "Prototype built against your real data",
      "Evaluation set so quality is measured, not assumed",
      "Production architecture with monitoring and cost control",
      "Training and documentation for the team who inherits it",
    ],
  },
];

/* ---------- Web Development ---------- */

export const webCapabilities: Capability[] = [
  {
    title: "Modern Responsive Websites",
    detail:
      "One design system that holds together from a 360px phone to a 4K display, built mobile-first and tested on real devices.",
    points: [
      "Fluid layouts with no horizontal scroll at any width",
      "Optimised images, fonts and Core Web Vitals",
      "Motion that respects reduced-motion preferences",
      "Accessible markup, keyboard paths and contrast",
    ],
  },
  {
    title: "Business Websites",
    detail:
      "The site that has to earn trust in ten seconds and turn a visitor into an enquiry.",
    points: [
      "Clear positioning, service pages and proof",
      "Enquiry forms wired to the inbox you actually read",
      "On-page SEO, structured data and sitemaps",
      "A content layer your team can update without us",
    ],
  },
  {
    title: "SaaS Platforms",
    detail:
      "Multi-tenant products with authentication, billing, roles and the admin surface a real business needs.",
    points: [
      "Auth, sessions and role-based permissions",
      "Subscription billing and plan management",
      "Admin dashboards and customer support views",
      "Usage metering, analytics and audit trails",
    ],
  },
  {
    title: "AI-Powered Websites",
    detail:
      "Sites where AI does specific, useful work rather than decorating the hero section.",
    points: [
      "Assistants grounded in your own content",
      "Semantic search across products or documentation",
      "Dynamic content generation with editorial control",
      "Conversational lead capture and qualification",
    ],
  },
  {
    title: "Custom Web Applications",
    detail:
      "Internal tools, portals and dashboards shaped around how your business actually works.",
    points: [
      "Domain modelling and schema design",
      "Complex forms, tables and bulk operations",
      "Reporting, exports and scheduled jobs",
      "Integration with the systems you already run",
    ],
  },
];

export const webFaqs: Faq[] = [
  {
    q: "How long does a website take?",
    a: "A focused business site is typically 2–4 weeks from kickoff to launch. A web application or SaaS platform runs longer and ships in stages, with something usable at the end of each one.",
  },
  {
    q: "Will I be able to update it myself?",
    a: "Yes. Content lives in a typed content layer or a CMS of your choosing, and we hand over documentation plus a walkthrough so your team is not dependent on us for copy changes.",
  },
  {
    q: "Do you work with an existing site?",
    a: "Often. We can audit what you have, improve performance and SEO, rebuild specific sections, or migrate it to a modern stack in phases rather than all at once.",
  },
];

/* ---------- App Development ---------- */

export const appCapabilities: Capability[] = [
  {
    title: "Android & iOS Applications",
    detail:
      "Cross-platform apps from one codebase, so you get both stores without paying for two builds.",
    points: [
      "Native-feeling navigation, gestures and transitions",
      "Push notifications and deep linking",
      "Offline tolerance and background sync",
      "Store submission, review handling and release management",
    ],
  },
  {
    title: "AI-Powered Mobile Apps",
    detail:
      "The phone's camera, location and always-with-you nature make it the best place for AI features to earn their keep.",
    points: [
      "Camera capture with vision-model extraction",
      "On-the-go assistants over your own data",
      "Smart forms that pre-fill from context",
      "Anomaly alerts pushed when they matter",
    ],
  },
  {
    title: "Custom App Development",
    detail:
      "Field apps, operations apps, booking apps — built around the job your users are doing.",
    points: [
      "Role-based access for operators, supervisors and owners",
      "Workflow design tested with the people who use it",
      "Data capture that validates at the point of entry",
      "Dashboards for whoever reviews the day's numbers",
    ],
  },
  {
    title: "User-Friendly Interfaces",
    detail:
      "Interfaces designed for the actual conditions of use — one hand, bright sunlight, a hurry.",
    points: [
      "Minimum 48px targets and thumb-reachable actions",
      "High-contrast surfaces that survive daylight",
      "The most common action never more than three taps away",
      "Clear, specific error messages instead of generic failures",
    ],
  },
  {
    title: "API & Third-Party Integrations",
    detail:
      "A documented API layer shared by your app, your web product and anything you build next.",
    points: [
      "REST or GraphQL API with versioning and docs",
      "Payments, OTP, SMS, email and maps",
      "Webhook handling with retries and idempotency",
      "Secure token handling and secret management",
    ],
  },
];

export const appFaqs: Faq[] = [
  {
    q: "Native or cross-platform?",
    a: "We default to cross-platform because one codebase means one budget, one roadmap and feature parity across stores. Where a feature genuinely needs native performance or a platform-specific API, we build that part natively.",
  },
  {
    q: "Can it share a backend with my website?",
    a: "That is how we prefer to build it. One documented API serves the app, the web product and any future client, so business logic exists in exactly one place.",
  },
  {
    q: "Do you handle the app store submission?",
    a: "Yes — store listings, screenshots, privacy declarations, review responses and release management are part of the engagement.",
  },
];

/* ---------- Process ---------- */

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    detail:
      "We learn the business before the brief: who uses this, what they are trying to finish, where the current process leaks time or money, and what success will actually be measured by.",
    outputs: ["Scope and success metrics", "User and workflow map", "Technical feasibility review"],
  },
  {
    number: "02",
    title: "Design",
    detail:
      "Information architecture and flows first, then wireframes, then the visual system. AI speeds up exploration; the hierarchy, craft and accessibility decisions stay human.",
    outputs: ["Flows and wireframes", "High-fidelity UI", "Design system and prototype"],
  },
  {
    number: "03",
    title: "Build",
    detail:
      "Frontend and backend developed against an agreed API contract, with AI-assisted implementation and review at every step, shipped in stages you can see working.",
    outputs: ["Working staging environment", "Documented API", "Automated tests"],
  },
  {
    number: "04",
    title: "Integrate AI",
    detail:
      "AI features are built against real data with a fixed evaluation set, defined fallbacks and cost modelling — so they are measurable, affordable and predictable in production.",
    outputs: ["Evaluation set", "Guardrails and fallbacks", "Cost and latency budget"],
  },
  {
    number: "05",
    title: "Launch",
    detail:
      "Performance, accessibility and security passes, then deployment with monitoring, analytics and a rollback path. Your team gets documentation and a walkthrough.",
    outputs: ["Production deployment", "Analytics and monitoring", "Handover documentation"],
  },
  {
    number: "06",
    title: "Improve",
    detail:
      "We watch how the product is actually used and iterate on what the data shows, rather than what the plan assumed six weeks earlier.",
    outputs: ["Usage insights", "Prioritised iteration plan", "Ongoing support"],
  },
];

export const values = [
  {
    title: "Business outcome first",
    detail:
      "Every feature has to justify its existence against a business result. If it cannot, we say so before you pay to build it.",
  },
  {
    title: "AI where it earns its place",
    detail:
      "We use AI where it makes a product genuinely more capable or a process meaningfully faster — never as decoration to make a pitch deck look modern.",
  },
  {
    title: "Premium by default",
    detail:
      "Clear hierarchy, considered typography, real accessibility and interfaces that feel deliberate. Polish is not an upgrade tier.",
  },
  {
    title: "Built to be inherited",
    detail:
      "Typed, documented, tested code with no proprietary lock-in. You own everything we build, and another team could pick it up tomorrow.",
  },
  {
    title: "Honest about trade-offs",
    detail:
      "You will hear what a decision costs, not just what it gains. Scope, timeline and technical debt get discussed openly.",
  },
  {
    title: "Ship, then sharpen",
    detail:
      "Getting something real in front of users early beats perfecting an assumption. We release in stages and improve on evidence.",
  },
];
