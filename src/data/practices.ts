import { architectures, type Stage } from "./architecture";

export type Basis = "Drawn from experience" | "Reference pattern" | "Architecture proposal";
export type ExampleKind = "Company project" | "Personal project" | "Architecture proposal";

export interface Example {
  name: string;
  kind: ExampleKind;
  text: string[];
  href?: string;
  hrefLabel?: string;
}

export interface Topic {
  id: string;
  title: string;
  basis: Basis;
  problem: string;
  stages: Stage[];
  caption: string;
  components: { name: string; responsibility: string }[];
  dataFlow: string[];
  failure: string[];
  scalability: string[];
  security: string[];
  tradeoffs: string[];
  technologies: string[];
  examples: Example[];
}

const diagram = (id: string): Stage[] => architectures.find((a) => a.id === id)?.stages ?? [];

export const practicesIntro =
  "Each topic starts from a problem I have had to solve, then covers the decisions and trade-offs. Every topic is labelled as drawn from my experience, a reference pattern, or a proposal. Diagrams are generalised and sanitised. No employer internals, customer data or unpublished metrics are shown.";

export const topics: Topic[] = [
  {
    id: "distributed-systems",
    title: "Distributed Systems",
    basis: "Drawn from experience",
    problem:
      "Work that spans several steps, processes or data stores cannot rely on one transaction or one database to keep it consistent. The failure mode I design for is a partial run that leaves systems disagreeing.",
    stages: [
      { title: "Trigger", nodes: [{ label: "Run request" }] },
      { title: "Coordinator", nodes: [{ label: "Dependency-aware sequencer", note: "Orders steps from declared dependencies" }] },
      { title: "Workers", nodes: [{ label: "Bounded parallel workers", note: "Independent branches only" }] },
      { title: "Guards", nodes: [{ label: "Interlocks" }, { label: "Retry and failure handling" }] },
      { title: "State", nodes: [{ label: "Target store", note: "Re-runnable, resumable steps" }] },
    ],
    caption: "Generalised from a legacy-to-next-generation data pipeline and a concurrency library. Not a product topology.",
    components: [
      { name: "Sequencer", responsibility: "Derives execution order from explicitly declared dependencies instead of database metadata." },
      { name: "Interlocks", responsibility: "Hold a dependent step until its prerequisites have completed successfully." },
      { name: "Workers", responsibility: "Run independent branches in parallel under a concurrency limit." },
      { name: "Failure handling", responsibility: "Isolate a failed step and make it safe to re-run." },
    ],
    dataFlow: [
      "A run starts and the sequencer builds the order from the declared dependency graph.",
      "Independent branches run in parallel. A dependent step waits at its interlock.",
      "Each step writes to the target. A failed step is isolated while unrelated branches continue.",
      "A resumed run picks up the failed step instead of restarting the whole run.",
    ],
    failure: [
      "Assume every long run fails somewhere, so each step is built to be safely repeatable.",
      "Isolate failures so one bad step does not hide or discard other results.",
      "Retries are a policy, not hand-written loops, so behaviour is consistent and reviewable.",
    ],
    scalability: [
      "Independent branches of the graph can be parallelised. Dependent steps cannot.",
      "Concurrency is bounded on purpose, to protect downstream systems from overload.",
    ],
    security: [
      "Run identity and permissions are explicit per step.",
      "Logs record step outcomes, not customer data.",
    ],
    tradeoffs: [
      "Strict ordering buys consistency but reduces parallelism.",
      "Bounded concurrency caps peak throughput in exchange for predictable behaviour.",
      "An explicit dependency model must be maintained alongside the schema.",
    ],
    technologies: ["C#", ".NET", "SQL Server", "PostgreSQL", "Azure"],
    examples: [
      {
        name: "Data Extraction (DEX) pipeline",
        kind: "Company project",
        text: [
          "I led development and architecture of a pipeline that moves legacy product data to a next-generation platform, where the source schema could not describe its own dependencies.",
          "The decisions: model dependencies explicitly, sequence extraction from them, hold dependent steps with interlocks, and make failed steps re-runnable.",
        ],
        href: "/case-studies/sims-nextgen",
        hrefLabel: "SIMS Nextgen case study",
      },
      {
        name: "TaskProcessor",
        kind: "Personal project",
        text: [
          "A lightweight .NET library for controlled parallel execution with retry policies and failure handling, built for high-volume workloads.",
          "It captures the same two ideas as a reusable component: bound the parallelism, and treat retries and failures as policy.",
        ],
        href: "/case-studies/taskprocessor",
        hrefLabel: "TaskProcessor case study",
      },
    ],
  },
  {
    id: "microservices",
    title: "Microservices Architecture",
    basis: "Drawn from experience",
    problem:
      "One workload has very different resource and scaling needs from the rest of an application, and sharing a process makes the whole system pay for it.",
    stages: diagram("microservices"),
    caption: "Reference pattern for extracting a dedicated engine service. Not the product's actual topology.",
    components: [
      { name: "API entry point", responsibility: "Single place for authentication and rate limiting, so services do not each re-implement them." },
      { name: "Core API", responsibility: "General business logic and orchestration of the heavy workload." },
      { name: "Dedicated engine service", responsibility: "Runs the CPU-bound workload, multithreaded, scaled independently." },
      { name: "Service-owned stores", responsibility: "Each service owns its data to avoid shared-schema coupling." },
    ],
    dataFlow: [
      "The SPA calls the entry point, which authenticates and throttles the request.",
      "The core API handles business logic and delegates the heavy workload to the dedicated service.",
      "The dedicated service returns its result and the core API composes the response.",
    ],
    failure: [
      "Calls between services can fail or be slow, so timeouts and clear error handling are part of the contract.",
      "A failing engine service must not take the core application down with it.",
    ],
    scalability: [
      "The engine service scales on its own profile, separate from the core API.",
      "Isolation keeps resource spikes from the heavy workload away from interactive requests.",
    ],
    security: [
      "Authenticate at the edge. Authorize in every service that owns data.",
      "Service-to-service calls carry identity, so they are never anonymous.",
    ],
    tradeoffs: [
      "Independent scaling and isolation cost network calls, deployment complexity and distributed debugging.",
      "Eventual consistency between services is the price of decoupling.",
      "I extract a service only when a workload has a distinct performance or scaling profile.",
    ],
    technologies: ["ASP.NET Core", ".NET Core", "Angular", "React", "SQL Server", "Azure DevOps", "Serilog"],
    examples: [
      {
        name: "Link Engine extraction (SpecLink Cloud)",
        kind: "Company project",
        text: [
          "On an enterprise SaaS platform I introduced a dedicated microservice and multithreading for a compute-heavy engine. My CV records a 30% performance improvement.",
          "I also worked on a microservice-based multi-lender platform at an earlier employer, as part of a team.",
        ],
        href: "/case-studies/speclink-cloud",
        hrefLabel: "SpecLink Cloud case study",
      },
    ],
  },
  {
    id: "event-driven",
    title: "Event-Driven Architecture",
    basis: "Reference pattern",
    problem:
      "A producer should not wait for, or even know about, every consumer. Work that is slow, bursty or optional has to happen without blocking the request that caused it.",
    stages: diagram("event-driven"),
    caption: "Reference pattern with Azure messaging services. Shown as a pattern, not as a specific delivered system.",
    components: [
      { name: "Producers", responsibility: "Publish facts about what happened. They do not call consumers." },
      { name: "Queues and topics", responsibility: "Buffer and route messages with delivery guarantees (Azure Service Bus)." },
      { name: "Event streams", responsibility: "Carry high-volume telemetry-style events (Azure Event Hubs)." },
      { name: "Handlers", responsibility: "Process messages independently, for example with Azure Functions." },
    ],
    dataFlow: [
      "A producer publishes a message or event after a state change.",
      "The broker stores it and delivers it to subscribed handlers.",
      "A handler processes it and either completes it or lets it retry.",
      "Messages that keep failing move aside for inspection instead of blocking the queue.",
    ],
    failure: [
      "Delivery is at-least-once, so handlers must be idempotent.",
      "Poison messages go to a dead-letter queue and are alerted on.",
      "Retries use back-off so a struggling dependency is not hammered.",
    ],
    scalability: [
      "Handlers scale out with queue depth.",
      "Partitioning gives ordering where it is needed and parallelism everywhere else.",
    ],
    security: [
      "Access to queues and topics is scoped per producer and consumer.",
      "Messages carry identifiers, not unnecessary sensitive data.",
    ],
    tradeoffs: [
      "Decoupling and resilience cost visibility. A request is no longer one traceable call.",
      "Eventual consistency has to be accepted and designed for, including in the UI.",
      "Ordering guarantees and throughput pull against each other.",
    ],
    technologies: ["Azure Service Bus", "Azure Event Hubs", "Azure Functions", "C#", ".NET"],
    examples: [
      {
        name: "Webhook-driven payment flow (Numerinus)",
        kind: "Personal project",
        text: [
          "Numerinus integrates a third-party payment gateway through checkout sessions and webhooks. A webhook is an inbound event, so the same rules apply: handle it idempotently and monitor it.",
          "The admin dashboard includes transaction monitoring for that reason.",
        ],
        href: "/case-studies/numerinus",
        hrefLabel: "Numerinus case study",
      },
    ],
  },
  {
    id: "api-design",
    title: "API Design and Integration",
    basis: "Drawn from experience",
    problem:
      "APIs are products with users. A library or service that is awkward to call, hard to license or invisible in production will not be adopted, whatever its internals look like.",
    stages: [
      { title: "Consumer", nodes: [{ label: "Customer .NET app", note: "NuGet package" }] },
      { title: "SDK", nodes: [{ label: "Ergonomic public API" }, { label: "License validation" }, { label: "Telemetry" }] },
      { title: "Platform API", nodes: [{ label: ".NET minimal APIs", note: "Licensing, telemetry, webhooks" }] },
      { title: "Data", nodes: [{ label: "PostgreSQL", note: "Entity Framework" }] },
      { title: "Integrations", nodes: [{ label: "Payment gateway", note: "Checkout sessions, webhooks" }] },
    ],
    caption: "High-level view of a library-plus-platform product. Simplified.",
    components: [
      { name: "Library", responsibility: "The computation itself, with a small, predictable public API." },
      { name: "SDK", responsibility: "Validates licenses and reports telemetry so the library can be run as a product." },
      { name: "Platform API", responsibility: "Server-side source of truth for licenses, telemetry and payment events." },
      { name: "Admin dashboard", responsibility: "Analytics, users, licenses and transaction monitoring." },
    ],
    dataFlow: [
      "A customer's app calls the library through its public API.",
      "The SDK validates the license against the platform API and reports telemetry.",
      "Payment events arrive by webhook and update license state.",
      "The dashboard reads from the same data to show usage and transactions.",
    ],
    failure: [
      "License checks and telemetry sit outside the core calculation path, so a platform outage should not corrupt results.",
      "Webhook handlers must be idempotent and observable.",
    ],
    scalability: [
      "Minimal APIs keep the request path lean for a small platform.",
      "Telemetry is write-heavy, so it is kept separate from the read paths used by the dashboard.",
    ],
    security: [
      "License enforcement is server-side, never trusted to the client.",
      "Payments go through a gateway, so card data is never handled directly.",
      "Bearer tokens carry the caller's identity to downstream APIs.",
    ],
    tradeoffs: [
      "Treating licensing and telemetry as product concerns means more platform to build for one owner.",
      "A small public API is easier to learn and keeps room to evolve, at the cost of fewer convenience overloads.",
      "Depending on a payment gateway trades control for compliance simplicity.",
    ],
    technologies: [".NET minimal APIs", "Entity Framework", "PostgreSQL", "NuGet", "React", "TanStack", "REST"],
    examples: [
      {
        name: "Numerinus",
        kind: "Personal project",
        text: [
          "A .NET financial computation library that I own end to end as architect, developer and product owner. API ergonomics, performance and NuGet packaging were treated as design concerns from the start.",
          "Licensing, validation and telemetry are built as an API and SDK, so the library behaves as a product ecosystem.",
          "No adoption or benchmark figures are published.",
        ],
        href: "/case-studies/numerinus",
        hrefLabel: "Numerinus case study",
      },
    ],
  },
  {
    id: "database",
    title: "Database Architecture and Performance",
    basis: "Drawn from experience",
    problem:
      "Most performance and correctness problems in business systems end up in the data tier. Slow queries, unmanaged schema changes and unclear ownership are the usual causes.",
    stages: [
      { title: "Request", nodes: [{ label: "API call" }] },
      { title: "Data access", nodes: [{ label: "Entity Framework / Dapper", note: "Chosen per use case" }] },
      { title: "Database", nodes: [{ label: "SQL Server / PostgreSQL" }] },
      { title: "Schema change", nodes: [{ label: "Versioned migrations", note: "Evolve DB" }] },
      { title: "Feedback", nodes: [{ label: "Query plans and logs", note: "Drives optimization" }] },
    ],
    caption: "Generalised data-tier practice. Not a specific schema.",
    components: [
      { name: "Schema and API design", responsibility: "I own schema design and API structure for the modules assigned to me." },
      { name: "Data access layer", responsibility: "Entity Framework for productivity, Dapper where explicit control of the SQL matters." },
      { name: "Migrations", responsibility: "Schema changes are versioned and applied through the delivery pipeline." },
      { name: "Query review", responsibility: "Slow paths are found from plans and logs, then optimized." },
    ],
    dataFlow: [
      "A request reaches the data access layer through the API.",
      "The query runs against the database and returns shaped results.",
      "Plans and logs show where time goes and feed the next optimization.",
      "Schema changes ship as versioned migrations alongside the code.",
    ],
    failure: [
      "Migrations are versioned so a change is repeatable and reviewable.",
      "Data pipelines are designed to be resumable when a step fails.",
    ],
    scalability: [
      "Optimize the queries on critical features first.",
      "Keep data ownership per service to avoid shared-schema coupling.",
      "Query optimization on critical features improved performance by about 20% in one platform (CV figure).",
    ],
    security: [
      "Parameterised access only.",
      "Customer data never leaves its environment or appears in logs or on this site.",
    ],
    tradeoffs: [
      "An ORM speeds delivery. Hand-written SQL gives control. I use each where it fits.",
      "More indexes speed reads but add write cost and maintenance.",
      "Strict schemas catch errors early but make legacy migration harder, which is why that work needed an explicit dependency model.",
    ],
    technologies: ["SQL Server", "PostgreSQL", "Entity Framework Core", "Dapper", "LINQ", "Evolve DB"],
    examples: [
      {
        name: "Critical-feature query optimization (SIMS Nextgen)",
        kind: "Company project",
        text: [
          "Query optimization on critical features gave about a 20% improvement, as recorded on my CV. The baseline and method are not published.",
        ],
        href: "/case-studies/sims-nextgen",
        hrefLabel: "SIMS Nextgen case study",
      },
    ],
  },
  {
    id: "security",
    title: "Application Security",
    basis: "Drawn from experience",
    problem:
      "Identity is shared across a product but permissions differ by role. The risk is a design that trusts the client, or one that widens access somewhere along the call chain.",
    stages: diagram("auth"),
    caption: "Reference pattern combining SSO, MFA, OAuth 2.0 and RBAC.",
    components: [
      { name: "Identity provider", responsibility: "Single sign-on through an OAuth 2.0 flow." },
      { name: "MFA", responsibility: "A second factor for sensitive accounts." },
      { name: "Token", responsibility: "Short-lived bearer access token that carries the caller's identity." },
      { name: "API policies", responsibility: "Validate the token, check role against operation, apply rate limits." },
    ],
    dataFlow: [
      "The user signs in through the identity provider and completes MFA.",
      "The client receives a token and sends it as a bearer token.",
      "The API validates it, checks the caller's role against the operation and applies rate limits.",
    ],
    failure: [
      "The identity provider is a critical dependency, so its failure mode must be planned for.",
      "Throttle login and token endpoints against abuse.",
    ],
    scalability: [
      "Short-lived tokens are validated locally, avoiding a central lookup on every call.",
      "Rate limiting at the edge protects every downstream service.",
    ],
    security: [
      "Authenticate once at the identity provider and authorize at every API.",
      "Never trust the client for authorization decisions.",
      "Use roles for coarse access and policies for finer rules.",
    ],
    tradeoffs: [
      "Central identity simplifies access control but concentrates risk.",
      "Short-lived tokens reduce exposure but need a refresh mechanism.",
      "More granular policies are safer and harder to reason about.",
    ],
    technologies: ["OAuth 2.0", "SSO", "MFA", "RBAC", "Rate limiting", "ASP.NET Core", "Kiuwan"],
    examples: [
      {
        name: "RBAC, MFA and SSO (SpecLink Cloud)",
        kind: "Company project",
        text: [
          "I implemented role-based access control, MFA and SSO on an enterprise SaaS platform.",
          "Static code quality analysis with Kiuwan is part of the toolchain on another platform I work on.",
        ],
        href: "/case-studies/speclink-cloud",
        hrefLabel: "SpecLink Cloud case study",
      },
    ],
  },
  {
    id: "cloud-native",
    title: "Cloud-Native Engineering",
    basis: "Drawn from experience",
    problem:
      "A system is not finished when the code works. It has to be built, released, observed and changed repeatedly without heroics.",
    stages: [
      { title: "Source", nodes: [{ label: "Repository", note: "Code review" }] },
      { title: "Build", nodes: [{ label: "CI pipeline", note: "Build, test, quality analysis" }] },
      { title: "Release", nodes: [{ label: "CD pipeline", note: "Azure DevOps" }] },
      { title: "Run", nodes: [{ label: "Azure services" }] },
      { title: "Observe", nodes: [{ label: "Structured logs", note: "Serilog" }] },
    ],
    caption: "Generalised delivery path. Not a specific environment.",
    components: [
      { name: "Pipelines", responsibility: "Build, check and release the same way every time." },
      { name: "Quality gates", responsibility: "Static analysis and tests before a release goes out." },
      { name: "Cloud services", responsibility: "Managed Azure services in place of self-run infrastructure where it makes sense." },
      { name: "Observability", responsibility: "Structured logging so behaviour in production can be explained." },
    ],
    dataFlow: [
      "A change is reviewed and merged.",
      "The pipeline builds, tests and analyses it.",
      "The release pipeline deploys it on the release schedule.",
      "Logs and telemetry show how it behaves, and feed the next change.",
    ],
    failure: [
      "Releases are repeatable, so a bad one can be understood and reverted.",
      "Structured logs make failures traceable instead of anecdotal.",
    ],
    scalability: [
      "Managed services scale without a bespoke platform to run.",
      "Isolated services can be scaled on their own profile.",
    ],
    security: [
      "Secrets are kept out of source control and managed in the pipeline.",
      "Static analysis runs as part of delivery.",
    ],
    tradeoffs: [
      "Managed services reduce operations work and add platform lock-in.",
      "More automation costs upfront and pays back in every later release.",
      "Docker, Kubernetes and GitHub Actions are things I have applied in projects, not what I would present as deep production operations experience.",
    ],
    technologies: ["Microsoft Azure", "Azure DevOps", "Azure Functions", "CI/CD", "Serilog", "Kiuwan", "Docker", "GitHub Actions"],
    examples: [
      {
        name: "Delivery practice across platforms",
        kind: "Company project",
        text: [
          "I take part in sprint planning, code reviews and CI/CD releases, and lead release scheduling on one platform.",
          "This portfolio itself builds with GitHub Actions and deploys to Cloudflare Pages.",
        ],
      },
    ],
  },
  {
    id: "ai-orchestration",
    title: "AI and LLM Orchestration",
    basis: "Architecture proposal",
    problem:
      "Users should be able to ask a question in plain language and get an answer built from the right API calls, without knowing which APIs exist, without widening their access and without exposing sensitive data to a model.",
    stages: diagram("sims-compass"),
    caption: "Target architecture, generalised. Presented as a proposal, not a production system.",
    components: [
      { name: "Intent analysis", responsibility: "First LLM call: classify relevance and produce API-related tags." },
      { name: "API catalogue", responsibility: "MCP-based API metadata used to shortlist candidate APIs." },
      { name: "Operation selection", responsibility: "Second LLM call: choose the exact operations required." },
      { name: "Orchestrator", responsibility: "Executes calls, resolves dependencies between them and runs independent calls in parallel." },
      { name: "Masking layer", responsibility: "Masks sensitive values before answer generation and restores them afterwards." },
    ],
    dataFlow: [
      "A natural-language question is classified and tagged.",
      "API metadata shortlists candidates and a second model selects operations.",
      "The orchestrator executes them with the user's bearer token. Dependent calls wait for their inputs. Independent calls run in parallel.",
      "Sensitive values are masked, the answer model writes the response, and values are restored in the final answer.",
    ],
    failure: [
      "Validate structured API responses before using them.",
      "Fall back to a clarification question when intent is ambiguous.",
      "Handle partial failure explicitly instead of letting the model fill the gap.",
    ],
    scalability: [
      "Independent API calls run in parallel.",
      "Narrow prompts per stage keep each model call small and testable.",
      "Three model calls add latency and cost, which is the main scaling pressure.",
    ],
    security: [
      "Propagate the user's bearer token so calls run with the user's own permissions.",
      "Mask sensitive values before the answer model sees them.",
      "Authorization lives in the API layer, never in the model.",
    ],
    tradeoffs: [
      "Separate calls add latency and cost in exchange for control and auditability.",
      "Masking limits what the answer model can reason about.",
      "No latency or accuracy figures exist, because this is a proposal.",
    ],
    technologies: ["LLM orchestration", "MCP", "RAG", "LangChain", "LangGraph", "Bearer token propagation"],
    examples: [
      {
        name: "SIMS Compass",
        kind: "Architecture proposal",
        text: [
          "A multi-stage orchestration design: intent, discovery, selection, dependent API execution, masking, answer and restore.",
          "It is a technical vision. Production use is not claimed.",
        ],
        href: "/case-studies/sims-compass",
        hrefLabel: "SIMS Compass case study",
      },
      {
        name: "FINO (Numerinus)",
        kind: "Personal project",
        text: [
          "A RAG-powered agent that answers documentation and account questions for Numerinus users. Answer quality depends on retrieval quality and documentation, which is the trade-off I accepted to scale support for a one-person product.",
        ],
        href: "/case-studies/numerinus",
        hrefLabel: "Numerinus case study",
      },
    ],
  },
];
