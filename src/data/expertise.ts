export type Level = "production" | "applied";

export interface Skill {
  name: string;
  level: Level;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

const p = (name: string): Skill => ({ name, level: "production" });
const a = (name: string): Skill => ({ name, level: "applied" });

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend Engineering",
    skills: [p("C#"), p(".NET"), p("ASP.NET Core"), p("Web API"), p("Minimal APIs"), p("LINQ"), p("Dapper"), p("Entity Framework Core")],
  },
  { title: "Frontend Engineering", skills: [p("Angular"), p("React"), p("TypeScript"), p("JavaScript")] },
  {
    title: "Data Engineering",
    skills: [p("SQL Server"), p("PostgreSQL"), p("Database Optimization"), p("Data Migration"), p("Evolve DB")],
  },
  {
    title: "Cloud and DevOps",
    skills: [
      p("Microsoft Azure"),
      p("Azure DevOps"),
      p("Azure Functions"),
      p("Service Bus"),
      p("Event Hubs"),
      p("CI/CD"),
      a("Docker"),
      a("Kubernetes"),
      a("GitHub Actions"),
    ],
  },
  {
    title: "Architecture",
    skills: [p("Microservices"), p("Distributed Systems"), p("REST APIs"), p("Event-Driven Architecture"), p("CQRS"), p("Design Patterns")],
  },
  {
    title: "AI Engineering",
    skills: [a("LLM Integration"), a("RAG"), a("MCP"), a("Agent Orchestration"), a("LangChain"), a("LangGraph"), a("LangSmith")],
  },
  {
    title: "Security",
    skills: [p("OAuth 2.0"), p("SSO"), p("MFA"), p("RBAC"), p("Rate Limiting"), p("Authentication and Authorization")],
  },
  {
    title: "Engineering Practices",
    skills: [
      p("Performance Optimization"),
      p("Concurrency"),
      p("System Design"),
      p("Observability (Serilog)"),
      p("Code Quality (Kiuwan)"),
      p("Testing"),
      p("Maintainability"),
    ],
  },
];
