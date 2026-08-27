export interface StackGroup {
  label: string;
  items: string[];
}

export const stackGroups: StackGroup[] = [
  {
    label: "Languages",
    items: ["Go", "TypeScript", "JavaScript", "Python"],
  },
  {
    label: "Runtimes / Frameworks",
    items: ["Node.js", "Express", "Next.js", "LangGraph"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "Redis", "Qdrant", "Neo4j", "Supabase", "BadgerDB"],
  },
  {
    label: "Infrastructure",
    items: ["Docker", "Linux", "Nginx", "Trigger.dev", "GitHub Actions"],
  },
  {
    label: "Concepts",
    items: [
      "Distributed systems",
      "Consistent hashing",
      "AI agents",
      "REST API design",
      "Vector search",
      "Graph databases",
    ],
  },
];
