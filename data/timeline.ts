export interface TimelineItem {
  year: string;
  title: string;
  sub: string;
  current?: boolean;
}

export const timeline: TimelineItem[] = [
  {
    year: "2025 — Present",
    title: "B.Tech — Final Year",
    sub: "Computer Science Engineering",
    current: true,
  },
  {
    year: "2024",
    title: "Started building distributed systems",
    sub: "Implemented QuorumDB as a ground-up study of replication and quorum consensus",
  },
  {
    year: "2024",
    title: "Explored hybrid retrieval architectures",
    sub: "Built AI Memory, combining Qdrant vector search with Neo4j graph traversal",
  },
  {
    year: "2023",
    title: "First production-grade backend",
    sub: "Built a job queue system with durable persistence and separate worker processes",
  },
  {
    year: "2022",
    title: "Started with full-stack development",
    sub: "Node.js, Express, PostgreSQL — learning by building",
  },
];
