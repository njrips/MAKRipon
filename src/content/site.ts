import type { SiteContent } from "@/schemas/content";

/**
 * Public content only. Identity fields stay empty until the owner approves
 * them. Do not fill name, role, employers, dates, or outcomes from guesses.
 */
export const site: SiteContent = {
  profile: {
    id: "owner",
    name: null,
    role: null,
    promise: "I engineer complex ideas into practical digital systems.",
    promiseStatus: "working-copy",
    contact: null,
  },
  projects: [],
  evidence: [],
  experience: [],
  decisions: [],
  capabilities: [],
  technologies: [],
  principles: [],
  districts: [
    {
      id: "core",
      name: "Nexus Core",
      summary:
        "Identity, philosophy, career evolution, and the capability network.",
    },
    {
      id: "systems",
      name: "Systems Architecture",
      summary:
        "Backend, APIs, data, infrastructure, reliability, and the architecture lab.",
    },
    {
      id: "product",
      name: "Product Engineering",
      summary:
        "Frontend, applications, UX, product delivery, and the product lifecycle.",
    },
    {
      id: "commerce",
      name: "Commerce & Experimentation",
      summary:
        "Shopify, e-commerce, conversion work, analytics, and the experimentation lab.",
    },
    {
      id: "automation",
      name: "Automation & Intelligence",
      summary:
        "Python, automation, integrations, AI-assisted systems, and the workflow lab.",
    },
    {
      id: "leadership",
      name: "Engineering Leadership",
      summary:
        "System design, mentoring, collaboration, technical decisions, and the decision archive.",
    },
  ],
};

export const approach = [
  {
    title: "Understand",
    summary: "Clarify the problem, the constraints, and who is affected.",
  },
  {
    title: "Explore",
    summary: "Compare workable options before committing to one design.",
  },
  {
    title: "Design",
    summary: "Choose a structure and record why the alternatives lost.",
  },
  {
    title: "Build and validate",
    summary:
      "Implement the design and check it against the original constraints.",
  },
  {
    title: "Learn",
    summary: "Keep what held up and change what the evidence did not support.",
  },
] as const;
