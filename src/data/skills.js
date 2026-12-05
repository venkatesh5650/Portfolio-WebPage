export const skillCategories = [
  {
    id: "languages",
    name: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    id: "backend",
    name: "Backend",
    skills: ["FastAPI", "Node.js", "REST APIs", "Asynchronous Processing"],
  },
  {
    id: "ai",
    name: "AI",
    skills: [
      "LangGraph",
      "LLM Integration (Groq)",
      "RAG",
      "Embeddings",
      "pgvector",
      "Document Ingestion",
    ],
  },
  {
    id: "data-infra",
    name: "Data & Infra",
    skills: [
      "PostgreSQL",
      "Redis Streams",
      "Prisma",
      "Docker",
      "Git",
      "GitHub",
      "WebSockets",
    ],
  },
  {
    id: "frontend",
    name: "Frontend",
    skills: ["Next.js", "React", "HTML", "CSS"],
  },
];

/** Flat list kept for any legacy consumers */
export const skills = skillCategories.flatMap((category) => category.skills);

export const projectAlsoUsed = [
  "Express.js",
  "MySQL",
  "SQLite",
  "JWT Authentication",
  "Bootstrap",
  "Styled-Components",
];
