"use client";
import { setMotionPref, useMotionPref } from "@/lib/use-motion";
import type { MotionPref } from "@/lib/motion";

const NEXT: Record<MotionPref, MotionPref> = { auto: "reduce", reduce: "full", full: "auto" };
const LABEL: Record<MotionPref, string> = { auto: "Auto", reduce: "Reduced", full: "Full" };

export function MotionToggle() {
  const pref = useMotionPref();
  return (
    <button
      type="button"
      className="motion-toggle"
      onClick={() => setMotionPref(NEXT[pref])}
      aria-label={`Motion: ${LABEL[pref]}. Change motion setting`}
    >
      <span className="motion-toggle__key">Motion</span>
      <span className="motion-toggle__value" suppressHydrationWarning>
        {LABEL[pref]}
      </span>
    </button>
  );
}
