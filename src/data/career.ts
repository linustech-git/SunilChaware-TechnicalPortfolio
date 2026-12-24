import { earlierCareer } from "./experience";

export interface CareerRole {
  id: string;
  organization: string;
  designation: string;
  period: string;
  current?: boolean;
  kind: "Employment" | "Personal project";
  domain: string;
  summary: string;
  responsibilities: string[];
  contributions: string[];
  architecture: string[];
  leadership: string[];
  outcomes: string[];
  stack: string[];
  /** Facts still needed. Shown only in dev builds, never on the live site. */
  placeholders: string[];
}

export interface Competency {
  title: string;
  evidence: string;
  placeholder?: boolean;
}

export const careerIntro =
  "Software engineering since 2018: enterprise SaaS, full-stack .NET, Angular and React, SQL Server and PostgreSQL, Azure and CI/CD. The path below runs from building features to owning architecture, delivery and technical direction.";

export const competencies: Competency[] = [
  {
    title: "Technical decision-making",
    evidence:
      "Extracted a compute-heavy engine into a dedicated microservice. Modelled dependencies explicitly for a legacy data migration where the database could not describe them.",
  },
  {
    title: "Production delivery",
    evidence: "End-to-end SDLC ownership, release scheduling, QA/UAT deployments and CI/CD releases across enterprise SaaS platforms.",
  },
  {
    title: "Performance optimization",
    evidence: "About 20% improvement on critical features through query optimization, and 30% on the Link Engine (both from my CV).",
  },
  {
    title: "System modernization",
    evidence: "Led architecture and development of a pipeline that migrates legacy product data to a next-generation platform.",
  },
  {
    title: "Stakeholder collaboration",
    evidence: "User story grooming, key-feature scenarios designed with constraints to incorporate end-user feedback, and QA/UAT coordination.",
  },
  {
    title: "Mentoring and team development",
    evidence: "Code reviews and architecture discussions. Specific mentoring examples are still to be added.",
    placeholder: true,
  },
];

export const careerRoles: CareerRole[] = [
  {
    id: "parentpay",
    organization: "ParentPay India Ltd.",
    designation: "Senior Software Consultant, Full Stack",
    period: "Jul 2025 - Present",
    current: true,
    kind: "Employment",
    domain: "Education technology: SIMS Nextgen, an enterprise SaaS platform for schools",
    summary: "Architecture and delivery work on a next-generation platform that succeeds a long-lived legacy product.",
    responsibilities: [
      "Lead sprint planning, sprint goals, retrospectives and release scheduling.",
      "Own database schema design and API structure for assigned modules.",
    ],
    contributions: [
      "Designed key-feature scenarios with constraints to incorporate end-user feedback.",
      "Planned the architecture and testing plan for an internal EDI read/write NuGet library.",
      "Set up the path for data sync writeback from the new product to the legacy product.",
    ],
    architecture: [
      "Led development and architecture of the Data Extraction (DEX) pipeline that migrates legacy product data.",
      "Contributed to system architecture and repository setup for the exams module of the NextGen platform.",
    ],
    leadership: [
      "Run the sprint cadence: planning, goals, retrospectives and release scheduling.",
    ],
    outcomes: [
      "About 20% performance improvement on critical features through query optimization.",
      "DEX pipeline delivered for legacy-to-new data migration.",
    ],
    stack: ["C# / .NET", "React", "SQL Server", "Azure", "Kiuwan", "Evolve DB"],
    placeholders: [
      "Team size and reporting line.",
      "Mentoring or onboarding examples.",
      "Stakeholder groups worked with (product, QA, support).",
    ],
  },
  {
    id: "numerinus",
    organization: "Numerinus",
    designation: "Architect, Developer and Product Owner",
    period: "Mar 2026 - Present",
    current: true,
    kind: "Personal project",
    domain: "Independent product: a .NET financial computation library with NuGet distribution and SaaS licensing",
    summary: "A personal product owned end to end, separate from any employer.",
    responsibilities: ["Product ownership, architecture and implementation, end to end."],
    contributions: [
      "Built a high-performance financial computation library for .NET.",
      "Built the licensing, validation and telemetry platform (API and SDK).",
      "Integrated a third-party payment gateway with checkout sessions and webhooks.",
      "Built an admin dashboard for analytics, user and license management, and transaction monitoring.",
      "Implemented FINO, a RAG-powered AI agent for documentation and account questions.",
    ],
    architecture: ["Sole architect: library, platform API, front end, payments and support agent."],
    leadership: ["Product owner: scope, priorities and delivery decisions."],
    outcomes: ["Library, licensing platform, payments, admin dashboard and AI assistant delivered."],
    stack: ["React", "TanStack", ".NET minimal APIs", "PostgreSQL", "Entity Framework"],
    placeholders: [],
  },
  {
    id: "winjit",
    organization: "Winjit Technologies (RIB Software)",
    designation: "Senior Software Developer",
    period: "Apr 2022 - Jul 2025",
    kind: "Employment",
    domain: "Construction technology: SpecLink Cloud, an enterprise SaaS platform",
    summary: "Led SDLC activities for an enterprise SaaS platform and delivered a performance-driven service extraction plus enterprise access control.",
    responsibilities: [
      "Led SDLC activities for SpecLink Cloud using Agile methodology.",
      "Took part in architecture discussions, code reviews, sprint planning and CI/CD releases.",
    ],
    contributions: ["Implemented role-based access control, MFA and SSO."],
    architecture: ["Introduced a dedicated microservice and multithreading for the Link Engine."],
    leadership: ["Led SDLC activities across planning, delivery and release for the platform."],
    outcomes: ["Improved Link Engine performance by 30% with a dedicated microservice and multithreading.", "RBAC, MFA and SSO shipped."],
    stack: ["Angular", ".NET Core", "SQL Server", "Azure DevOps", "Serilog", "SignalR"],
    placeholders: [
      "Team size led, and which parts of SDLC were led.",
      "Mentoring or code-review coaching examples.",
      "Release cadence and stakeholder groups.",
    ],
  },
  {
    id: "masdag",
    organization: "MASDAG Technologies",
    designation: "Full Stack Developer",
    period: "May 2021 - Apr 2022",
    kind: "Employment",
    domain: "Financial technology: Terrace Finance, an enterprise multi-lender SaaS platform",
    summary: "Full-stack delivery on a microservice-based lending platform.",
    responsibilities: ["QA/UAT deployments, user story grooming and SCRUM participation."],
    contributions: [
      "Developed web applications for Terrace Finance 1.0 and 2.0 with Angular and .NET Core.",
      "Worked across a microservice-based architecture, front end to back end.",
    ],
    architecture: ["Contributor within an existing microservice architecture. Architecture ownership is not claimed."],
    leadership: [],
    outcomes: [],
    stack: ["Angular", ".NET Core", "Microservices"],
    placeholders: ["Verified outcome for this role, if any."],
  },
  {
    id: "gcdis",
    organization: "GCDIS",
    designation: "Full Stack Developer",
    period: "Mar 2018 - Apr 2021",
    kind: "Employment",
    domain: "Media platform and startup incubation",
    summary: "Where my software engineering career started, building a platform from scratch.",
    responsibilities: [],
    contributions: [
      "Built an internal media platform from scratch using Angular and .NET Core.",
      "Worked on the side project Sattvannam for startup incubation.",
    ],
    architecture: [],
    leadership: [],
    outcomes: [],
    stack: ["Angular", ".NET Core"],
    placeholders: ["Scope of the platform and the outcome, if publishable."],
  },
];

export const beforeEngineering = earlierCareer;
