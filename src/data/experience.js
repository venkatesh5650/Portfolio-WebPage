export const experiences = [
  {
    id: 1,
    role: "Software Developer",
    company: "ComputerPort IT Solutions",
    location: "Hyderabad, India",
    period: "Apr 2026 – Jun 2026",
    summary:
      "Built an internal digital business card SaaS demonstration end-to-end and supported ERPNext business workflow work.",
    projects: [
      {
        name: "Imprint – Digital Business Card SaaS",
        techStack:
          "Next.js 16, TypeScript, Prisma, PostgreSQL, NextAuth v5, Razorpay, Vitest, Vercel",
        bullets: [
          "Independently built most of an internal SaaS demonstration for customizable digital cards, with Google OAuth and credentials login, RBAC, shareable public profiles and an administrative console.",
          "Implemented card editing, QR/VCF/PNG sharing, lead capture and CSV export, plus profile view/click analytics.",
          "Built Razorpay Route payment flows with hosted checkout, HMAC webhook verification, transaction synchronization and linked-account settlement; added Vitest coverage for payment logic.",
        ],
      },
      {
        name: "ERPNext business workflows",
        techStack: "ERPNext",
        bullets: [
          "Worked on Sales Invoice data import, documentation and application testing.",
        ],
      },
    ],
  },
  {
    id: 2,
    role: "Learner & Teaching Assistant – Web Development",
    company: "NxtWave",
    location: "Remote",
    period: "Dec 2024 – Nov 2025",
    summary:
      "Completed an industry-focused intensive full-stack program and supported learners as a Teaching Assistant while building real-world web projects.",
    projects: [],
    bullets: [
      "Built and maintained web applications using React, Node.js, Express, and SQL databases.",
      "Assisted learners with HTML, CSS, JavaScript, and React concepts.",
      "Reviewed code and suggested improvements based on best practices.",
      "Developed strong communication and mentoring skills in a remote setup.",
    ],
  },
];
