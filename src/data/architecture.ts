export interface Node {
  label: string;
  note?: string;
}

export interface Stage {
  title: string;
  nodes: Node[];
}

export interface Architecture {
  id: string;
  title: string;
  basis: string;
  stages: Stage[];
  context: string;
  components: string[];
  dataFlow: string;
  decisions: string[];
  tradeoffs: string[];
  reliability: string[];
}

export const architectures: Architecture[] = [
  {
    id: "microservices",
    title: "Microservices architecture",
    basis: "Reference pattern drawn from extracting a dedicated engine service from a SaaS platform.",
    stages: [
      { title: "Clients", nodes: [{ label: "Angular / React SPA" }] },
      { title: "Edge", nodes: [{ label: "API entry point", note: "Authentication, rate limiting" }] },
      {
        title: "Services",
        nodes: [
          { label: "Core API", note: "ASP.NET Core" },
          { label: "Dedicated engine service", note: "CPU-bound, multithreaded" },
        ],
      },
      { title: "Data", nodes: [{ label: "SQL Server / PostgreSQL" }] },
    ],
    context:
      "A SaaS platform where one workload has very different resource and scaling needs from the rest of the application.",
    components: [
      "Front-end SPA for the user interface.",
      "A single API entry point responsible for authentication and rate limiting.",
      "A core API for general business logic.",
      "A separate service for the heavy workload.",
      "Relational stores owned by the services that use them.",
    ],
    dataFlow:
      "The SPA calls the entry point. Authenticated requests are routed to the core API, which delegates the heavy workload to the dedicated service and returns the combined result.",
    decisions: [
      "Extract a service only when a workload has a distinct performance or scaling profile.",
      "Keep data ownership per service to avoid shared-schema coupling.",
      "Put cross-cutting concerns (auth, throttling) at the edge instead of in every service.",
    ],
    tradeoffs: [
      "Independent scaling and isolation in exchange for network calls, deployment complexity and distributed debugging.",
      "Eventual consistency between services in exchange for decoupling.",
    ],
    reliability: [
      "Timeouts and retries on inter-service calls.",
      "Structured logging with correlation across services.",
      "Scale the engine service independently of the core API.",
    ],
  },
  {
    id: "event-driven",
    title: "Event-driven architecture",
    basis: "Reference pattern using Azure Service Bus, Event Hubs and Azure Functions.",
    stages: [
      { title: "Producers", nodes: [{ label: "API / domain service" }] },
      {
        title: "Messaging",
        nodes: [
          { label: "Azure Service Bus", note: "Commands, reliable delivery" },
          { label: "Azure Event Hubs", note: "High-volume event streams" },
        ],
      },
      { title: "Consumers", nodes: [{ label: "Azure Functions" }, { label: "Background workers" }] },
      { title: "Outputs", nodes: [{ label: "Data stores" }, { label: "Downstream services" }] },
    ],
    context: "Work that should not block a user request, or that must fan out to several independent consumers.",
    components: [
      "Producers that publish messages and events after a state change.",
      "Service Bus for work that needs reliable, ordered or transactional handling.",
      "Event Hubs for high-throughput streams.",
      "Azure Functions and workers as consumers.",
    ],
    dataFlow:
      "A producer publishes a message. The broker holds it durably. Consumers process it independently and write results to stores or call downstream services.",
    decisions: [
      "Use queues or topics for commands and streams for high-volume telemetry-style events.",
      "Make consumers idempotent, because delivery is at-least-once.",
      "Route failed messages to a dead-letter queue instead of blocking the pipeline.",
    ],
    tradeoffs: [
      "Loose coupling and burst absorption in exchange for eventual consistency and harder end-to-end tracing.",
    ],
    reliability: [
      "Idempotent handlers and dead-letter queues.",
      "Scale consumers on queue depth.",
      "Back-pressure absorbed by the broker.",
    ],
  },
  {
    id: "data-migration",
    title: "Enterprise data migration",
    basis: "Based on the DEX pipeline design. Generalised; no source or target internals are shown.",
    stages: [
      { title: "Source", nodes: [{ label: "Legacy product database" }] },
      {
        title: "Extraction",
        nodes: [
          { label: "Dependency graph", note: "Declared relationships" },
          { label: "Sequencer + interlocks", note: "Parents before children" },
        ],
      },
      { title: "Transform", nodes: [{ label: "Schema mapping" }, { label: "Lookup-based deletion handling" }] },
      { title: "Target", nodes: [{ label: "Next-generation platform" }] },
    ],
    context: "Moving data between systems whose schemas differ and whose source database lacks complete foreign keys.",
    components: [
      "A declared dependency graph that replaces missing database constraints.",
      "A sequencer that orders extraction from the graph.",
      "Interlocks that hold dependent steps until their prerequisites succeed.",
      "Mapping and deletion handling between the two schemas.",
    ],
    dataFlow:
      "Extraction steps run in dependency order. Each step's output is mapped to the target schema. Lookups detect records that disappeared from the source so they can be handled in the target.",
    decisions: [
      "Model dependencies explicitly because the database cannot be relied on to describe them.",
      "Prefer re-runnable steps so a failure resumes instead of restarting.",
    ],
    tradeoffs: [
      "The dependency model must be maintained alongside the schema, in exchange for correct ordering and consistency.",
      "Strict sequencing reduces parallelism, so independent branches should be processed in parallel.",
    ],
    reliability: [
      "Isolate failed steps and allow resume.",
      "Verify consistency between source and target after each run.",
    ],
  },
  {
    id: "auth",
    title: "Authentication and authorization",
    basis: "Reference pattern combining SSO, MFA, OAuth 2.0 and RBAC.",
    stages: [
      { title: "User", nodes: [{ label: "Browser / client" }] },
      {
        title: "Identity",
        nodes: [
          { label: "SSO provider", note: "OAuth 2.0 flow" },
          { label: "MFA challenge" },
        ],
      },
      { title: "Token", nodes: [{ label: "Access token", note: "Bearer, short-lived" }] },
      { title: "API", nodes: [{ label: "Token validation" }, { label: "RBAC policy check" }, { label: "Rate limiting" }] },
    ],
    context: "A multi-tenant product where identity is shared and permissions differ per role.",
    components: [
      "An identity provider for SSO.",
      "A second factor for sensitive accounts.",
      "Bearer access tokens.",
      "Role-based policies enforced at the API.",
      "Rate limiting to protect the API from abuse.",
    ],
    dataFlow:
      "The user signs in through the identity provider and completes MFA. The client receives a token and sends it as a bearer token. The API validates it, checks the caller's role against the requested operation, and applies rate limits.",
    decisions: [
      "Authenticate once at the identity provider, authorize at every API.",
      "Use roles for coarse access and policies for finer rules.",
      "Keep tokens short-lived.",
    ],
    tradeoffs: [
      "Central identity simplifies access control but becomes a critical dependency.",
      "Short-lived tokens reduce exposure but need a refresh mechanism.",
    ],
    reliability: [
      "Never trust the client for authorization decisions.",
      "Throttle login and token endpoints.",
    ],
  },
  {
    id: "sims-compass",
    title: "AI-powered API orchestration",
    basis: "SIMS Compass, presented as an architecture proposal.",
    stages: [
      { title: "1. Question", nodes: [{ label: "Natural-language question" }] },
      { title: "2. Intent", nodes: [{ label: "LLM call 1", note: "Relevance + API tags" }] },
      { title: "3. Discovery", nodes: [{ label: "API metadata shortlist", note: "MCP-based metadata" }] },
      { title: "4. Selection", nodes: [{ label: "LLM call 2", note: "Choose operations" }] },
      {
        title: "5. Execution",
        nodes: [{ label: "Orchestration layer", note: "Dependencies, parallel calls, bearer token" }],
      },
      { title: "6. Masking", nodes: [{ label: "Mask sensitive values" }] },
      { title: "7. Answer", nodes: [{ label: "LLM call 3", note: "Generate response" }] },
      { title: "8. Restore", nodes: [{ label: "Unmask values" }] },
    ],
    context:
      "Letting users query a product with natural language while keeping API access permission-correct and sensitive data away from the model.",
    components: [
      "Intent analysis and tag generation.",
      "API metadata catalogue exposed through MCP.",
      "An operation-selection LLM.",
      "An orchestration layer that runs API calls and resolves dependencies.",
      "Masking and unmasking around answer generation.",
    ],
    dataFlow:
      "The question is classified and tagged, then matched against API metadata. A second model picks operations, the orchestrator calls them with the user's token, sensitive values are masked, the answer model writes the response, and masked values are restored.",
    decisions: [
      "Split intent, selection and answering into separate LLM calls with narrow prompts.",
      "Propagate the user's bearer token so the model never widens access.",
      "Mask before the answer model sees data, restore only in the final response.",
    ],
    tradeoffs: [
      "Three model calls add latency and cost in exchange for better control and auditability.",
      "Masking limits what the answer model can reason about.",
    ],
    reliability: [
      "Run independent API calls in parallel.",
      "Validate structured API responses before use.",
      "Fall back to a clarification question when intent is ambiguous.",
    ],
  },
];
