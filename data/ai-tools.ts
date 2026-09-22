export type ToolCategory = {
  id: string;
  title: string;
  intro: string;
  tools: {
    name: string;
    kind: string;
    usedFor: string;
    stage: string[];
  }[];
};

export const toolCategories: ToolCategory[] = [
  {
    id: "models",
    title: "AI Models & Platforms",
    intro:
      "The reasoning engines behind both our development workflow and the AI features we ship inside client products.",
    tools: [
      {
        name: "Claude (Anthropic)",
        kind: "Large language model",
        usedFor:
          "Our primary model for architecture discussion, complex business logic, code review and long-context work across large codebases. Also powers in-product assistants where reasoning quality matters more than raw speed.",
        stage: ["Development", "Code review", "In-product AI"],
      },
      {
        name: "OpenAI API",
        kind: "Models & embeddings",
        usedFor:
          "Embeddings for semantic search, recommendations and duplicate detection; structured extraction where a fast, cheap model is the right tool for the job.",
        stage: ["In-product AI", "Search", "Data"],
      },
      {
        name: "Google Gemini",
        kind: "Multimodal model",
        usedFor:
          "Multimodal tasks — reading documents, images and screenshots — and as a cross-check when we want a second opinion on a generated output.",
        stage: ["In-product AI", "Content", "QA"],
      },
      {
        name: "Vision & OCR models",
        kind: "Document and image understanding",
        usedFor:
          "Extracting readings from photographs, line items from invoices and text from scanned paperwork, always with a human confirmation step in the interface.",
        stage: ["Automation", "Data entry"],
      },
      {
        name: "Vector databases",
        kind: "Retrieval infrastructure",
        usedFor:
          "Storing embeddings so AI features answer from a client's own documents and data rather than from general knowledge.",
        stage: ["In-product AI", "Search"],
      },
    ],
  },
  {
    id: "development",
    title: "AI-Assisted Development",
    intro:
      "How AI participates in writing, reviewing and maintaining the code we ship. Every generated line is read, tested and owned by a human engineer.",
    tools: [
      {
        name: "Claude Code",
        kind: "Agentic coding environment",
        usedFor:
          "Multi-file changes, refactors, migration scripts and test generation — the work that used to mean an afternoon of careful mechanical editing.",
        stage: ["Development", "Refactoring", "Testing"],
      },
      {
        name: "Cursor",
        kind: "AI-native code editor",
        usedFor:
          "Day-to-day pair programming: in-context completions, codebase-aware questions and fast iteration inside the editor.",
        stage: ["Development"],
      },
      {
        name: "GitHub Copilot",
        kind: "Inline completion",
        usedFor:
          "Line-level completion for repetitive patterns — form handlers, API clients, type definitions.",
        stage: ["Development"],
      },
      {
        name: "AI code review",
        kind: "Review assistant",
        usedFor:
          "A first pass over every pull request for logic errors, missing edge cases and security issues, before a human reviewer spends their attention.",
        stage: ["Code review", "Quality"],
      },
    ],
  },
  {
    id: "design",
    title: "AI in Design & UI/UX",
    intro:
      "AI accelerates exploration. Judgement, hierarchy, accessibility and final craft stay human — that is what separates a designed product from a generated one.",
    tools: [
      {
        name: "Figma + Figma AI",
        kind: "Design tool",
        usedFor:
          "Interface design, component systems and prototypes, with AI used for variant generation, content filling and quick exploration of alternatives.",
        stage: ["Design", "Prototyping"],
      },
      {
        name: "v0",
        kind: "UI generation",
        usedFor:
          "Generating first-pass layouts to react to. Nothing generated ships as-is; it becomes the starting point we refine into the real design system.",
        stage: ["Design", "Prototyping"],
      },
      {
        name: "Midjourney / image models",
        kind: "Visual generation",
        usedFor:
          "Concept imagery, illustration direction and placeholder visuals during design, replaced with final assets before launch.",
        stage: ["Design", "Content"],
      },
      {
        name: "AI accessibility checks",
        kind: "Review assistant",
        usedFor:
          "Automated review of contrast ratios, target sizes, label associations and keyboard paths across every screen we design.",
        stage: ["Design", "QA"],
      },
    ],
  },
  {
    id: "automation",
    title: "AI Automation & Integration",
    intro:
      "The layer that connects models to your actual business systems, on a schedule or an event, with monitoring and human checkpoints.",
    tools: [
      {
        name: "n8n / Make",
        kind: "Workflow automation",
        usedFor:
          "Connecting CRMs, sheets, messaging and internal APIs into event-driven workflows with AI decision steps in the middle.",
        stage: ["Automation", "Operations"],
      },
      {
        name: "Webhooks & job runners",
        kind: "Event infrastructure",
        usedFor:
          "Reliable, idempotent handling of payment, messaging and third-party events, plus scheduled report and alert generation.",
        stage: ["Automation", "Backend"],
      },
      {
        name: "LangChain-style orchestration",
        kind: "AI orchestration",
        usedFor:
          "Chaining retrieval, tool calls and model steps for features that need more than a single prompt to be correct.",
        stage: ["In-product AI", "Automation"],
      },
      {
        name: "Prompt evaluation harnesses",
        kind: "Quality control",
        usedFor:
          "Running AI features against a fixed set of real examples on every change, so a prompt improvement never quietly breaks another case.",
        stage: ["Testing", "Quality"],
      },
    ],
  },
  {
    id: "delivery",
    title: "Testing, Content & Deployment",
    intro:
      "AI shortens the unglamorous work around a launch — tests, copy, documentation and release checks.",
    tools: [
      {
        name: "Playwright + AI test generation",
        kind: "End-to-end testing",
        usedFor:
          "Generating and maintaining browser tests for critical paths — signup, checkout, booking — from the flows themselves.",
        stage: ["Testing", "QA"],
      },
      {
        name: "AI content drafting",
        kind: "Copy & SEO",
        usedFor:
          "First drafts of page copy, metadata, alt text and structured data, then edited by a human so the voice stays the client's.",
        stage: ["Content", "SEO"],
      },
      {
        name: "Vercel / Docker / CI",
        kind: "Deployment",
        usedFor:
          "Preview deployments on every change, containerised builds and automated pipelines with AI-assisted failure diagnosis.",
        stage: ["Deployment", "DevOps"],
      },
      {
        name: "AI documentation generation",
        kind: "Handover",
        usedFor:
          "Keeping API docs, component references and onboarding notes generated from the code itself, so handover material stays true.",
        stage: ["Documentation", "Handover"],
      },
    ],
  },
];

export const aiPrinciples = [
  {
    title: "AI accelerates, humans decide",
    detail:
      "Every generated line of code, every generated layout and every generated word is reviewed, edited and owned by a person before it reaches your users.",
  },
  {
    title: "AI features need evaluation, not vibes",
    detail:
      "Anything AI-powered ships with a test set of real examples, so we can prove a change made it better rather than hoping it did.",
  },
  {
    title: "Your data stays yours",
    detail:
      "We choose providers and configurations with your data policy in mind, keep secrets out of the client, and never train on client data.",
  },
  {
    title: "Fallbacks are part of the design",
    detail:
      "Models have bad days. Every AI feature we build has a defined behaviour for slow responses, failures and low-confidence answers.",
  },
];
