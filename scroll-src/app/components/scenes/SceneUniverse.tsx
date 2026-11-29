import { CHAPTER_COUNT, PROJECTS, SIDE_PROJECTS, UNIVERSE_COPY } from "@/lib/projects";
import { SceneShell } from "../layout/SceneShell";
import { ProjectChapter, SideChapter } from "../projects/ProjectChapter";
import { SceneUniverseMotion } from "./SceneUniverseMotion";

/**
 * Scene 03: one chapter per project. Static default (no JS, reduced motion) is a plain list in
 * document flow. The motion component pins the section and plays the chapters in place.
 */
export function SceneUniverse() {
  return (
    <SceneShell id="universe" label="Work" className="uni">
      <div className="uni__window" aria-hidden="true">
        <div className="uni__grid" />
      </div>

      {/* Screen-reader copy: always in the accessibility tree (see Scene 02). The links live in
          the visible chapters, labelled in full. */}
      <div className="uni__sr sr-only">
        <h2>{UNIVERSE_COPY.title}</h2>
        {PROJECTS.map((p) => (
          <div key={p.key}>
            <h3>{p.title}</h3>
            <p>{p.org}. {p.what}</p>
            <p>{p.role}</p>
            <ul>
              {p.built.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p>Stack: {p.stack.join(", ")}.</p>
            <p>Screenshot: {p.shotAlt}</p>
          </div>
        ))}
        <h3>{UNIVERSE_COPY.sideTitle}</h3>
        <ul>
          {SIDE_PROJECTS.map((sp) => (
            <li key={sp.title}>
              {sp.title}: {sp.what} Stack: {sp.stack.join(", ")}.
            </li>
          ))}
        </ul>
      </div>

      <header className="uni__head" aria-hidden="true">
        <p className="uni__kicker mono">{UNIVERSE_COPY.kicker}</p>
        <p className="uni__title">{UNIVERSE_COPY.title}</p>
        <p className="uni__count mono" aria-hidden="true">
          <span className="uni__count-cur">01</span> / {String(CHAPTER_COUNT).padStart(2, "0")}
        </p>
      </header>

      <ol className="uni__chapters">
        {PROJECTS.map((p, i) => (
          <ProjectChapter key={p.key} p={p} n={i + 1} />
        ))}
        <SideChapter
          items={SIDE_PROJECTS}
          n={CHAPTER_COUNT}
          title={UNIVERSE_COPY.sideTitle}
          note={UNIVERSE_COPY.sideNote}
        />
      </ol>

      <span className="uni__caret" aria-hidden="true" />
      <SceneUniverseMotion />
    </SceneShell>
  );
}
