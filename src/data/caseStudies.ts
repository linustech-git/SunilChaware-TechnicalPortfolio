import { architectures, type Stage } from "./architecture";
import { links } from "./site";

export type StudyType = "Company project" | "Personal project" | "Architecture proposal";

export interface StudyLink {
  label: string;
  href: string;
}

export interface Decision {
  title: string;
  decision: string;
  rationale: string;
  tradeoff: string;
}

export interface ImplementationGroup {
  title: string;
  points: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  type: StudyType;
  status: string;
  organisation?: string;
  period?: string;
  summary: string;
  tags: string[];
  overview: string[];
  context: { business: string[]; technical: string[] };
  problem: string[];
  constraints: string[];
  role: { owned: string[]; contributed: string[]; notClaimed: string };
  stack: { group: string; items: string[] }[];
  architecture: { summary: string; caption: string; stages: Stage[]; components: string[] };
  decisions: Decision[];
  implementation: ImplementationGroup[];
  performance: string[];
  security: string[];
  reliability: string[];
  outcomes: string[];
  outcomesNote: string;
  lessons: string[];
  links?: StudyLink[];
  disclosure?: string;
}

const diagram = (id: string): Stage[] => architectures.find((a) => a.id === id)?.stages ?? [];

const companyDisclosure =
  "Company project. Diagrams are generalised and sanitised. No source code, customer data, internal names, schemas or proprietary architecture are shown. Work done by colleagues is not claimed here.";

export const caseStudies: CaseStudy[] = [
  {
    slug: "sims-nextgen",
    title: "SIMS Nextgen",
    subtitle: "Enterprise SaaS modernization: legacy data migration and next-generation modules",
    type: "Company project",
    status: "Delivered contributions",
    organisation: "ParentPay India Ltd.",
    period: "Jul 2025 - Present",
    summary:
      "Contributions to a next-generation enterprise SaaS platform for schools, including the architecture and development lead role on a legacy-to-new data extraction pipeline.",
    tags: ["C# / .NET", "React", "SQL Server", "Azure", "Data migration"],
    overview: [
      "SIMS Nextgen is an enterprise SaaS platform for schools, built to succeed a long-lived legacy product.",
      "My contribution spans module architecture, database and API design, a Data Extraction (DEX) pipeline that moves legacy data to the new platform, and query performance work on critical features.",
    ],
    context: {
      business: [
        "A mature product with a large installed base is being replaced by a new platform. Customers need their existing data to arrive correctly, and the legacy and new products need to coexist during the transition.",
      ],
      technical: [
        "The legacy and new systems model the same domain differently. The legacy schema carries years of accumulated decisions and does not enforce every relationship through foreign keys.",
        "The new platform uses C#/.NET, React and SQL Server on Azure, with schema changes managed through Evolve DB.",
      ],
    },
    problem: [
      "Move data from the legacy product to the new platform reliably, without being able to ask the source database what depends on what, and without leaving the target inconsistent when a run fails part-way.",
      "Keep a path open for data to flow back from the new product to the legacy one during the transition.",
    ],
    constraints: [
      "Schema differences: structures, naming and cardinality do not map one to one.",
      "Incomplete or missing foreign-key constraints in the source.",
      "A record cannot be extracted or loaded safely before the records it refers to.",
      "Deletions must be detected without a reliable delete marker.",
      "A partial run must not leave the target in an inconsistent state.",
      "Confidentiality: customer data and internals cannot be published.",
    ],
    role: {
      owned: [
        "Led development and architecture of the DEX pipeline.",
        "Set up the path for data sync writeback from the new product to the legacy product.",
        "Database schema design and API structure for the modules assigned to me.",
        "Query optimization on critical features.",
        "Sprint planning, sprint goals, retrospectives and release scheduling.",
        "Key-feature scenarios with constraints, to incorporate end-user feedback.",
        "Architecture and testing plan for an internal EDI read/write NuGet library.",
      ],
      contributed: [
        "System architecture and repository setup for the exams module of the NextGen platform.",
      ],
      notClaimed:
        "The overall platform architecture and the modules built by other engineers and teams are not claimed as my work.",
    },
    stack: [
      { group: "Backend", items: ["C#", ".NET", "SQL Server", "Evolve DB"] },
      { group: "Frontend", items: ["React"] },
      { group: "Cloud and quality", items: ["Azure", "Kiuwan"] },
    ],
    architecture: {
      summary:
        "A generalised view of the DEX pipeline. Dependencies are declared explicitly and drive the order of extraction, instead of being inferred from database constraints.",
      caption: "Generalised data migration flow. No source or target internals are shown.",
      stages: diagram("data-migration"),
      components: [
        "A declared dependency graph that replaces missing database constraints.",
        "A sequencer that orders extraction from the graph.",
        "Interlocks that hold dependent steps until their prerequisites succeed.",
        "Mapping and deletion handling between the two schemas.",
      ],
    },
    decisions: [
      {
        title: "Model dependencies explicitly",
        decision: "Declare dependencies between extraction steps instead of reading them from the database.",
        rationale: "The source schema cannot be trusted to describe its own relationships.",
        tradeoff: "The dependency model must be maintained alongside the schema.",
      },
      {
        title: "Interlocks between steps",
        decision: "A dependent step does not start until the steps it relies on have completed successfully.",
        rationale: "Preserves referential consistency even when the database cannot enforce it.",
        tradeoff: "Strict ordering reduces parallelism. Independent branches are candidates for parallel processing.",
      },
      {
        title: "Re-runnable, isolated steps",
        decision: "Failed steps are isolated and can be re-run, so a run resumes instead of restarting.",
        rationale: "Large migrations will fail somewhere. Recovery has to be cheap and safe.",
        tradeoff: "Each step must be designed to be safely repeatable.",
      },
      {
        title: "Lookup-based deletion handling",
        decision: "Use lookups against source data to find records that no longer exist.",
        rationale: "There is no reliable delete marker in the source.",
        tradeoff: "Adds lookup work to each run.",
      },
    ],
    implementation: [
      {
        title: "Dependency-aware sequencing",
        points: [
          "Extraction order is derived from the declared dependencies, so parents are always processed before children.",
          "Dependencies are defined from application knowledge rather than database metadata.",
        ],
      },
      {
        title: "Failure management",
        points: [
          "Failed steps are isolated from the rest of the run.",
          "A run can be resumed from the failed step.",
        ],
      },
      {
        title: "Writeback groundwork",
        points: ["Set up the path for data sync writeback from the new product back to the legacy product."],
      },
      {
        title: "Delivery practice",
        points: [
          "Key-feature scenarios were written with their constraints so that end-user feedback could be incorporated.",
          "Static code quality analysis with Kiuwan is part of the toolchain.",
        ],
      },
    ],
    performance: [
      "Query optimization on critical features gave an improvement of about 20% (figure from my CV).",
      "Sequencing trades some parallelism for correctness. Independent branches of the dependency graph can still be processed in parallel.",
      "Throughput and dataset sizes are not published.",
    ],
    security: [
      "Customer and school data are never shown on this site.",
      "Employer-specific schema and architecture internals are intentionally omitted.",
    ],
    reliability: [
      "Failed steps are isolated and re-runnable.",
      "A partial run must not leave the target in an inconsistent state. This was an explicit design goal.",
    ],
    outcomes: [
      "DEX pipeline for migrating legacy product data, with architecture and development led by me.",
      "Groundwork for data sync writeback from the new product to the legacy product.",
      "About 20% performance improvement on critical features through query optimization (CV).",
    ],
    outcomesNote: "No other performance, throughput or volume figures are published.",
    lessons: [
      "When the database cannot describe its own relationships, an explicit dependency model is more reliable than inference.",
      "Design migration steps to be re-runnable from the start. Retrofitting recovery is much harder.",
      "Strict ordering and parallelism pull in opposite directions. Make independent branches visible so they can be parallelised.",
    ],
    disclosure: companyDisclosure,
  },
  {
    slug: "speclink-cloud",
    title: "SpecLink Cloud",
    subtitle: "Performance engineering and microservice extraction",
    type: "Company project",
    status: "Delivered contributions",
    organisation: "Winjit Technologies (RIB Software)",
    period: "Apr 2022 - Jul 2025",
    summary:
      "Delivery lead for SDLC activities on an enterprise SaaS platform, including a dedicated microservice and multithreading for a compute-heavy engine, and RBAC, MFA and SSO.",
    tags: ["Angular", ".NET Core", "SQL Server", "Microservices", "SSO / MFA"],
    overview: [
      "SpecLink Cloud is an enterprise SaaS platform. I led SDLC activities for it using Agile methods and took part in architecture discussions, code reviews, sprint planning and CI/CD releases.",
      "Two pieces of work stand out: extracting the Link Engine into a dedicated, multithreaded microservice, and implementing role-based access control, MFA and SSO.",
    ],
    context: {
      business: [
        "An enterprise SaaS product with multiple customer organisations, where access control and predictable performance matter.",
      ],
      technical: [
        "Angular front end on .NET Core, SQL Server for data, Azure DevOps for pipelines, Serilog for logging and SignalR for real-time features.",
        "One engine, the Link Engine, was a compute-heavy workload with different resource needs from the rest of the application.",
      ],
    },
    problem: [
      "The Link Engine was a performance-sensitive workload sharing a process and scaling profile with the general application.",
      "The platform also needed stronger identity and access control for enterprise customers.",
    ],
    constraints: [
      "A new service adds network calls, deployment steps and distributed debugging. The workload had to justify that cost.",
      "The change had to ship through the existing CI/CD process and release schedule.",
      "Employer-specific internals cannot be disclosed.",
    ],
    role: {
      owned: [
        "Led SDLC activities for SpecLink Cloud using Agile methodology.",
        "Implemented role-based access control, MFA and SSO.",
        "Introduced a dedicated microservice and multithreading for the Link Engine (per my CV).",
      ],
      contributed: [
        "Architecture discussions, code reviews, sprint planning and CI/CD releases, as part of the wider team.",
      ],
      notClaimed:
        "The platform as a whole, and the work of other engineers on the team, are not claimed as my own.",
    },
    stack: [
      { group: "Backend", items: [".NET Core", "SQL Server", "SignalR", "Serilog"] },
      { group: "Frontend", items: ["Angular"] },
      { group: "Delivery", items: ["Azure DevOps", "CI/CD", "Agile"] },
      { group: "Security", items: ["RBAC", "MFA", "SSO"] },
    ],
    architecture: {
      summary:
        "A generalised pattern for extracting a dedicated engine service. The core API delegates the heavy workload to a separate, multithreaded service, while authentication and rate limiting stay at the edge.",
      caption: "Reference pattern for a dedicated engine service. Not the product's actual topology.",
      stages: diagram("microservices"),
      components: [
        "Front-end SPA for the user interface.",
        "A single API entry point responsible for authentication and rate limiting.",
        "A core API for general business logic.",
        "A separate service for the heavy workload.",
        "Relational stores owned by the services that use them.",
      ],
    },
    decisions: [
      {
        title: "Extract only where the workload justifies it",
        decision: "Move the Link Engine into its own service.",
        rationale: "It is a distinct, CPU-bound workload with a different scaling profile.",
        tradeoff: "More operational surface: network calls, deployment complexity and distributed debugging.",
      },
      {
        title: "Multithreading inside the engine",
        decision: "Make the engine multithreaded.",
        rationale: "A compute-heavy workload benefits from using available cores.",
        tradeoff: "Concurrency adds complexity in shared state and testing.",
      },
      {
        title: "Authenticate once, authorize at every API",
        decision: "Combine SSO, MFA and role-based policies.",
        rationale: "Central identity with enforcement close to the data.",
        tradeoff: "The identity provider becomes a critical dependency.",
      },
    ],
    implementation: [
      {
        title: "Link Engine service",
        points: [
          "Introduced a dedicated microservice for the Link Engine.",
          "Introduced multithreading within the engine.",
          "Result reported on my CV: 30% performance improvement.",
        ],
      },
      {
        title: "Access control",
        points: [
          "Implemented role-based access control.",
          "Implemented MFA and SSO.",
        ],
      },
      {
        title: "Delivery and observability",
        points: [
          "Releases went through Azure DevOps pipelines.",
          "Serilog was part of the logging approach.",
        ],
      },
    ],
    performance: [
      "Link Engine performance improved by 30% after introducing a dedicated microservice and multithreading (CV figure).",
      "Isolating the engine lets it scale independently of the core application.",
      "The measurement method and baseline are not published here.",
    ],
    security: [
      "Role-based access control, MFA and SSO were implemented.",
      "Authorization is enforced at the API, never trusted to the client.",
    ],
    reliability: [
      "Isolating a heavy workload protects the core application from its resource spikes.",
      "Service boundaries mean data ownership stays per service, which avoids shared-schema coupling.",
    ],
    outcomes: [
      "Link Engine performance improved by 30% through a dedicated microservice and multithreading (CV).",
      "RBAC, MFA and SSO implemented.",
      "SDLC activities for the platform led using Agile practices.",
    ],
    outcomesNote: "No other metrics are published. Figures come from my CV.",
    lessons: [
      "Splitting out a service is worth it when a workload has a distinct scaling profile, and not before.",
      "Measure before and after. A single clear number is more credible than several vague ones.",
      "Put authentication, throttling and other cross-cutting concerns at the edge instead of in every service.",
    ],
    disclosure: companyDisclosure,
  },
  {
    slug: "numerinus",
    title: "Numerinus",
    subtitle: "Financial computation ecosystem for .NET",
    type: "Personal project",
    status: "Independent product",
    period: "Mar 2026 - Present",
    summary:
      "An independent product I own end to end: a high-performance .NET financial computation library, with licensing, telemetry, payments, an admin dashboard and an AI support agent.",
    tags: [".NET library", "NuGet", "React", "PostgreSQL", "RAG"],
    overview: [
      "Numerinus is a collection of high-performance .NET numerical computing libraries, currently focused on financial computation.",
      "I own it end to end as architect, developer and product owner. It is a personal product, not an employer project.",
    ],
    context: {
      business: [
        "A library becomes a product when it has distribution, licensing, billing and support. Numerinus treats those as product concerns from the start.",
      ],
      technical: [
        "A .NET library distributed via NuGet, with a platform for license validation and telemetry, a React front end over .NET minimal APIs, PostgreSQL with Entity Framework, and a third-party payment gateway.",
      ],
    },
    problem: [
      "Provide real-world financial formulas (EMI, amortization, prepayments) as a fast, ergonomic .NET library, and wrap it in the infrastructure needed to distribute, license and support it as a product.",
    ],
    constraints: [
      "A single owner, so scope and operational overhead have to stay manageable.",
      "API ergonomics and performance matter directly to library consumers.",
      "Payments and licensing need to be correct and observable.",
    ],
    role: {
      owned: [
        "Product ownership, architecture and implementation, end to end.",
        "The financial computation library, including loan modelling and tiered pricing.",
        "The licensing, validation and telemetry platform (API and SDK).",
        "Payment gateway integration with checkout sessions and webhooks.",
        "The admin dashboard for analytics, users, licenses and transactions.",
        "FINO, a RAG-powered assistant for documentation and account questions.",
      ],
      contributed: [],
      notClaimed: "This is a personal project. No employer work is included.",
    },
    stack: [
      { group: "Library", items: ["C#", ".NET", "NuGet"] },
      { group: "Platform", items: [".NET minimal APIs", "Entity Framework", "PostgreSQL"] },
      { group: "Web", items: ["React", "TanStack"] },
      { group: "AI", items: ["RAG"] },
    ],
    architecture: {
      summary:
        "A library and SDK at the edge of customers' applications, backed by a licensing and telemetry API, a web front end, payments and an AI support agent.",
      caption: "High-level product architecture. Simplified for readability.",
      stages: [
        { title: "Consumers", nodes: [{ label: "Customer .NET apps", note: "NuGet package" }] },
        { title: "SDK", nodes: [{ label: "License validation" }, { label: "Telemetry" }] },
        {
          title: "Platform API",
          nodes: [{ label: ".NET minimal APIs", note: "Licensing, telemetry, webhooks" }],
        },
        { title: "Data", nodes: [{ label: "PostgreSQL", note: "Entity Framework" }] },
        {
          title: "Web and operations",
          nodes: [{ label: "React front end" }, { label: "Admin dashboard" }],
        },
        {
          title: "Payments and support",
          nodes: [{ label: "Payment gateway", note: "Checkout, webhooks" }, { label: "FINO", note: "RAG assistant" }],
        },
      ],
      components: [
        "A financial computation library for .NET.",
        "A licensing, validation and telemetry platform with API and SDK.",
        "A React and TanStack front end.",
        "Payment gateway integration.",
        "An admin dashboard.",
        "FINO, a RAG-powered assistant.",
      ],
    },
    decisions: [
      {
        title: "Treat licensing and telemetry as product concerns",
        decision: "Build licensing, validation and telemetry alongside the library, not afterwards.",
        rationale: "Turns the library into a product ecosystem.",
        tradeoff: "More platform to build and operate for a single owner.",
      },
      {
        title: "Minimal APIs with PostgreSQL and EF",
        decision: "Use .NET minimal APIs over PostgreSQL with Entity Framework.",
        rationale: "A small, fast surface that matches the scale of the platform.",
        tradeoff: "Fewer built-in conventions than a larger framework layout.",
      },
      {
        title: "Delegate payments to a gateway",
        decision: "Integrate a third-party gateway using checkout sessions and webhooks.",
        rationale: "Avoids handling card data directly.",
        tradeoff: "Depends on the gateway's availability and webhook delivery.",
      },
      {
        title: "RAG-based support agent",
        decision: "Answer documentation and account questions through a RAG agent (FINO).",
        rationale: "Scales support for a one-person product.",
        tradeoff: "Answer quality depends on retrieval quality and documentation.",
      },
    ],
    implementation: [
      {
        title: "Library",
        points: [
          "Real-world financial formulas, including EMI, amortization and prepayments.",
          "A tiered pricing model.",
          "API ergonomics, performance and NuGet packaging treated as first-class concerns.",
        ],
      },
      {
        title: "Platform",
        points: [
          "Licensing, validation and telemetry via an API and an SDK.",
          "Payment checkout sessions and webhook handling.",
          "An admin dashboard for analytics, user and license management and transaction monitoring.",
        ],
      },
      {
        title: "Support",
        points: ["FINO answers documentation and account questions using retrieval-augmented generation."],
      },
    ],
    performance: [
      "Performance is a design goal of the library. No benchmark figures are published.",
      "The platform API is built on minimal APIs to keep the request path lean.",
    ],
    security: [
      "Payments are delegated to a third-party gateway.",
      "License validation is enforced server-side through the platform API.",
    ],
    reliability: [
      "Telemetry gives visibility into how the SDK and library behave in the field.",
      "Webhook-driven payment flows need idempotent handling and monitoring. The admin dashboard includes transaction monitoring.",
    ],
    outcomes: [
      "A .NET financial computation library with loan modelling and tiered pricing.",
      "A licensing, validation and telemetry platform (API and SDK).",
      "A payment integration, an admin dashboard and the FINO assistant.",
    ],
    outcomesNote: "No adoption, download, revenue or benchmark figures are published.",
    lessons: [
      "A library is only half of a product. Distribution, licensing and support decide whether it can be used.",
      "Owning every layer sharpens API design, because the cost of awkward APIs shows up in your own integration work.",
      "Keep scope honest. Planned items are labelled as planned.",
    ],
    links: [
      { label: "numerinus.dev", href: links.numerinus },
      { label: "NuGet profile", href: links.nuget },
      {
        label: "Article: Inside the Numerinus Ecosystem",
        href: "https://medium.com/@linustech/modernizing-the-financial-calculations-inside-the-numerinus-ecosystem-f9d4a408da91",
      },
    ],
    disclosure: "Personal project. It is independent of any employer.",
  },
  {
    slug: "taskprocessor",
    title: "TaskProcessor",
    subtitle: "Controlled concurrency library for .NET",
    type: "Personal project",
    status: "Open-source library",
    summary:
      "A lightweight .NET library for controlled parallel execution with retry policies and failure handling, built for high-volume workloads.",
    tags: [".NET", "Concurrency", "Retry policies", "NuGet"],
    overview: [
      "TaskProcessor is a lightweight .NET library for controlled parallel execution. It adds retry policies and failure handling for high-volume workloads.",
      "It is a personal project, built independently of any employer.",
    ],
    context: {
      business: [
        "High-volume background work (many independent units of work) is common in enterprise systems, and it is easy to get wrong when parallelism is unbounded or failures are handled ad hoc.",
      ],
      technical: [
        "Unbounded parallelism can overwhelm downstream systems. Transient failures need retries, while permanent failures need to be surfaced without stopping the whole batch.",
      ],
    },
    problem: [
      "Run many units of work in parallel under explicit control, retry transient failures predictably and handle failures without losing visibility of what happened.",
    ],
    constraints: [
      "Lightweight: easy to adopt without a heavy framework.",
      "Predictable behaviour under load.",
      "Usable across different kinds of workloads.",
    ],
    role: {
      owned: ["Design, implementation and publication of the library."],
      contributed: [],
      notClaimed: "This is a personal project. No employer code is included.",
    },
    stack: [
      { group: "Language and runtime", items: ["C#", ".NET"] },
      { group: "Distribution", items: ["NuGet"] },
    ],
    architecture: {
      summary:
        "A conceptual view: callers submit work, the library limits how much runs at once, applies the retry policy to failures, and reports results and failures.",
      caption: "Conceptual overview. See the article and repository for the actual API.",
      stages: [
        { title: "Caller", nodes: [{ label: "Units of work" }] },
        { title: "Control", nodes: [{ label: "Concurrency limit", note: "Bounded parallelism" }] },
        { title: "Execution", nodes: [{ label: "Parallel workers" }] },
        { title: "Resilience", nodes: [{ label: "Retry policy" }, { label: "Failure handling" }] },
        { title: "Outcome", nodes: [{ label: "Results and failures" }] },
      ],
      components: [
        "Controlled parallel execution.",
        "Retry policies.",
        "Failure handling.",
      ],
    },
    decisions: [
      {
        title: "Bound the parallelism",
        decision: "Make concurrency an explicit, controlled setting.",
        rationale: "Protects downstream systems from overload.",
        tradeoff: "Throughput is capped by design.",
      },
      {
        title: "Make retries a policy",
        decision: "Express retry behaviour as a policy rather than hand-written loops.",
        rationale: "Consistent, reviewable behaviour across workloads.",
        tradeoff: "Policies need sensible defaults and clear documentation.",
      },
      {
        title: "Keep it lightweight",
        decision: "Ship a small library with a focused scope.",
        rationale: "Lower adoption cost and lower maintenance.",
        tradeoff: "Does not try to be a full job-scheduling framework.",
      },
    ],
    implementation: [
      {
        title: "Scope",
        points: [
          "Controlled parallel execution, retry policies and failure handling for high-volume workloads.",
          "The exact API, defaults and internals are documented in the repository and the article, not duplicated here.",
        ],
      },
    ],
    performance: [
      "Designed for high-volume workloads. No benchmark figures are published.",
      "Bounded concurrency is a deliberate trade of peak throughput for stability.",
    ],
    security: [
      "A library carries no data of its own. Callers remain responsible for what their units of work do.",
    ],
    reliability: [
      "Retry policies handle transient failures.",
      "Failure handling keeps one failing unit from silently hiding the rest of the results.",
    ],
    outcomes: ["A published .NET library for controlled parallel execution with retries and failure handling."],
    outcomesNote: "No adoption or performance figures are published.",
    lessons: [
      "Concurrency limits and retry behaviour are policy decisions. They belong in one reviewable place.",
      "A small, focused library is easier to trust than a broad one.",
    ],
    links: [
      {
        label: "Article: Why I created TaskProcessor",
        href: "https://medium.com/@linustech/why-did-i-create-taskprocessor-nuget-e49ab07b43d6",
      },
      { label: "NuGet profile", href: links.nuget },
    ],
    disclosure: "Personal project. It is independent of any employer.",
  },
  {
    slug: "sims-compass",
    title: "SIMS Compass",
    subtitle: "AI-powered enterprise API orchestration",
    type: "Architecture proposal",
    status: "Architecture proposal, not in production",
    summary:
      "A multi-stage LLM architecture that answers natural-language questions by discovering, selecting and orchestrating existing APIs, with sensitive data masked before it reaches the answer model.",
    tags: ["LLM orchestration", "MCP", "API discovery", "Data masking"],
    overview: [
      "SIMS Compass is presented as an architecture proposal and technical vision. It is not described as a production system.",
      "It lets a user ask a question in plain language and get an answer built from the right API calls, without knowing which APIs exist and without exposing sensitive data to an LLM.",
    ],
    context: {
      business: [
        "A large product exposes many APIs. Users and support staff should be able to get answers without learning the API surface.",
      ],
      technical: [
        "API metadata is exposed through MCP. Several narrowly scoped LLM calls are used, and API calls run with the user's own permissions.",
      ],
    },
    problem: [
      "Answer natural-language questions from existing APIs in a way that is permission-correct, auditable and safe for sensitive data.",
    ],
    constraints: [
      "The model must never widen a user's access.",
      "Sensitive values must not reach the answer-generation model.",
      "Latency and cost grow with each model call.",
      "Ambiguous questions need a safe fallback.",
    ],
    role: {
      owned: ["Authored the architecture proposal and technical vision."],
      contributed: [],
      notClaimed:
        "Implementation status of individual stages is not claimed. It is a target architecture, and no production results are asserted.",
    },
    stack: [
      { group: "AI", items: ["LLM orchestration", "MCP", "Prompt design"] },
      { group: "Platform", items: ["API orchestration", "Bearer token propagation", "Structured responses"] },
    ],
    architecture: {
      summary:
        "Eight stages, each with a narrow responsibility: question, intent, discovery, selection, execution, masking, answer and restore.",
      caption: "Target architecture, generalised. No product-specific details are shown.",
      stages: diagram("sims-compass"),
      components: [
        "Intent analysis and tag generation.",
        "An API metadata catalogue exposed through MCP.",
        "An operation-selection LLM.",
        "An orchestration layer that runs API calls and resolves dependencies.",
        "Masking and unmasking around answer generation.",
      ],
    },
    decisions: [
      {
        title: "Separate LLM calls per responsibility",
        decision: "Split intent, selection and answering into separate calls with narrow prompts.",
        rationale: "Better control, auditability and easier evaluation of each stage.",
        tradeoff: "Three model calls add latency and cost.",
      },
      {
        title: "Propagate the user's bearer token",
        decision: "Execute API calls with the caller's own token.",
        rationale: "The model cannot widen access beyond what the user already has.",
        tradeoff: "Requires every API to honour token-based authorization properly.",
      },
      {
        title: "Mask before answering",
        decision: "Mask sensitive values before the answer model and restore them only in the final response.",
        rationale: "Keeps sensitive data away from the model.",
        tradeoff: "Masking limits what the answer model can reason about.",
      },
    ],
    implementation: [
      {
        title: "Planned flow",
        points: [
          "1. The user submits a natural-language question.",
          "2. An LLM classifies relevance and generates API-related tags.",
          "3. API metadata shortlists relevant APIs.",
          "4. A second LLM selects the required operations.",
          "5. The orchestration layer executes the APIs, resolving dependencies and running independent calls in parallel.",
          "6. Sensitive values are masked before reaching the answer-generation LLM.",
          "7. The final response is generated.",
          "8. Sensitive values are restored in the response.",
        ],
      },
      {
        title: "Key concepts",
        points: [
          "Multi-stage LLM orchestration with a separate responsibility per stage.",
          "MCP-based API metadata for discovery and selection.",
          "Parallel API execution with bearer token propagation.",
          "Structured API responses.",
        ],
      },
    ],
    performance: [
      "Independent API calls run in parallel.",
      "Multiple model calls add latency. Narrow prompts and parallel execution are the main levers.",
      "No latency or accuracy figures exist, because this is a proposal.",
    ],
    security: [
      "The user's bearer token is propagated, so calls run with the user's permissions.",
      "Sensitive values are masked before answer generation and restored afterwards.",
      "Never trust the model for authorization decisions.",
    ],
    reliability: [
      "Validate structured API responses before use.",
      "Fall back to a clarification question when intent is ambiguous.",
      "Run independent API calls in parallel and handle partial failures explicitly.",
    ],
    outcomes: ["An architecture proposal covering the full question-to-answer pipeline."],
    outcomesNote: "This is a proposal. No production results or metrics are claimed.",
    lessons: [
      "Splitting an LLM workflow into narrow stages makes each stage testable and auditable.",
      "Authorization belongs in the API layer, never in the model.",
      "Masking decisions shape what the model can usefully do, so design them early.",
    ],
    disclosure:
      "Architecture proposal. Presented as target architecture and technical vision, with no claims of production use. Generalised and sanitised.",
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
