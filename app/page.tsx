import { TopBar } from "./components/navigation/TopBar";
import { SceneEntry } from "./components/scenes/SceneEntry";

export default function Page() {
  return (
    <>
      <TopBar />
      <main id="main">
        <SceneEntry />
      </main>
    </>
  );
}
