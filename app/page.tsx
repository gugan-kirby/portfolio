import type { CSSProperties } from "react";
import { MOTION_HEIGHT } from "@/lib/scenes";
import { TopBar } from "./components/navigation/TopBar";
import { SceneEntry } from "./components/scenes/SceneEntry";
import { SceneIntroduction } from "./components/scenes/SceneIntroduction";

export default function Page() {
  return (
    <>
      <TopBar />
      <main
        id="main"
        style={{ "--motion-h-d": MOTION_HEIGHT.desktop, "--motion-h-m": MOTION_HEIGHT.mobile } as CSSProperties}
      >
        <SceneEntry />
        <SceneIntroduction />
      </main>
    </>
  );
}
