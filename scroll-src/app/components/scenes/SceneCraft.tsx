import { CRAFT_COPY } from "@/lib/content";
import { SceneShell } from "../layout/SceneShell";
import { SceneCraftMotion } from "./SceneCraftMotion";

const pad = (n: number) => String(n).padStart(2, "0");
const ALL = CRAFT_COPY.groups.flatMap((g) => g.items);

/**
 * Scene 04: the CV skills table on PAPER. Static default (no JS, reduced motion) is the full
 * grid. The motion component opens it out of Scene 03's end caret and reveals the groups.
 */
export function SceneCraft() {
  const { kicker, title, groups } = CRAFT_COPY;
  return (
    <SceneShell id="craft" label="Skills" className="craft">
      <div className="craft__paper" aria-hidden="true">
        {/* every technology name as a faint typographic layer behind the grid */}
        <p className="craft__band craft__band--a">{ALL.slice(0, 26).join(" · ")}</p>
        <p className="craft__band craft__band--b">{ALL.slice(26).join(" · ")}</p>
      </div>

      {/* Screen-reader copy (always in the tree; the section is hidden until its pin starts) */}
      <div className="craft__sr sr-only">
        <h2>{title}</h2>
        {groups.map((g) => (
          <div key={g.name}>
            <h3>{g.name}</h3>
            <ul>
              {g.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <p>Used in: {g.usedIn}.</p>
          </div>
        ))}
      </div>

      <div className="craft__content" aria-hidden="true">
        <header className="craft__head">
          <p className="craft__kicker mono">{kicker}</p>
          <p className="craft__title">{title}</p>
        </header>
        <ol className="craft__groups">
          {groups.map((g, i) => (
            <li key={g.name} className="craft__group">
              <p className="craft__num mono">{pad(i + 1)}</p>
              <p className="craft__name">
                <span className="craft__sel" />
                <span className="craft__name-t">{g.name}</span>
              </p>
              <ul className="craft__items">
                {g.items.map((it) => (
                  <li key={it} className="craft__item">
                    {it}
                  </li>
                ))}
              </ul>
              <p className="craft__used">
                <span className="mono">Used in</span> {g.usedIn}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <span className="craft__rule" aria-hidden="true" />
      <SceneCraftMotion />
    </SceneShell>
  );
}
