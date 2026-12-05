export const experiences = [
  {
    id: 1,
    role: "Software Developer",
    company: "ComputerPort IT Solutions",
    location: "Hyderabad, India",
    period: "Apr 2026 – Jun 2026",
    summary:
      "Independently built most of an internal digital business card SaaS demonstration covering authentication, analytics, and payments.",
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
    ],
  },
];
