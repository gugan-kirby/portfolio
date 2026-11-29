// Scene registry. Only scenes that exist are listed; later scenes are added when built.
export type SceneKey = "entry" | "awakening" | "universe" | "craft" | "connection";

// Scroll length of each pinned scene, in viewport heights (innerHeight).
export const LENGTH: Record<SceneKey, { desktop: number; mobile: number }> = {
  entry: { desktop: 1.6, mobile: 1.0 },
  awakening: { desktop: 2, mobile: 1.25 },
  universe: { desktop: 4, mobile: 3.5 },
  // craft on mobile is not pinned: 0.4 vp is the scrubbed opening, then normal flow
  craft: { desktop: 2.5, mobile: 0.4 },
  // connection on mobile is not pinned (normal flow)
  connection: { desktop: 1.6, mobile: 0 },
};

// Final document height of the motion layout, in viewport heights: every pin's length plus the
// last scene's own viewport (each later scene overlaps the previous scene's last viewport).
// CSS reserves it before hydration, when no pin-spacer exists yet, so a reload anywhere on the
// page can restore its scroll position.
const total = (bp: "desktop" | "mobile") => Object.values(LENGTH).reduce((sum, l) => sum + l[bp], 0) + 1;
export const MOTION_HEIGHT = { desktop: total("desktop"), mobile: total("mobile") } as const;

export const SCENES: { key: SceneKey; index: number; label: string }[] = [
  { key: "entry", index: 1, label: "Entry" },
  { key: "awakening", index: 2, label: "Awakening" },
  { key: "universe", index: 3, label: "Universe" },
  { key: "craft", index: 4, label: "Craft" },
  // Scene 05 Evolution is not built yet (no brief); Connection follows Craft for now
  { key: "connection", index: 6, label: "Connection" },
];
