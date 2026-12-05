export const projects = [
  {
    id: 5,
    name: "Automated Equity Research Engine",
    tagline:
      "End-to-end equity research platform with quantitative analytics, SEC evidence, and LangGraph AI workflows",
    techStack:
      "Python, FastAPI, LangGraph, Groq, PostgreSQL, pgvector, Redis Streams, Next.js 15",
    description:
      "Architected an end-to-end equity research platform integrating deterministic quantitative analytics, SEC filing evidence and LangGraph-based AI research workflows. Built an asynchronous research pipeline using FastAPI and Redis Streams with consumer groups, message recovery, retry handling and a Dead Letter Queue; delivered job results through WebSockets with REST polling fallback.",
    highlights: [
      "Architected end-to-end equity research with quantitative analytics, SEC filings, and LangGraph AI workflows",
      "Built async FastAPI + Redis Streams pipeline with consumer groups, retries, DLQ, WebSockets, and REST fallback",
      "Implemented SMA, RSI, VWAP, Bollinger Bands, volatility/Sharpe and cross-asset correlations via PostgreSQL window functions",
      "Developed PDF ingestion, chunking, pgvector embeddings, hybrid retrieval and on-demand SEC EDGAR sync",
      "Added structured logging, request tracing, input validation and circuit-breaker mechanisms",
    ],
    liveLink: "https://async-fintech-gateway.vercel.app/",
    githubLink: "https://github.com/venkatesh5650/async-fintech-gateway",
    type: "AI / Full Stack",
    featured: true,
    order: 1,
  },
  {
    id: 6,
    name: "Imprint – Digital Business Card SaaS",
    tagline:
      "Internal SaaS demo for customizable digital cards with auth, analytics, and payments",
    techStack:
      "Next.js 16, TypeScript, Prisma, PostgreSQL, NextAuth v5, Razorpay, Vitest, Vercel",
    description:
      "Independently built most of an internal SaaS demonstration for customizable digital cards, with Google OAuth and credentials login, RBAC, shareable public profiles and an administrative console. Implemented card editing, QR/VCF/PNG sharing, lead capture and CSV export, plus profile view/click analytics and Razorpay Route payment flows.",
    highlights: [
      "Google OAuth and credentials login, RBAC, shareable public profiles and admin console",
      "Card editing, QR/VCF/PNG sharing, lead capture, CSV export, and profile analytics",
      "Razorpay Route checkout, HMAC webhooks, transaction sync and linked-account settlement",
      "Vitest coverage for payment logic",
    ],
    liveLink: "https://digital-business-card-platform-gdam.vercel.app/",
    githubLink: "https://github.com/venkatesh5650/Digital_BusinessCard_Platform",
    type: "Full Stack / SaaS",
    featured: true,
    order: 2,
  },
  {
    id: 1,
    name: "HRMS – Workforce Management System",
    tagline:
      "Enterprise-style human resource management system with role-based access control",
    techStack:
      "React, Styled-Components, Node.js, Express.js, MySQL, JWT Authentication",
    description:
      "Developed a full-stack HRMS application that manages the complete employee lifecycle, including onboarding, role-based access control, approval workflows, and audit logging. Implemented secure JWT-based authentication and granular permissions for Admin, HR, Manager, and Employee roles. Built RESTful APIs to handle employee data, approvals, and organizational hierarchy with optimized database queries for performance. Designed a responsive, component-driven React frontend and a scalable Node.js backend, closely simulating real-world enterprise HR systems used in modern organizations.",
    highlights: [],
    liveLink: "https://hrms-app-five.vercel.app/",
    githubLink: "https://github.com/venkatesh5650/hrms-app",
    type: "Full Stack",
    featured: false,
    order: 3,
  },
  {
    id: 2,
    name: "NxtMart – E-commerce Order Management System",
    tagline:
      "Full-stack e-commerce platform with authentication, cart, and order workflows",
    techStack:
      "React, Styled-Components, Node.js, Express.js, SQLite, JWT Authentication",
    description:
      "Developed a full-stack e-commerce application that enables users to browse products, manage carts, and place orders through secure authentication. Implemented JWT-based user authentication and RESTful APIs for product listing, cart operations, and order processing. Built a responsive, component-driven React frontend integrated with a Node.js and Express backend using SQLite for persistent data storage. Focused on clean API design, efficient state management, and performance optimization to simulate a production-ready online retail system.",
    highlights: [],
    liveLink: "https://frontend-nxt-mart-ctio.vercel.app/",
    githubLink: "https://github.com/venkatesh5650/NxtMartFB",
    type: "Full Stack",
    featured: false,
    order: 4,
  },
  {
    id: 3,
    name: "Social Dashboard – Analytics & Insights Panel",
    tagline:
      "Responsive dashboard for visualizing user activity and social data",
    techStack: "React.js, Context API, Styled Components, JavaScript",
    description:
      "Built a responsive social analytics dashboard that displays user-centric data through a clean and intuitive interface. Implemented reusable React components and used Context API for centralized state management across dashboard views. Designed modular and maintainable UI using Styled Components, focusing on layout consistency, responsiveness, and usability. This project demonstrates practical experience in building real-world dashboard interfaces commonly used in admin panels, analytics tools, and internal company applications.",
    highlights: [],
    liveLink: "https://social-proof-dashboard.vercel.app/",
    githubLink: "https://github.com/venkatesh5650/social-proof-dashboard",
    type: "Frontend",
    featured: false,
    order: 5,
  },
  {
    id: 4,
    name: "Jobby – Job Search & Listing Platform",
    tagline:
      "Responsive job discovery interface with filtering and dynamic listings",
    techStack: "React.js, JavaScript, HTML, CSS, Bootstrap",
    description:
      "Built a responsive job search platform that enables users to explore job listings, apply filters, and view detailed job information through a clean and intuitive interface. Implemented dynamic UI rendering using React to handle real-time data updates and seamless navigation. Focused on mobile-first design, performance optimization, and accessibility to deliver a user-friendly experience similar to modern job portals used by recruiters and candidates.",
    highlights: [],
    liveLink: "https://kvjobbyapp.ccbp.tech",
    githubLink: "https://github.com/venkatesh5650/JobbyApp",
    type: "Frontend",
    featured: false,
    order: 6,
  },
];

export const sortedProjects = [...projects].sort((a, b) => {
  if (a.featured !== b.featured) {
    return a.featured ? -1 : 1;
  }
  return (a.order ?? a.id) - (b.order ?? b.id);
});
