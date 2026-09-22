export type Service = {
  slug: string;
  icon: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  bestFor: string;
};

export const services: Service[] = [
  {
    slug: "ai-development",
    icon: "Bot",
    title: "AI Development",
    summary: "Assistants, copilots, smart search and AI features built into your product.",
    description:
      "We design and build AI features that sit inside real products: retrieval-augmented assistants that answer from your own documents, classification and extraction pipelines, recommendation logic, and natural-language interfaces over existing data.",
    deliverables: [
      "Use-case discovery and AI feasibility review",
      "Prompt architecture, evaluation set and guardrails",
      "RAG pipeline with your own knowledge base",
      "Model selection, cost modelling and fallback strategy",
      "Streaming chat / copilot UI wired to your data",
    ],
    bestFor: "Teams who know AI should be in their product but need it engineered properly.",
  },
  {
    slug: "website-development",
    icon: "Code2",
    title: "Website Development",
    summary: "Fast, responsive, search-friendly websites built on modern frameworks.",
    description:
      "Marketing sites, business websites and content platforms built with Next.js and React — server-rendered for speed and SEO, componentised so your team can extend them, and measured against real Core Web Vitals rather than guesswork.",
    deliverables: [
      "Responsive design system and page templates",
      "Next.js build with SSR/SSG and image optimisation",
      "On-page SEO, sitemap, structured data and metadata",
      "CMS or typed content layer your team can edit",
      "Analytics, forms and deployment pipeline",
    ],
    bestFor: "Businesses whose current site is slow, dated or hard to update.",
  },
  {
    slug: "mobile-app-development",
    icon: "Smartphone",
    title: "Mobile App Development",
    summary: "Android and iOS applications with clean interfaces and reliable APIs.",
    description:
      "Cross-platform applications built from a single codebase, backed by a documented API layer. We handle authentication, offline behaviour, push notifications, payments and store submission end to end.",
    deliverables: [
      "Product flows, wireframes and interactive prototype",
      "Cross-platform app for Android and iOS",
      "Authentication, OTP and role-based access",
      "REST/GraphQL API with documented endpoints",
      "Store listing assets and release management",
    ],
    bestFor: "Founders and operators who need a real app in users' hands, not a demo.",
  },
  {
    slug: "ui-ux-design",
    icon: "PenTool",
    title: "UI/UX Design",
    summary: "Research-led interface design, design systems and polished product flows.",
    description:
      "We start with the job the user is doing, map the flows, then build a reusable interface system — typography scale, colour tokens, component states and motion — so every screen feels like part of one product.",
    deliverables: [
      "User flows, information architecture and wireframes",
      "High-fidelity UI design and interactive prototype",
      "Design system: tokens, components and states",
      "Accessibility review (contrast, targets, keyboard paths)",
      "Design-to-code handoff with the team who builds it",
    ],
    bestFor: "Products that work but feel confusing, inconsistent or unfinished.",
  },
  {
    slug: "ai-automation",
    icon: "Workflow",
    title: "AI Automation",
    summary: "Remove repetitive work by connecting your tools with intelligent workflows.",
    description:
      "We map the manual steps your team repeats every week and replace them with automated workflows — document processing, lead routing, report generation, content drafting, alerting — with AI making the judgement calls that rules alone can't.",
    deliverables: [
      "Workflow audit and automation opportunity map",
      "Event-driven automations across your existing tools",
      "AI-assisted document parsing and data extraction",
      "Scheduled reporting and notification pipelines",
      "Monitoring, logs and human-in-the-loop checkpoints",
    ],
    bestFor: "Operations teams losing hours a week to copy-paste work.",
  },
  {
    slug: "software-development",
    icon: "Layers3",
    title: "Software Development",
    summary: "Custom platforms, dashboards and internal tools built to fit your process.",
    description:
      "When off-the-shelf software forces your business to work backwards, we build the system that matches how you actually operate — inventory, bookings, operations dashboards, multi-role portals and reporting.",
    deliverables: [
      "Domain modelling and database schema design",
      "Custom web application with role-based access",
      "Admin dashboards and business reporting",
      "Data migration from spreadsheets or legacy tools",
      "Staging environment, tests and handover documentation",
    ],
    bestFor: "Businesses running critical operations on spreadsheets.",
  },
  {
    slug: "api-integration",
    icon: "Plug",
    title: "API Integration",
    summary: "Payments, messaging, maps, CRMs and AI providers wired in cleanly.",
    description:
      "We integrate the third-party services your product depends on with proper error handling, retries, webhooks and secrets management — so integrations stay stable when traffic and edge cases arrive.",
    deliverables: [
      "Integration architecture and sequence design",
      "Payment gateways, OTP/SMS and email providers",
      "Webhook handling, retries and idempotency",
      "CRM, sheets and internal system sync",
      "Secret management and environment configuration",
    ],
    bestFor: "Teams whose integrations break quietly and cost them revenue.",
  },
  {
    slug: "custom-digital-solutions",
    icon: "Sparkles",
    title: "Custom Digital Solutions",
    summary: "From idea validation to architecture, launch and iteration.",
    description:
      "Some problems don't fit a service page. We take the brief, shape the product, choose the architecture and build the smallest version that proves the value — then grow it based on what real usage shows.",
    deliverables: [
      "Product discovery and scope definition",
      "Technical architecture and stack recommendation",
      "MVP build with a clear path to v2",
      "Launch plan, analytics and feedback loops",
      "Ongoing iteration and support retainer",
    ],
    bestFor: "Ideas that need a technical partner, not just a vendor.",
  },
];
