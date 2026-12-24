export interface Role {
  company: string;
  title: string;
  period: string;
  context: string;
  stack: string[];
  responsibilities: string[];
  contributions: string[];
  achievements?: string[];
  current?: boolean;
}

export const roles: Role[] = [
  {
    company: "ParentPay India Ltd.",
    title: "Senior Software Consultant, Full Stack",
    period: "Jul 2025 - Present",
    context: "SIMS Nextgen, an enterprise SaaS platform for schools.",
    stack: ["C# / .NET", "React", "SQL Server", "Azure", "Kiuwan", "Evolve DB"],
    current: true,
    responsibilities: [
      "Lead sprint planning, sprint goals, retrospectives and release scheduling.",
      "Own database schema design and API structure for assigned modules.",
    ],
    contributions: [
      "Contributed to system architecture and repository setup for the exams module of the NextGen platform.",
      "Led development and architecture of the Data Extraction (DEX) pipeline that migrates legacy product data.",
      "Set up the path for data sync writeback from the new product back to the legacy product.",
      "Designed key-feature scenarios with constraints to incorporate end-user feedback.",
      "Planned the architecture and testing plan for an internal EDI read/write NuGet library.",
    ],
    achievements: ["About 20% performance improvement on critical features through query optimization."],
  },
  {
    company: "Numerinus (own platform)",
    title: "Architect, Developer and Product Owner",
    period: "Mar 2026 - Present",
    context: "Independent product: a .NET finance library with NuGet distribution and SaaS licensing.",
    stack: ["React", "TanStack", ".NET minimal APIs", "PostgreSQL", "Entity Framework"],
    current: true,
    responsibilities: ["Product ownership, architecture and implementation, end to end."],
    contributions: [
      "Designed and built a high-performance financial computation library for .NET.",
      "Built the licensing, validation and telemetry platform (API and SDK).",
      "Integrated a third-party payment gateway with checkout sessions and webhooks.",
      "Built an admin dashboard for analytics, user and license management, and transaction monitoring.",
      "Implemented FINO, a RAG-powered AI agent that answers documentation and account questions.",
    ],
  },
  {
    company: "Winjit Technologies (RIB Software)",
    title: "Senior Software Developer",
    period: "Apr 2022 - Jul 2025",
    context: "SpecLink Cloud, an enterprise SaaS platform.",
    stack: ["Angular", ".NET Core", "SQL Server", "Azure DevOps", "Serilog", "SignalR"],
    responsibilities: [
      "Led SDLC activities for SpecLink Cloud using Agile methodology.",
      "Took part in architecture discussions, code reviews, sprint planning and CI/CD releases.",
    ],
    contributions: ["Implemented role-based access control, MFA and SSO."],
    achievements: [
      "Improved Link Engine performance by 30% by introducing a dedicated microservice and multithreading.",
    ],
  },
  {
    company: "MASDAG Technologies",
    title: "Full Stack Developer",
    period: "May 2021 - Apr 2022",
    context: "Terrace Finance Corporation, an enterprise multi-lender SaaS platform.",
    stack: ["Angular", ".NET Core", "Microservices"],
    responsibilities: ["QA/UAT deployments, user story grooming and SCRUM participation."],
    contributions: [
      "Developed web applications for Terrace Finance 1.0 and 2.0 with Angular and .NET Core.",
      "Worked across a microservice-based architecture, front end to back end.",
    ],
  },
  {
    company: "GCDIS",
    title: "Full Stack Developer",
    period: "Mar 2018 - Apr 2021",
    context: "Internal media platform and startup incubation work.",
    stack: ["Angular", ".NET Core"],
    responsibilities: [],
    contributions: [
      "Built an internal media platform from scratch using Angular and .NET Core.",
      "Worked on the side project Sattvannam for startup incubation.",
    ],
  },
];

export const earlierCareer = [
  { title: "Founder / Entrepreneur", company: "Creativo Interiors & Shriman Foods", period: "Feb 2016 - Mar 2018" },
  { title: "Assistant Manager, Marketing", company: "Sahara India", period: "May 2013 - Feb 2016" },
  { title: "Executive, Business Development (Electrical Engineer)", company: "Siemens Ltd", period: "Jul 2008 - Jul 2010" },
];
