export interface ArchNode {
  label: string;
  type?: "default" | "accent" | "db" | "queue" | "worker";
  annotation?: string;
}

export interface Project {
  number: string;
  category: string;
  title: string;
  description: string;
  githubUrl: string;
  arch: {
    nodes: ArchNode[];
    branches?: ArchNode[][];
    branchAfter?: number;
  };
  meta: { key: string; val: string }[];
  note: {
    type: "ENGINEERING NOTE" | "DESIGN DECISION" | "TRADEOFF";
    text: string;
  };
  topics: string[];
}

export const projects: Project[] = [
  {
    number: "01",
    category: "DISTRIBUTED SYSTEM",
    title: "QuorumDB",
    description:
      "A distributed key-value store built to understand data placement, replication, and quorum-based consistency. Nodes form a ring; the router maps keys to owners using consistent hashing.",
    githubUrl: "https://github.com/yenugantirahul/quorumdb",
    arch: {
      nodes: [
        { label: "Client", type: "accent" },
        { label: "Router", annotation: "consistent hash ring" },
        { label: "Primary", annotation: "RF = 3" },
      ],
      branches: [
        [{ label: "Replica A", type: "db" }],
        [{ label: "Replica B", type: "db" }],
      ],
      branchAfter: 2,
    },
    meta: [
      { key: "Language", val: "Go" },
      { key: "Storage", val: "BadgerDB" },
      { key: "Nodes", val: "5" },
      { key: "Replication", val: "RF = 3" },
      { key: "VNodes", val: "64 / node" },
      { key: "Read quorum", val: "R = 2" },
      { key: "Write quorum", val: "W = 2" },
      { key: "Routing", val: "Consistent Hashing" },
    ],
    note: {
      type: "ENGINEERING NOTE",
      text: "R + W > N ensures that at least one node in every read quorum was part of the last successful write quorum, so reads never miss a committed value.",
    },
    topics: ["Consistent Hashing", "Replication", "Quorums", "Failure Handling"],
  },
  {
    number: "02",
    category: "MEMORY SYSTEM",
    title: "AI Memory",
    description:
      "A persistent memory layer for AI applications that combines semantic vector search with graph-based relationship tracking. Retrieval uses both embedding similarity and graph traversal so the system surfaces contextually linked memories, not just text matches.",
    githubUrl: "https://github.com/yenugantirahul/aimemory",
    arch: {
      nodes: [
        { label: "API", type: "accent" },
        { label: "PostgreSQL", type: "db", annotation: "structured memory" },
        { label: "Background Worker", type: "worker", annotation: "embedding generation" },
      ],
      branches: [
        [{ label: "Qdrant", type: "db", annotation: "vector store" }],
        [{ label: "Neo4j", type: "db", annotation: "graph store" }],
      ],
      branchAfter: 1,
    },
    meta: [
      { key: "API", val: "Node.js / TypeScript" },
      { key: "Database", val: "PostgreSQL" },
      { key: "Vector store", val: "Qdrant" },
      { key: "Graph store", val: "Neo4j" },
      { key: "Embedding", val: "Gemini" },
      { key: "Processing", val: "Background workers" },
      { key: "Retrieval", val: "Hybrid — semantic + graph" },
    ],
    note: {
      type: "DESIGN DECISION",
      text: "Embedding generation runs in background workers rather than in the request path. This keeps API response times fast and lets embedding failures be retried independently without affecting the write that triggered them.",
    },
    topics: [
      "Retrieval-Augmented Generation",
      "Vector Search",
      "Graph Traversal",
      "Background Processing",
    ],
  },
  {
    number: "03",
    category: "AI AGENT SYSTEM",
    title: "ResumeAgent",
    description:
      "Upload your resume and paste a job description — get a match score, skill gaps, and improvement suggestions. AI agents parse both documents in parallel, then a dedicated analysis agent scores the match and generates actionable feedback.",
    githubUrl: "https://github.com/yenugantirahul/ResumeAgent",
    arch: {
      nodes: [
        { label: "Upload", type: "accent", annotation: "resume + JD" },
        { label: "Analysis Agent", type: "worker", annotation: "matching + improvement" },
        { label: "Results", annotation: "score + gaps + suggestions" },
      ],
      branches: [
        [{ label: "Resume Agent", type: "worker", annotation: "parse resume" }],
        [{ label: "JD Agent", type: "worker", annotation: "parse job description" }],
      ],
      branchAfter: 0,
    },
    meta: [
      { key: "Frontend", val: "Next.js" },
      { key: "Auth", val: "Clerk" },
      { key: "Backend", val: "Express" },
      { key: "Orchestration", val: "LangGraph" },
      { key: "LLM", val: "Gemini" },
      { key: "Storage", val: "Supabase (files + DB)" },
      { key: "Background", val: "Trigger.dev" },
    ],
    note: {
      type: "DESIGN DECISION",
      text: "The resume agent and JD agent run in parallel rather than sequentially. Each produces a structured extraction independently, so neither blocks the other. The analysis agent then receives both outputs and performs matching and improvement generation in a single call.",
    },
    topics: ["AI Agents", "LangGraph", "Resume Parsing", "Parallel Execution"],
  },
  {
    number: "04",
    category: "FILE INGESTION PLATFORM",
    title: "InstantDrop",
    description:
      "A production-grade file sharing and real-time ingestion engine. Files are uploaded directly to Supabase Storage (S3-compatible) and processed asynchronously via BullMQ + Redis, broadcasting new file events to all connected clients over Socket.IO in under 20 ms.",
    githubUrl: "https://github.com/yenugantirahul/instantdrop",
    arch: {
      nodes: [
        { label: "Browser Upload", type: "accent", annotation: "multipart/form-data" },
        { label: "Express API", annotation: "Multer streaming parser" },
        { label: "BullMQ Worker", type: "worker", annotation: "retry + backoff" },
      ],
      branches: [
        [{ label: "Supabase Storage", type: "db", annotation: "S3-compatible bucket" }],
        [{ label: "Supabase DB", type: "db", annotation: "files table" }, { label: "Redis Pub/Sub", type: "queue", annotation: "file:new channel" }],
      ],
      branchAfter: 1,
    },
    meta: [
      { key: "Frontend", val: "Next.js + React 19" },
      { key: "Auth", val: "Clerk" },
      { key: "Backend", val: "Express / TypeScript" },
      { key: "Queue", val: "BullMQ" },
      { key: "Storage", val: "Supabase Storage" },
      { key: "Database", val: "Supabase (PostgreSQL)" },
      { key: "Broker", val: "Redis Pub/Sub" },
      { key: "Real-time", val: "Socket.IO (<20 ms)" },
    ],
    note: {
      type: "ENGINEERING NOTE",
      text: "Ingestion is fully decoupled: the upload endpoint enqueues a BullMQ job and returns immediately. The worker persists metadata to Supabase DB and publishes to Redis. A Socket.IO server subscribes to Redis and fans out the event to all connected clients — keeping latency under 20 ms without polling.",
    },
    topics: ["BullMQ", "Redis Pub/Sub", "Socket.IO", "Supabase Storage", "Async Processing"],
  },
];
