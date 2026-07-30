import { type SiteConfig, siteConfigSchema } from "./schema";

/**
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │  THIS IS THE FILE YOU EDIT.                                              │
 * │                                                                          │
 * │  Everything the site says about a person lives here. No component holds  │
 * │  content; no page hard-codes a name. Replace the values below with your  │
 * │  own, run `npm run dev`, and it is your site.                            │
 * │                                                                          │
 * │  The object is validated against `schema.ts` at the bottom of this file, │
 * │  so mistakes surface as build errors that name the field, not as blank   │
 * │  panels you find out about later.                                        │
 * │                                                                          │
 * │  The long-form case studies are the other half: `src/content/work/*.mdx` │
 * └──────────────────────────────────────────────────────────────────────────┘
 */
const config = {
  /* ======================================================================
     IDENTITY
     ====================================================================== */
  name: "Pratik Patil",
  role: "Lead AI Engineer · Retrieval & Agent Orchestration",
  location: "Pune, India",
  timezone: "Asia/Kolkata",
  email: "patilgpratik@gmail.com",
  avatar: "/pratik.png",

  /** Canonical origin. No trailing slash. */
  url: "https://pratikpatil24.github.io",

  /* ======================================================================
     THE PITCH
     The first twelve words decide whether anyone reads the next hundred.
     ====================================================================== */
  hero: {
    lines: [
      { text: "I build the platform layer", accent: false },
      { text: "under AI products.", accent: true },
    ],
    blurb:
      "Lead AI Engineer at HighLevel. I build the two layers every AI product needs and nobody sees: knowledge-base retrieval that answers in under a second across 95M documents, and agent orchestration where prompts, models and tools ship as reviewed configuration instead of code. Six years of it, in production, in regulated domains.",
    ctas: [
      { label: "Read the case studies", href: "#work", external: false },
      { label: "Get in touch", href: "mailto:patilgpratik@gmail.com", external: true },
    ],
  },

  availability: {
    available: true,
    label: "Open to Lead / Staff AI platform roles",
    current: "Retrieval quality instrumentation and agent tool design",
  },

  /* ======================================================================
     HEADLINE METRICS
     The hero bento is built from these. Every one should be defensible in
     an interview — if you cannot explain how it was measured, cut it.
     ====================================================================== */
  headlineMetrics: [
    {
      label: "KB retrieval calls",
      value: "1M",
      unit: "/day",
      note: "Every conversational and voice bot on the platform reads from it",
    },
    {
      label: "Retrieval latency",
      value: "0.5s",
      unit: "p95",
      delta: { from: "10s", to: "0.5s" },
      note: "After moving the index off MongoDB",
    },
    {
      label: "Documents indexed",
      value: "95M",
      note: "Multi-tenant knowledge base, isolated per account",
    },
    {
      // The orchestration headline. A number that encodes an architectural
      // decision reads harder than any adjective for the same idea.
      label: "Behaviour changes",
      value: "0 deploys",
      note: "Agent prompts, models and tools ship as reviewed configuration",
    },
    {
      label: "Assistant users",
      value: "200k+",
      note: "On the agent platform I architected — WhatsApp, SDK and Zendesk",
    },
    {
      label: "Infra cost removed",
      value: "$130k",
      unit: "/yr",
      note: "One migration, measured against the previous run rate",
    },
  ],

  /* ======================================================================
     HOW I WORK
     Opinions, not adjectives. Anything that could appear on any other
     engineer's site does not belong here.
     ====================================================================== */
  principles: [
    {
      title: "Latency is a product decision",
      body: "A bot that thinks for ten seconds is a bot nobody uses twice. Most of my work is the unglamorous half of that sentence — index shape, back-pressure, cache boundaries, and the instrumentation that proves the p95 is still where you left it.",
    },
    {
      title: "Agents need contracts, not vibes",
      body: "Prompts, models, tools and profiles belong behind an API, versioned and reviewable. When behaviour is configuration instead of code, changing it is a decision someone signs off on rather than a diff nobody reads.",
    },
    {
      title: "Own the whole surface",
      body: "Product study, design doc, implementation, tests, rollout, and the maintenance after. Owning the middle is easy. Reliability comes from owning the ends — and from being the person who has to answer for the graph.",
    },
    {
      title: "Scale is a migration problem",
      body: "Almost nothing gets fast by being rewritten. It gets fast by moving data to a store that was built for the access pattern, while production keeps running. That work is unglamorous, risky and where most of the win is.",
    },
  ],

  /* ======================================================================
     EXPERIENCE
     `focus: "earlier"` collapses a role into the compact trail at the
     bottom. Use it to keep the story pointed at what you do now.
     ====================================================================== */
  experience: [
    {
      company: "HighLevel",
      href: "https://www.gohighlevel.com",
      location: "Remote — Texas, USA",
      roles: [
        { title: "Lead Engineer", start: "2026-06", end: null },
        { title: "Software Development Engineer 3", start: "2025-04", end: "2026-06" },
      ],
      summary:
        "Own the AI Knowledge Base end to end — the retrieval layer every conversational and voice bot on the platform reads from.",
      highlights: [
        "Architected high-throughput ingest and retrieval pipelines serving 1M knowledge base retrieval calls a day over 95M documents at sub-second p95.",
        "Led the migration of 54M+ MongoDB documents to OpenSearch — retrieval latency fell from 10s to 0.5s p95 and infra cost by roughly $130k a year.",
        "Designed slot-based, account-level scheduling for a Playwright crawler to reach 200k+ requests/day across tenants, with isolation and back-pressure for static and dynamic sites.",
        "Built memory-efficient CSV querying and transformation over 250 MB, 100k-row tables using DuckDB and GCS streaming.",
        "Run full-cycle ownership — product and customer study, design, build, test, ship, maintain — and guide an SDE 2 on the pod day to day.",
        "Partnered with product and customer success on retrieval-quality instrumentation, and rebuilt the Knowledge Base UI on a shared component library with end-to-end interaction tracking.",
      ],
      stack: [
        "TypeScript",
        "Node.js",
        "OpenSearch",
        "MongoDB",
        "Playwright",
        "DuckDB",
        "Kubernetes",
        "Redis",
        "GCP",
        "LangChain",
      ],
      focus: "primary",
    },
    {
      company: "Turtlemint",
      href: "https://www.turtlemint.com",
      location: "Pune, India — On-site",
      roles: [
        { title: "Senior Software Engineer", start: "2022-10", end: "2025-04" },
        { title: "Software Engineer", start: "2022-04", end: "2022-09" },
      ],
      summary:
        "Architected the configurable agentic AI platform behind insurance sales and operations — then tech-led the 3–4 engineer pod that built on it, and hired the team end to end.",
      highlights: [
        "Architected a configurable agentic AI service: prompts, LLM models, tools and profiles supplied through APIs and message queues, so agent behaviour became reviewable configuration rather than a code change.",
        "Designed the tool layer underneath it — RAG, API, database and event tools, granted per profile — which let an agent retrieve, act, and publish into the existing event-driven architecture instead of just talking.",
        "Ran one engine for two very different consumers, sales and operations, without a fork: each got its own profile, its own guardrails and its own approval trail.",
        "Led the AI insurance assistant built on it, on LangChain and Azure OpenAI, grounded in documents, databases and internal APIs.",
        "Shipped that assistant across a multi-channel chat platform — WhatsApp, an embeddable SDK and Zendesk — serving 200k+ users.",
        "Engineered a reconciliation system processing up to 2M records against flexible data schemas, and a multi-tenant extraction pipeline handling 2,000+ policies a day.",
        "Hired the AI team end to end — job descriptions, system-design and coding rounds — authored the design docs and ran the pod's design reviews.",
      ],
      stack: [
        "Node.js",
        "Django",
        "React",
        "PostgreSQL",
        "LangChain",
        "Azure OpenAI",
        "Kafka",
      ],
      focus: "primary",
    },
    {
      company: "CakeSoft Technologies",
      location: "Pune, India",
      roles: [
        { title: "Software Development Engineer", start: "2020-07", end: "2022-04" },
      ],
      summary:
        "Consumer financial products on public chains — where a bug is permanent, public and expensive. A good place to learn to be careful.",
      highlights: [
        "Led an NFT marketplace supporting ERC-721 and ERC-1155 with fixed-price and auction flows.",
        "Built a customised decentralised exchange with multi-entity fee distribution.",
        "Designed a mass-payment module for bulk transactions via CSV upload, cutting user effort and gas cost.",
      ],
      stack: ["Solidity", "Ethereum", "Polygon", "Web3.js", "Node.js"],
      focus: "earlier",
    },
    {
      company: "Script Lanes",
      location: "Pune, India",
      roles: [
        {
          title: "Full Stack & Machine Learning Intern",
          start: "2020-05",
          end: "2020-07",
        },
      ],
      summary: "First production code — financial data processing and analytics APIs.",
      highlights: [
        "Built bank statement analysis APIs for financial data processing.",
        "Built user event tracking APIs used for analytics and monitoring.",
      ],
      stack: ["Python", "REST APIs"],
      focus: "earlier",
    },
  ],

  /* ======================================================================
     SKILLS
     Grouped by what the work actually is, not by "languages / frameworks /
     tools". At most two groups carry `emphasis`.
     ====================================================================== */
  skills: [
    {
      label: "Agent orchestration",
      emphasis: true,
      items: [
        "LangGraph",
        "LangChain",
        "Tool design",
        "Agent profiles",
        "Guardrails",
        "LLM evals",
        "Prompt versioning",
        "Event-driven agents",
        "OpenAI",
        "Gemini",
        "Azure OpenAI",
      ],
    },
    {
      label: "Retrieval & knowledge bases",
      emphasis: true,
      items: [
        "RAG",
        "Hybrid search",
        "Vector search",
        "Embeddings",
        "Chunking",
        "Reranking",
        "OpenSearch",
        "Retrieval-quality instrumentation",
        "Ingest pipelines",
      ],
    },
    {
      label: "Systems at scale",
      emphasis: true,
      items: [
        "High-throughput services",
        "Back-pressure",
        "Multi-tenancy",
        "Caching",
        "Observability",
        "API design",
        "Zero-downtime migration",
      ],
    },
    {
      label: "Languages",
      items: ["TypeScript", "Python", "JavaScript", "Solidity"],
      emphasis: false,
    },
    {
      label: "Backend & web",
      items: ["Node.js", "NestJS", "Django", "FastAPI", "React", "Vue", "REST"],
      emphasis: false,
    },
    {
      label: "Data & search",
      items: [
        "OpenSearch",
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "Kafka",
        "RabbitMQ",
        "DuckDB",
      ],
      emphasis: false,
    },
    {
      label: "Cloud & platform",
      items: [
        "GCP",
        "Azure",
        "Kubernetes",
        "Docker",
        "Jenkins",
        "CI/CD",
        "Microservices",
      ],
      emphasis: false,
    },
    {
      label: "Leading",
      items: [
        "Tech-leading 3–4 engineer pods",
        "Design docs",
        "Design reviews",
        "Hiring loops",
        "Mentoring",
        "Cross-functional delivery",
      ],
      emphasis: false,
    },
  ],

  education: [
    {
      school: "Pune Institute of Computer Technology",
      credential: "B.E. Computer Engineering",
      period: "2016 — 2020",
      note: "CGPA 9.19",
    },
  ],

  awards: [
    {
      title: "Winner, Smart India Hackathon 2020",
      issuer: "Government of India",
      year: "2020",
      note: "First prize on the Bajaj Finserv problem statement — voice-dictated medical prescriptions, from 130+ national submissions.",
    },
    {
      title: "Best Innovation Award, Smart India Hackathon 2018",
      issuer: "Government of India",
      year: "2018",
    },
    {
      title: "Chairman, PICT ACM Student Chapter",
      issuer: "ACM",
      year: "2018 — 2020",
      note: "Chapter recognised as the Best ACM Student Chapter in India, 2018.",
    },
  ],

  /* ======================================================================
     LINKS
     ====================================================================== */
  socials: [
    { label: "GitHub", href: "https://github.com/PratikPatil24", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/pratikpatil24/",
      icon: "linkedin",
    },
    { label: "Email", href: "mailto:patilgpratik@gmail.com", icon: "mail" },
  ],

  nav: [
    { label: "Work", href: "#work", external: false },
    { label: "Approach", href: "#approach", external: false },
    { label: "Experience", href: "#experience", external: false },
    { label: "Contact", href: "#contact", external: false },
  ],

  seo: {
    description:
      "Lead AI Engineer in Pune. I build the platform layer under AI products — agent orchestration where behaviour ships as config, and KB retrieval at 1M calls a day over 95M documents.",
    keywords: [
      "AI platform engineer",
      "agent orchestration",
      "agentic AI platform",
      "knowledge base retrieval",
      "RAG",
      "LangGraph",
      "LangChain",
      "LLM evals",
      "vector search",
      "OpenSearch",
      "distributed systems",
      "Pune",
    ],
  },
} satisfies SiteConfig;

/**
 * Parsed, not just asserted. `satisfies` above catches shape errors at compile
 * time; this catches value errors (a bad email, a 300-character summary, a
 * date that isn't YYYY-MM) at build time.
 */
export const site: SiteConfig = siteConfigSchema.parse(config);

/** Roles you want front and centre. */
export const primaryExperience = site.experience.filter((e) => e.focus === "primary");

/** Everything before that, kept short on purpose. */
export const earlierExperience = site.experience.filter((e) => e.focus === "earlier");
