// Role views: one portfolio, tailored per job description.
// Usage: /?role=ai | /?role=fullstack | /?role=backend | /?role=frontend
// No parameter = default AI Full Stack positioning.
export type Role = "ai" | "fullstack" | "backend" | "frontend" | "default";

export function getRole(): Role {
  if (typeof window === "undefined") return "default";
  const r = new URLSearchParams(window.location.search).get("role");
  if (r === "ai" || r === "fullstack" || r === "backend" || r === "frontend") return r;
  return "default";
}

export const roleHeadline: Record<Role, string> = {
  default: "AI Full Stack Developer",
  ai: "AI Full Stack Developer",
  fullstack: "Full Stack Developer",
  backend: "Backend Developer",
  frontend: "Frontend Developer",
};

export const roleIntro: Record<Role, string> = {
  default:
    "I build production web applications with AI at the core — LLM cost-optimisation middleware, RAG chatbots and enterprise platforms with React, Node.js and secure role-based access.",
  ai:
    "I build AI features that survive production: LLM middleware with semantic caching and model routing, RAG chatbots with source-linked answers, and measured evaluation instead of demo-only claims.",
  fullstack:
    "I build end-to-end web applications — React frontends, Node.js APIs, SQL/NoSQL databases, JWT authentication and RBAC — deployed and running in production.",
  backend:
    "I design and build backend systems: REST APIs, authentication and RBAC for 7+ roles, SQL Server and MongoDB data layers, and middleware that sits between apps and LLM providers.",
  frontend:
    "I build fast, user-centric interfaces with React and Angular — dashboards, HRMS modules and product UIs — with a focus on performance and clean component architecture.",
};

// Project order per role (ids defined in Projects.tsx)
export const roleProjectOrder: Record<Role, string[]> = {
  default: ["tokensentry", "ticketing", "chatrag", "khabar", "voice", "ecommerce"],
  ai: ["tokensentry", "chatrag", "ticketing", "khabar", "voice", "ecommerce"],
  fullstack: ["ticketing", "tokensentry", "chatrag", "khabar", "ecommerce", "voice"],
  backend: ["ticketing", "tokensentry", "chatrag", "khabar", "voice", "ecommerce"],
  frontend: ["ticketing", "khabar", "ecommerce", "voice", "chatrag", "tokensentry"],
};

// Skill category order per role (titles defined in Skills.tsx)
export const roleSkillOrder: Record<Role, string[]> = {
  default: ["AI & LLM", "Frontend", "Backend", "Databases", "Programming Languages", "Tools & Cloud", "Concepts & Fundamentals"],
  ai: ["AI & LLM", "Backend", "Databases", "Frontend", "Programming Languages", "Tools & Cloud", "Concepts & Fundamentals"],
  fullstack: ["Frontend", "Backend", "Databases", "AI & LLM", "Programming Languages", "Tools & Cloud", "Concepts & Fundamentals"],
  backend: ["Backend", "Databases", "AI & LLM", "Programming Languages", "Tools & Cloud", "Frontend", "Concepts & Fundamentals"],
  frontend: ["Frontend", "Programming Languages", "Backend", "AI & LLM", "Tools & Cloud", "Databases", "Concepts & Fundamentals"],
};
