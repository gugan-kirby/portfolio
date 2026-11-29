// Scene 03 project data. Sources:
// - role, built, stack: the CV (/Users/gugan/Desktop/Thalapathigugan_K_CV.pdf), wording kept.
// - what: the product's own public homepage, checked 2026-11-29 (what the product is, not Gugan's work).
// - shots: real homepage captures, 1440x900 @2x, 2026-11-29 (public/assets/projects/<key>-<w>.webp).
// Gugan confirmed Zemuria's OK to show these products by name (2026-11-29).
// Not here yet: Tyson Recipe (NEEDS GUGAN: details), GitHub links (none given), case studies (none given).

export type Project = {
  key: string;
  title: string;
  org: string;
  what: string;
  role: string;
  built: string[];
  stack: string[];
  url: string;
  domain: string;
  github?: string;
  shotAlt: string;
  /** project-specific treatment: a backlight tint taken from the product's own brand colour */
  tint: string;
};

export const PROJECTS: Project[] = [
  {
    key: "inksigma",
    title: "InkSigma",
    org: "Zemuria",
    what: "A home for writers: anyone can write and publish their ideas and stories.",
    role: "Developed v2 of the blog engine with the product team.",
    built: ["A multi-tenant platform where each tenant runs its own blog"],
    stack: ["Next.js", "Express", "PostgreSQL"],
    url: "https://inksigma.com/",
    domain: "inksigma.com",
    shotAlt: "InkSigma homepage: “Write something every day”, with a Start Writing button.",
    tint: "124 92 255",
  },
  {
    key: "mercemur",
    title: "Mercemur",
    org: "Zemuria",
    what: "Commerce infrastructure: one core for storefronts, orders, customers, inventory, payments and operations.",
    role: "Architect and full-stack developer.",
    built: [
      "Designed the system architecture",
      "Storefront and dashboard frontend",
      "Go backend services",
      "PostgreSQL and Supabase data",
      "Integrations and production deploys",
    ],
    stack: ["Go", "PostgreSQL", "Supabase"],
    url: "https://mercemur.com/",
    domain: "mercemur.com",
    shotAlt: "Mercemur homepage: “Commerce Infrastructure for the Internet”, with product imagery.",
    tint: "236 84 52",
  },
  {
    key: "mysamantha",
    title: "mySamantha",
    org: "Zemuria",
    what: "A personal productivity workspace: notes, tasks, journal, email and calendar in one place, with an optional AI assistant.",
    role: "Architect and full-stack developer.",
    built: [
      "Designed the system architecture",
      "Frontend pages and components",
      "Django backend APIs",
      "PostgreSQL and Supabase data models",
      "Integrations, bug fixes and production releases",
    ],
    stack: ["Django", "PostgreSQL", "Supabase"],
    url: "https://mysamantha.ai/",
    domain: "mysamantha.ai",
    shotAlt: "mySamantha homepage: “Your second brain”, above a preview of the workspace app.",
    tint: "150 120 240",
  },
  {
    key: "senatio",
    title: "senatio.com",
    org: "Zemuria",
    what: "Company website for Senatio, which embeds engineering teams into hard technical problems.",
    role: "Built and maintain the company website.",
    built: ["About 150 commits"],
    stack: ["Next.js", "React"],
    url: "https://senatio.com/",
    domain: "senatio.com",
    shotAlt: "senatio.com homepage: “Engineering for problems that matter”, with an operator console panel.",
    tint: "20 184 166",
  },
  {
    key: "llmcontrols",
    title: "llmcontrols.ai",
    org: "Zemuria",
    what: "Company website for LLM Controls, an enterprise AI workflow automation platform.",
    role: "Built and maintain the company website.",
    built: ["About 150 commits"],
    stack: ["Next.js", "React"],
    url: "https://llmcontrols.ai/",
    domain: "llmcontrols.ai",
    shotAlt: "llmcontrols.ai homepage: “FDE AI for the Enterprise”, with Book Discovery Session and Email us buttons.",
    tint: "192 38 211",
  },
];

// CV "Projects" section: side projects, text only (no screenshots or links given).
export type SideProject = { title: string; what: string; stack: string[] };
export const SIDE_PROJECTS: SideProject[] = [
  {
    title: "AI Data Analyst",
    what: "Upload CSV, Excel or other files and ask questions in plain English; the LLM writes the analysis and returns insights and charts.",
    stack: ["Python", "LangChain", "Groq API", "Streamlit", "Pandas", "Matplotlib", "Seaborn"],
  },
  {
    title: "Chat with PDF",
    what: "Chatbot that parses uploaded PDFs and answers questions about their content using LangChain retrieval.",
    stack: ["Python", "LangChain", "PyPDF2", "Streamlit", "SMTP"],
  },
  {
    title: "Gemini AI Chatbot",
    what: "Conversational assistant built on the Gemini API with a Streamlit chat interface.",
    stack: ["Python", "Gemini API", "Streamlit"],
  },
];

export const UNIVERSE_COPY = {
  kicker: "ls ./work",
  title: "Selected work",
  sideTitle: "Side projects",
  sideNote: "From the CV. No public links yet.",
} as const;

/** chapters = projects + the side-projects chapter */
export const CHAPTER_COUNT = PROJECTS.length + 1;
