export type Screenshot = {
  src: string;
  alt: string;
  caption: string;
};

export type AiTool = {
  name: string;
  role: string;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  type: string;
  year: string;
  status: string;
  accent: string;
  cover: string;
  summary: string;
  businessPurpose: string;
  problem: string;
  audience: string;
  features: { title: string; detail: string }[];
  aiFeatures: { title: string; detail: string }[];
  aiTools: AiTool[];
  tech: { group: string; items: string[] }[];
  uiux: { title: string; detail: string }[];
  process: { phase: string; detail: string }[];
  aiImpact: string[];
  results: string[];
  screenshots: Screenshot[];
  links: { label: string; href: string; note?: string }[];
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: "eventra",
    name: "Eventra",
    tagline: "Discover events, book instantly, verify at the gate.",
    type: "Event Discovery & Ticketing Platform",
    year: "2025",
    status: "Live build",
    accent: "#7C5CFF",
    cover: "/projects/eventra-cover.svg",
    summary:
      "Eventra is an event discovery and ticketing experience that takes a visitor from browsing nearby events to a verified ticket in under a minute — with OTP verification, online payments and a mobile-ready architecture behind it.",
    businessPurpose:
      "Independent organisers lose bookings to clunky checkout flows and lose money to duplicate or forwarded tickets. Eventra gives them a branded discovery page, a checkout that works on a phone with one hand, and a ticket that can be verified at the door.",
    problem:
      "Event listings were scattered across social posts and chat groups, payments were collected manually, and there was no reliable way to confirm who had actually paid.",
    audience: "Event organisers, venue operators and the attendees booking from their phones.",
    features: [
      { title: "Event discovery feed", detail: "Browse, filter and search events by category, date, city and price band, with server-rendered pages so every event is shareable and indexable." },
      { title: "Seat and tier selection", detail: "Multiple ticket tiers per event with live availability, quantity limits and clear pricing before checkout." },
      { title: "OTP-verified booking", detail: "Phone-number verification on checkout stops fake bookings and gives organisers a reachable contact for every order." },
      { title: "Online payments", detail: "Razorpay integration with order creation, signature verification and webhook-confirmed payment state." },
      { title: "Digital ticket & gate check", detail: "Each booking issues a unique, scannable ticket that flips to used on first verification." },
      { title: "Organiser dashboard", detail: "Create events, manage tiers, watch bookings arrive and export attendee lists." },
    ],
    aiFeatures: [
      { title: "Natural-language event search", detail: "Attendees can type what they actually want — \"music this weekend under 500\" — and the query is parsed into structured filters instead of a keyword match." },
      { title: "AI event copy assistant", detail: "Organisers paste rough notes and get a clean title, description and highlights draft they can edit before publishing." },
      { title: "Smart recommendations", detail: "Related events are ranked using embedding similarity over event descriptions rather than category tags alone." },
      { title: "Support answers from the event's own details", detail: "A retrieval layer answers attendee questions about timing, venue and refund policy from the organiser's published content." },
    ],
    aiTools: [
      { name: "Claude", role: "Backend logic, payment-flow edge cases, API design review and test generation." },
      { name: "Cursor", role: "In-editor AI pair programming across the Next.js and FastAPI codebases." },
      { name: "OpenAI API", role: "Embeddings for event similarity and structured parsing of natural-language search queries." },
      { name: "v0", role: "Rapid first-pass layouts for the discovery feed and checkout screens before hand-refinement." },
      { name: "Figma AI", role: "Design exploration and variant generation for the ticket and event card components." },
    ],
    tech: [
      { group: "Frontend", items: ["Next.js", "React", "TypeScript", "CSS Modules"] },
      { group: "Backend", items: ["FastAPI", "Python", "Pydantic"] },
      { group: "Data", items: ["MongoDB", "Redis (sessions & OTP)"] },
      { group: "Integrations", items: ["Razorpay", "SMS OTP provider", "Transactional email"] },
      { group: "Infrastructure", items: ["Vercel", "Docker", "GitHub Actions"] },
    ],
    uiux: [
      { title: "Checkout in one thumb", detail: "The entire booking path is reachable one-handed: sticky price bar, large targets, no horizontal scroll, no surprise fields." },
      { title: "Confidence before payment", detail: "Price breakdown, ticket count and event details stay visible right up to the payment step, which measurably reduces drop-off anxiety." },
      { title: "Fast perceived load", detail: "Skeleton states and server-rendered event pages mean content appears before JavaScript finishes." },
      { title: "Ticket as an object", detail: "The issued ticket is designed like a physical stub — strong hierarchy, high contrast, readable at arm's length in low light at a venue door." },
    ],
    process: [
      { phase: "Discovery", detail: "Mapped the organiser's current manual flow — posting, collecting payment, tracking attendees — and identified where money and time leaked." },
      { phase: "Design", detail: "Wireframed the discovery → detail → checkout → ticket path first, then built the visual system around that spine." },
      { phase: "Build", detail: "Next.js frontend and FastAPI backend developed in parallel against an agreed API contract, with payment and OTP flows built behind feature flags." },
      { phase: "Hardening", detail: "Payment signature verification, idempotent webhooks and duplicate-booking protection tested against deliberately hostile inputs." },
      { phase: "Launch", detail: "Deployed with staging and production environments, monitored bookings, and iterated on the checkout copy based on real drop-off points." },
    ],
    aiImpact: [
      "AI-assisted scaffolding cut the boilerplate phase of API routes, schemas and form validation from days to hours.",
      "Edge cases around payment webhooks were surfaced early by asking an AI model to attack the flow before it reached testing.",
      "Draft UI variants were generated in minutes, so design time went into judgement and refinement instead of first drafts.",
      "Test data and seed scripts were generated automatically, making realistic QA possible from week one.",
    ],
    results: [
      "Complete booking path — discovery, verification, payment, ticket — live end to end.",
      "Manual payment reconciliation replaced by webhook-confirmed order state.",
      "Duplicate and unverified bookings eliminated by OTP plus single-use tickets.",
      "Architecture shared with a native app shell, so mobile shipped without rewriting the backend.",
      "[ADD YOUR METRIC — e.g. bookings processed, organisers onboarded, checkout completion rate]",
    ],
    screenshots: [
      { src: "/projects/eventra-discovery.svg", alt: "Eventra event discovery feed", caption: "Discovery feed with category, date and price filters." },
      { src: "/projects/eventra-checkout.svg", alt: "Eventra checkout and OTP verification", caption: "Checkout with tier selection, price breakdown and OTP verification." },
      { src: "/projects/eventra-ticket.svg", alt: "Eventra digital ticket", caption: "Single-use digital ticket designed for gate scanning." },
    ],
    links: [
      { label: "Live site", href: "#", note: "[ADD LIVE URL]" },
      { label: "Walkthrough video", href: "#", note: "[ADD DEMO URL]" },
    ],
    tags: ["Next.js", "FastAPI", "MongoDB", "Razorpay", "OTP", "AI Search"],
  },
  {
    slug: "rayfuel",
    name: "RayFuel",
    tagline: "The daily operations of a fuel business, in one app.",
    type: "Business Operations Application",
    year: "2025",
    status: "In production",
    accent: "#22D3EE",
    cover: "/projects/rayfuel-cover.svg",
    summary:
      "RayFuel replaces the notebooks, WhatsApp messages and spreadsheets a fuel business runs on with one operations app — shift readings, stock movement, credit customers and daily reconciliation in a single shared system.",
    businessPurpose:
      "Fuel retail runs on thin margins where a small daily discrepancy becomes a large monthly loss. RayFuel makes every reading, sale and credit entry traceable to a person and a timestamp, so the owner sees the real position each morning instead of reconstructing it at month end.",
    problem:
      "Readings were recorded on paper, credit customers were tracked in personal notebooks, and reconciliation happened days late — by which point nobody could explain a shortfall.",
    audience: "Station owners, shift supervisors and the operators entering readings during a shift.",
    features: [
      { title: "Shift-based readings", detail: "Opening and closing meter readings per nozzle per shift, with the previous value pre-filled and impossible entries rejected at the point of entry." },
      { title: "Stock and delivery tracking", detail: "Tanker deliveries, dips and variance are logged against expected stock so losses surface the same day." },
      { title: "Credit customer ledger", detail: "Per-customer accounts with running balance, transaction history and outstanding-amount views." },
      { title: "Daily reconciliation", detail: "Sales calculated from readings are matched against cash, card and credit collected, with the difference shown plainly." },
      { title: "Role-based access", detail: "Operators enter, supervisors approve and owners see everything — each role sees only the screens it needs." },
      { title: "Offline-tolerant entry", detail: "Readings can be captured with a weak connection and sync when the network returns." },
    ],
    aiFeatures: [
      { title: "Anomaly detection on readings", detail: "Each entry is scored against that nozzle's own history; unusual consumption or a suspicious jump is flagged for review before it is approved." },
      { title: "Meter photo extraction", detail: "An operator photographs the meter and the reading is extracted by a vision model, with the number shown for confirmation rather than trusted blindly." },
      { title: "Plain-language reporting", detail: "Owners ask \"how did last week compare to the week before\" and get a written answer built from their own data." },
      { title: "Credit risk signals", detail: "Customers whose payment pattern is slipping are surfaced before the balance becomes a problem." },
    ],
    aiTools: [
      { name: "Claude", role: "Core business-logic development, reconciliation maths, and natural-language report generation in-product." },
      { name: "Claude Code", role: "Multi-file refactors, migration scripts and test coverage across the backend." },
      { name: "GPT-4 Vision class models", role: "Reading extraction from meter photographs." },
      { name: "GitHub Copilot", role: "Inline completion during API and form development." },
      { name: "Anthropic API", role: "Powering the in-app reporting assistant against the business's own data." },
    ],
    tech: [
      { group: "Frontend", items: ["React", "TypeScript", "Progressive Web App shell"] },
      { group: "Backend", items: ["Node.js", "Express", "REST API"] },
      { group: "Data", items: ["MongoDB", "Scheduled aggregation jobs"] },
      { group: "Integrations", items: ["Email reports", "Export to spreadsheet", "Push notifications"] },
      { group: "Infrastructure", items: ["Docker", "VPS deployment", "Automated backups"] },
    ],
    uiux: [
      { title: "Designed for gloves and sunlight", detail: "Large numeric inputs, high-contrast surfaces and minimum 48px targets, because entry happens outdoors on a shared phone." },
      { title: "Fewest possible taps", detail: "The most common action — entering a shift reading — is three taps from app open, with the previous value already in place." },
      { title: "Errors caught at entry", detail: "A reading lower than the last one is refused immediately with an explanation, instead of corrupting the month's numbers silently." },
      { title: "One number that matters", detail: "Every screen leads to the day's variance figure; supporting detail is one tap away rather than competing for attention." },
    ],
    process: [
      { phase: "Discovery", detail: "Spent time with the actual paper process — shift books, credit notebooks, the daily cash count — before designing a single screen." },
      { phase: "Design", detail: "Prototyped the reading-entry flow first and tested it with an operator on a real phone in real conditions." },
      { phase: "Build", detail: "Shared API backend built ahead of the client so the web app and native-app shell consume identical endpoints." },
      { phase: "Rollout", detail: "Ran in parallel with the paper system for a full cycle, comparing results daily until the numbers matched." },
      { phase: "Iteration", detail: "Added anomaly flags and the reporting assistant once enough history existed to make them meaningful." },
    ],
    aiImpact: [
      "Reconciliation logic was specified, implemented and cross-checked with AI review, catching rounding and edge-case errors before rollout.",
      "Migration of historical notebook data into the schema was handled by AI-generated parsing scripts.",
      "The vision-based reading capture removed the single most error-prone manual step in the process.",
      "Documentation and operator training notes were drafted from the codebase itself, keeping them accurate as features changed.",
    ],
    results: [
      "Daily position visible each morning instead of reconstructed at month end.",
      "Every reading traceable to an operator, shift and timestamp.",
      "Credit balances moved from personal notebooks into a shared, auditable ledger.",
      "Stock variance surfaces the same day, while it can still be investigated.",
      "[ADD YOUR METRIC — e.g. hours saved per week, discrepancies caught, stations onboarded]",
    ],
    screenshots: [
      { src: "/projects/rayfuel-dashboard.svg", alt: "RayFuel operations dashboard", caption: "Owner dashboard: today's sales, variance and outstanding credit." },
      { src: "/projects/rayfuel-entry.svg", alt: "RayFuel shift reading entry screen", caption: "Shift reading entry with pre-filled previous value and validation." },
      { src: "/projects/rayfuel-ledger.svg", alt: "RayFuel credit customer ledger", caption: "Credit customer ledger with running balance and history." },
    ],
    links: [
      { label: "Live app", href: "#", note: "[ADD LIVE URL]" },
      { label: "Case study", href: "#", note: "[ADD CASE STUDY URL]" },
    ],
    tags: ["React", "Node.js", "MongoDB", "PWA", "Vision AI", "Automation"],
  },
  {
    slug: "inventory-intelligence",
    name: "Inventory Intelligence",
    tagline: "Know what you hold, what moves and what to order next.",
    type: "Inventory & Operations Platform",
    year: "2025",
    status: "Live build",
    accent: "#F59E0B",
    cover: "/projects/inventory-cover.svg",
    summary:
      "A modern inventory platform that turns stock movement into decisions — real-time levels, movement history, low-stock forecasting and clean reporting, in an interface an operations team can actually use all day.",
    businessPurpose:
      "Stock is capital sitting on a shelf. Holding too much ties up cash; holding too little loses sales. Inventory Intelligence gives the team one accurate picture of both, plus a reorder signal based on actual consumption rather than instinct.",
    problem:
      "Stock counts lived in a spreadsheet that was out of date the moment it was saved, and reordering was based on whoever noticed a shelf looking empty.",
    audience: "Operations managers, store and warehouse staff, and the owner reviewing purchasing.",
    features: [
      { title: "Real-time stock levels", detail: "Every inward and outward movement updates the level immediately, with the full movement trail kept for audit." },
      { title: "Multi-location support", detail: "Track the same SKU across stores or warehouses and move stock between them with a recorded transfer." },
      { title: "Batch and expiry tracking", detail: "Batch numbers and expiry dates carried through movements, with expiring stock surfaced before it is written off." },
      { title: "Purchase and supplier records", detail: "Purchase orders, supplier history and cost tracking tied to the stock they produced." },
      { title: "Business reporting", detail: "Stock valuation, fast and slow movers, and consumption trends exportable for accounting." },
      { title: "Barcode-ready entry", detail: "Scan-based inward and outward entry so counting a shelf does not mean typing SKU codes." },
    ],
    aiFeatures: [
      { title: "Demand forecasting", detail: "Reorder points are calculated from each item's own consumption pattern and lead time, rather than a single fixed threshold for everything." },
      { title: "Natural-language stock queries", detail: "\"What ran out twice last month?\" returns an answer built from the movement history, no report builder required." },
      { title: "Dead stock detection", detail: "Items with no meaningful movement are grouped and surfaced with the capital they are holding." },
      { title: "Invoice and document extraction", detail: "Supplier invoices are parsed into line items so goods-inward entry starts from extracted data instead of a blank form." },
      { title: "Duplicate SKU detection", detail: "Near-identical product entries are matched by embedding similarity and proposed for merge, keeping the catalogue clean." },
    ],
    aiTools: [
      { name: "Claude", role: "Forecasting logic, reporting queries and the natural-language query layer over movement data." },
      { name: "Cursor", role: "Day-to-day development across the React frontend and API." },
      { name: "OpenAI API", role: "Embeddings for duplicate-SKU matching and semantic product search." },
      { name: "Document AI / OCR models", role: "Line-item extraction from supplier invoices and delivery notes." },
      { name: "v0", role: "First-pass dashboard and table layouts, refined by hand into the final design system." },
    ],
    tech: [
      { group: "Frontend", items: ["React", "TypeScript", "TanStack Table", "Recharts"] },
      { group: "Backend", items: ["Node.js", "REST API", "Background job runner"] },
      { group: "Data", items: ["MongoDB", "Aggregation pipelines", "Time-series movement log"] },
      { group: "Integrations", items: ["Barcode scanning", "Spreadsheet import/export", "Email alerts"] },
      { group: "Infrastructure", items: ["Docker", "CI pipeline", "Scheduled backups"] },
    ],
    uiux: [
      { title: "Table-first, not dashboard-first", detail: "Operations staff live in lists. The table is the primary interface — sortable, filterable, keyboard-navigable, dense by design." },
      { title: "Density without noise", detail: "A tight type scale and restrained colour let a hundred rows stay readable; colour is reserved for state that needs action." },
      { title: "Bulk actions everywhere", detail: "Selecting many rows and acting once, because real stock work happens in batches." },
      { title: "Explain the number", detail: "Every computed figure — valuation, reorder point, variance — can be opened to show how it was derived." },
    ],
    process: [
      { phase: "Discovery", detail: "Audited the existing spreadsheet, its formulas and its failure modes, and interviewed the people maintaining it." },
      { phase: "Modelling", detail: "Designed the movement-log schema first, so every level is derived from an immutable trail rather than an editable number." },
      { phase: "Design", detail: "Built the table and filtering system as the core component, then designed the dashboards around it." },
      { phase: "Build", detail: "Shipped stock tracking first, then purchasing, then forecasting — each usable before the next began." },
      { phase: "Migration & launch", detail: "Imported historical stock and supplier data, reconciled against the spreadsheet, then cut over." },
    ],
    aiImpact: [
      "Aggregation pipelines and reporting queries were drafted with AI and reviewed by hand, cutting the slowest part of the backend work.",
      "The messy historical spreadsheet was cleaned and mapped to the new schema using AI-generated transformation scripts.",
      "Forecasting approaches were prototyped and compared quickly instead of committing to the first model that worked.",
      "Component and API documentation was generated from the code, so onboarding a new developer took hours rather than days.",
    ],
    results: [
      "One live stock figure replacing a spreadsheet that was always slightly wrong.",
      "Reordering driven by each item's real consumption instead of shelf-watching.",
      "Full audit trail for every movement, including who recorded it.",
      "Goods-inward entry starts from extracted invoice data rather than manual typing.",
      "[ADD YOUR METRIC — e.g. stockouts reduced, counting hours saved, SKUs under management]",
    ],
    screenshots: [
      { src: "/projects/inventory-dashboard.svg", alt: "Inventory Intelligence dashboard", caption: "Overview: stock value, low-stock alerts and movement trend." },
      { src: "/projects/inventory-table.svg", alt: "Inventory Intelligence stock table", caption: "Dense, filterable stock table built for all-day use." },
      { src: "/projects/inventory-forecast.svg", alt: "Inventory Intelligence reorder forecast", caption: "Per-item reorder point derived from real consumption." },
    ],
    links: [
      { label: "Live demo", href: "#", note: "[ADD LIVE URL]" },
      { label: "Case study", href: "#", note: "[ADD CASE STUDY URL]" },
    ],
    tags: ["React", "Node.js", "MongoDB", "Forecasting", "OCR", "Analytics"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
