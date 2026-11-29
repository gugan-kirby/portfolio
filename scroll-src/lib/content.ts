import { BASE } from "@/lib/base";

// All copy comes from the CV (/Users/gugan/Desktop/Thalapathigugan_K_CV.pdf).
// Nothing here is invented; gaps are listed as NEEDS GUGAN in docs/design/storyboard.md.
export const IDENTITY = {
  name: "Gugan",
  fullName: "Thalapathigugan K",
  role: "Full Stack & AI Developer",
  location: "Puducherry, India",
  workMode: "Remote (IST)",
  current: "Software Engineer at Zemuria",
} as const;

export const ENTRY_COPY = {
  // CV summary, shortened.
  pitch:
    "I architect and build live SaaS products end to end, from Next.js and React front ends to Node.js, Django and Go APIs on PostgreSQL.",
  scrollCue: "Scroll to open",
} as const;

export const AWAKENING_COPY = {
  kicker: "Introduction",
  // Gugan's own line (Scene 02 brief). Edit freely; `highlight` must be the end of `headline`.
  headline: "I build digital experiences, experiment with ideas and turn concepts into working products.",
  highlight: "working products.",
  // Both statements are from the CV (Zemuria roles; summary).
  statements: [
    "Architect and full-stack developer of live SaaS products at Zemuria.",
    "I code daily with AI tools, and every change is tested and reviewed before it ships.",
  ],
} as const;

// Scene 04. Groups and items: the CV "Skills" table, verbatim. "usedIn": where the CV's
// experience and project bullets show it in use. No levels, bars or years (not in the CV).
export const CRAFT_COPY = {
  kicker: "stack",
  title: "What I build with",
  groups: [
    {
      name: "Frontend",
      items: ["TypeScript", "JavaScript", "Next.js", "React", "HTML", "CSS", "Angular"],
      usedIn: "mySamantha, Mercemur's storefront and dashboard, InkSigma v2, senatio.com, llmcontrols.ai",
    },
    {
      name: "Backend",
      items: ["Node.js and Express (TypeScript)", "Django", "Go", "REST APIs", "OAuth 2.0", "SSO", "session security"],
      usedIn: "Mercemur (Go), mySamantha (Django), InkSigma (Express); SSO, OAuth logins and idle sign-out at Zemuria",
    },
    {
      name: "Architecture",
      items: ["System design", "multi-tenant SaaS", "REST API design", "data modelling"],
      usedIn: "The system architecture of mySamantha and Mercemur; InkSigma's multi-tenant blog engine",
    },
    {
      name: "Data",
      items: ["PostgreSQL", "Supabase", "Redis"],
      usedIn: "mySamantha and Mercemur (PostgreSQL, Supabase), InkSigma (PostgreSQL)",
    },
    {
      name: "AI & LLMs",
      items: ["LLM API integration", "LangChain", "Langflow", "Ollama", "Gemini API", "Groq", "Streamlit", "Pandas"],
      usedIn: "LLM features at Zemuria; AI Data Analyst, Chat with PDF, Gemini AI Chatbot",
    },
    {
      name: "Deploy & Ops",
      items: ["Linux VPS", "Vercel", "Render", "Cloudflare", "domains", "DNS", "SSL", "Resend"],
      usedIn: "Linux VPS and Vercel deploys, domains, DNS and SSL at Zemuria",
    },
    {
      name: "SEO & Analytics",
      items: ["On-page SEO", "meta tags", "JSON-LD", "sitemaps", "page speed", "Google Analytics"],
      usedIn: "Google Analytics setup at Zemuria",
    },
    {
      name: "Workflow",
      items: ["Git", "GitHub", "pull requests", "code review", "testing", "Claude Code", "Codex", "OpenCode"],
      usedIn: "Small branches, pull requests and code review at Zemuria, with AI coding agents",
    },
  ],
} as const;

// Scene 06. Email, phone (WhatsApp) and LinkedIn are the CV's. WhatsApp: Gugan asked for the button
// (2026-11-29). GitHub is not in the CV: it is the account logged in on his machine (gh: gugan-kirby,
// name "Gugan"), NEEDS GUGAN: confirm. Résumé: the current CV (2026-10-13), linked as the brief allows.
export const CONNECTION_COPY = {
  kicker: "ping gugan",
  // NEEDS GUGAN: final wording (storyboard suggested "Let's build"). Edit freely.
  headline: ["Let's build", "something real."],
  invite: "Hiring for a team, need a website for your business, or have an idea to try? Write to me.",
  email: "gugantennyson@gmail.com",
  whatsapp: { href: "https://wa.me/916379657387" }, // +91 63796 57387 (CV); number not shown, per Gugan
  profiles: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/gugan22/", note: "opens in a new tab" },
    { label: "GitHub", href: "https://github.com/gugan-kirby", note: "opens in a new tab" },
    { label: "Résumé", href: `${BASE}/assets/contact/thalapathigugan-k-cv.pdf`, note: "PDF, 75 KB, opens in a new tab", tag: "PDF" },
  ],
  where: "Puducherry, India · Remote (IST)",
  footer: "© 2026 Thalapathigugan K · Built with Next.js and GSAP",
} as const;
