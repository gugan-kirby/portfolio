// Scene registry. Only scenes that exist are listed; later scenes are added when built.
export type SceneKey = "entry";

// Scroll length of each pinned scene, in viewport heights (innerHeight).
export const LENGTH: Record<SceneKey, { desktop: number; mobile: number }> = {
  entry: { desktop: 1.6, mobile: 1.0 },
};

export const SCENES: { key: SceneKey; index: number; label: string }[] = [
  { key: "entry", index: 1, label: "Entry" },
];
