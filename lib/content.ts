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
