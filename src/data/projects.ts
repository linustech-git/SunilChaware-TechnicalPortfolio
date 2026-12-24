import { links } from "./site";

export type Status = "Delivered" | "In production use" | "Independent product" | "Architecture proposal";

export interface Block {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  kicker: string;
  status: Status;
  summary: string;
  tags: string[];
  featured?: boolean;
  image?: { src: string; alt: string };
  diagram?: string;
  blocks: Block[];
  implemented?: string[];
  planned?: string[];
  links?: ProjectLink[];
  note?: string;
}

export const projects: Project[] = [
  {
    slug: "enterprise-data-migration",
    title: "Enterprise Data Extraction and Migration",
    kicker: "Project A",
    status: "Delivered",
    summary:
      "A Data Extraction (DEX) pipeline that moves legacy product data to a next-generation platform, sequencing extraction by dependency where foreign keys cannot be relied on.",
    tags: ["C# / .NET", "SQL Server", "Data pipelines", "Dependency resolution"],
    diagram: "data-migration",
    blocks: [
      {
        heading: "Context",
        paragraphs: [
          "Moving data from a long-lived legacy product to a new platform is not a copy job. The two systems model the same domain differently, and the legacy schema carries years of accumulated decisions.",
          "I led development and architecture of the DEX pipeline as part of the SIMS Nextgen programme, and set up the path for data sync writeback from the new product back to the legacy one.",
        ],
      },
      {
        heading: "Engineering challenges",
        bullets: [
          "Schema differences: structures, naming and cardinality do not map one to one between the legacy and target models.",
          "Incomplete or missing foreign-key constraints: the database cannot be asked what depends on what, so relationships have to be established from application knowledge.",
          "Extraction ordering: a record cannot be extracted or loaded safely before the records it refers to.",
          "Deletions: removed records must be detected and reflected without a reliable delete marker.",
          "Failure handling: a partial run must not leave the target in an inconsistent state.",
        ],
      },
      {
        heading: "Approach",
        paragraphs: [
          "Dependencies are modelled explicitly instead of being inferred from database constraints. Extraction is then sequenced from that dependency graph, so parents are always processed before children.",
        ],
        bullets: [
          "Dependency-aware sequencing: extraction order is derived from the declared dependencies.",
          "Interlocks: a dependent step does not start until the steps it relies on have completed successfully. This keeps referential consistency even when the database cannot enforce it.",
          "Lookup-based deletion handling: lookups against source data identify records that no longer exist so they can be handled in the target.",
          "Failure management: failed steps are isolated and re-runnable so a run can be resumed instead of restarted.",
        ],
      },
    ],
    implemented: [
      "DEX pipeline for migrating legacy product data (led architecture and development).",
      "Groundwork for data sync writeback from the new product to the legacy product.",
    ],
    note: "Business names, dataset sizes and throughput figures are deliberately not published here.",
  },
  {
    slug: "enterprise-saas-distributed-systems",
    title: "Enterprise SaaS and Distributed Systems",
    kicker: "Project B",
    status: "Delivered",
    summary:
      "Delivery of enterprise SaaS platforms across education, construction software and fintech: SIMS Nextgen, SpecLink Cloud and Terrace Finance.",
    tags: ["ASP.NET Core", "Angular / React", "Microservices", "SSO / MFA / RBAC"],
    diagram: "microservices",
    blocks: [
      {
        heading: "Scope",
        paragraphs: [
          "Across three enterprise SaaS platforms I have worked on the full path from design to production: REST APIs, front-end applications, relational data, CI/CD and release management.",
        ],
        bullets: [
          "SIMS Nextgen (ParentPay): C#/.NET, React, SQL Server, Azure; exams module architecture, DB schema and API design.",
          "SpecLink Cloud (Winjit / RIB Software): Angular, .NET Core, SQL Server, Azure DevOps, Serilog, SignalR.",
          "Terrace Finance (MASDAG): Angular and .NET Core on a microservice-based architecture for a multi-lender platform.",
        ],
      },
      {
        heading: "Selected engineering problems",
        bullets: [
          "Throughput of a compute-heavy engine: the Link Engine in SpecLink Cloud was extracted into a dedicated microservice and made multithreaded, improving its performance by 30%.",
          "Query performance: query optimization improved critical features in SIMS Nextgen by about 20%.",
          "Access control: role-based access control, MFA and SSO were implemented for SpecLink Cloud.",
          "Delivery: sprint planning, code reviews, architecture discussions and CI/CD releases.",
        ],
      },
      {
        heading: "Implementation considerations",
        paragraphs: [
          "Splitting out a service is only worthwhile when the workload justifies the added operational surface. The Link Engine was a clear case: a distinct, CPU-bound workload with different scaling needs from the rest of the application.",
        ],
      },
    ],
    implemented: [
      "Microservice extraction and multithreading for the Link Engine.",
      "RBAC, MFA and SSO.",
      "Query optimization on critical features.",
    ],
    note: "Figures come from my CV. Employer-specific internals are intentionally omitted.",
  },
  {
    slug: "numerinus",
    title: "Numerinus",
    kicker: "Project C",
    status: "Independent product",
    summary:
      "An independent product: high-performance .NET libraries for financial computation, backed by a licensing, telemetry, payments and administration platform.",
    tags: [".NET library", "NuGet", "React", "PostgreSQL", "Licensing", "Telemetry"],
    featured: true,
    image: { src: "/images/projects/numerinus-logo.png", alt: "Numerinus logo" },
    diagram: undefined,
    blocks: [
      {
        heading: "Product",
        paragraphs: [
          "Numerinus is a collection of high-performance .NET numerical computing libraries, currently focused on financial computation. I own it end to end as architect, developer and product owner.",
        ],
      },
      {
        heading: "Architecture",
        bullets: [
          "Library: a .NET library with real-world financial formulas, including EMI, amortization and prepayments, and a tiered pricing model.",
          "Platform: licensing, validation and telemetry across an API and an SDK, which turns the library into a product ecosystem.",
          "Web: React and TanStack front end over .NET minimal APIs, PostgreSQL and Entity Framework.",
          "Payments: third-party payment gateway integration with checkout sessions and webhooks.",
          "Operations: an admin dashboard for analytics, user and license management, and transaction monitoring.",
          "Support: FINO, a RAG-powered AI agent that helps users with documentation and account questions.",
        ],
      },
      {
        heading: "Engineering focus",
        paragraphs: [
          "API ergonomics, performance, NuGet packaging, licensing and telemetry are treated as product concerns from the start, not as afterthoughts.",
        ],
      },
    ],
    implemented: [
      "Financial computation library for .NET with loan modelling and tiered pricing.",
      "Licensing, validation and telemetry platform (API and SDK).",
      "Payment gateway integration (checkout sessions, webhooks).",
      "Admin dashboard for analytics, users, licenses and transactions.",
      "FINO, a RAG-powered documentation and account assistant.",
    ],
    planned: [
      "A dedicated storefront for Numerinus NuGet packages (marked as coming soon on the existing site).",
      "Broader mathematical and statistical modules (to be confirmed by the author).",
    ],
    links: [
      { label: "numerinus.dev", href: links.numerinus },
      { label: "NuGet profile", href: links.nuget },
      {
        label: "Article: Inside the Numerinus Ecosystem",
        href: "https://medium.com/@linustech/modernizing-the-financial-calculations-inside-the-numerinus-ecosystem-f9d4a408da91",
      },
    ],
    note: "No adoption, download, revenue or benchmark figures are published.",
  },
  {
    slug: "sims-compass",
    title: "SIMS Compass: AI-Powered API Orchestration",
    kicker: "Project D",
    status: "Architecture proposal",
    summary:
      "A multi-stage LLM architecture that answers natural-language questions by discovering, selecting and orchestrating existing APIs, with sensitive data masked before it reaches the answer model.",
    tags: ["LLM orchestration", "MCP", "API discovery", "Data masking"],
    diagram: "sims-compass",
    blocks: [
      {
        heading: "Problem",
        paragraphs: [
          "A large product exposes many APIs. A user should be able to ask a question in plain language and get an answer built from the right API calls, without knowing which APIs exist and without exposing sensitive data to an LLM.",
        ],
      },
      {
        heading: "Flow",
        bullets: [
          "1. The user submits a natural-language question.",
          "2. An LLM classifies relevance and generates API-related tags (intent analysis).",
          "3. API metadata is used to shortlist relevant APIs.",
          "4. A second LLM selects the required API operations.",
          "5. The orchestration layer executes the APIs, resolving dependencies and running independent calls in parallel.",
          "6. Sensitive values are masked before being sent to the answer-generation LLM.",
          "7. The final response is generated.",
          "8. Sensitive values are restored in the response.",
        ],
      },
      {
        heading: "Key concepts",
        bullets: [
          "Multi-stage LLM orchestration with separate responsibilities per stage.",
          "API discovery and selection backed by MCP-based API metadata.",
          "Prompt enhancement and context-aware API selection.",
          "Parallel API execution with bearer token propagation, so calls run with the user's own permissions.",
          "Sensitive-data masking and unmasking around the answer-generation step.",
          "Structured API responses.",
        ],
      },
    ],
    implemented: [],
    planned: [
      "The full pipeline above is presented as the target architecture and technical vision.",
    ],
    note: "Presented as an architecture proposal. Implementation status of individual stages must be confirmed by the author before it is described as in production.",
  },
];

export const otherWork = [
  {
    title: "TaskProcessor",
    description:
      "A lightweight .NET library for controlled parallel execution with retry policies and failure handling, built for high-volume workloads.",
    href: "https://medium.com/@linustech/why-did-i-create-taskprocessor-nuget-e49ab07b43d6",
    label: "Read the article",
  },
  {
    title: "ProDodo",
    description: "An open-source console application for managing products on Dodo Payments programmatically.",
    href: "https://github.com/linustech-git/ProDodo",
    label: "View on GitHub",
  },
  {
    title: "agentic-backend",
    description: "A Python experiment using LangChain, LangGraph and RAG to give an Ollama model context.",
    href: "https://github.com/linustech-git/agentic-backend",
    label: "View on GitHub",
  },
];
