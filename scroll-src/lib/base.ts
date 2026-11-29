// Base path the site is served under. Empty in development; "/scroll" when it is published as
// one style of the portfolio rotator (NEXT_PUBLIC_BASE_PATH=/scroll pnpm build, see README).
// next.config.ts applies it to Next's own files; this prefixes the hand-written asset paths.
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
