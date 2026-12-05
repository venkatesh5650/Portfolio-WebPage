export const skillCategories = [
  {
    id: "ai",
    name: "AI",
    skills: [
      { name: "LangGraph", level: 88 },
      { name: "LLM Integration (Groq)", level: 86 },
      { name: "RAG / Hybrid Retrieval", level: 85 },
      { name: "Embeddings / pgvector", level: 84 },
      { name: "Document Ingestion", level: 82 },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    skills: [
      { name: "Python", level: 90 },
      { name: "FastAPI", level: 88 },
      { name: "REST APIs", level: 87 },
      { name: "Asynchronous Processing", level: 85 },
      { name: "Node.js", level: 78 },
      { name: "SQL", level: 84 },
    ],
  },
  {
    id: "data-infra",
    name: "Data & Infra",
    skills: [
      { name: "PostgreSQL", level: 86 },
      { name: "Redis Streams", level: 84 },
      { name: "Prisma", level: 80 },
      { name: "Docker", level: 76 },
      { name: "WebSockets", level: 82 },
      { name: "Git / GitHub", level: 90 },
    ],
  },
  {
    id: "frontend",
    name: "Frontend",
    skills: [
      { name: "Next.js", level: 82 },
      { name: "React", level: 84 },
      { name: "TypeScript", level: 80 },
      { name: "JavaScript", level: 86 },
      { name: "HTML / CSS", level: 88 },
    ],
  },
];

/** Flat list of skill names for marquees / legacy consumers */
export const skills = skillCategories.flatMap((category) =>
  category.skills.map((skill) => skill.name)
);

export const projectAlsoUsed = [
  "Express.js",
  "MySQL",
  "SQLite",
  "JWT Authentication",
  "Bootstrap",
  "Styled-Components",
];
