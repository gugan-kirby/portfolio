import { AWAKENING_COPY } from "@/lib/content";
import { SceneShell } from "../layout/SceneShell";
import { SceneIntroductionMotion } from "./SceneIntroductionMotion";
import { BASE } from "@/lib/base";

// Blender layers (docs/design/blender/awakening.py), back to front. Desktop 16:9, mobile 9:16.
const d = (k: string, w: number) => `${BASE}/assets/introduction/awakening-${k}-d-${w}.webp`;
const m = (k: string, w: number) => `${BASE}/assets/introduction/awakening-${k}-m-${w}.webp`;

function Layer({ k, className }: { k: string; className: string }) {
  return (
    <picture>
      <source
        media="(max-width: 1023px), (pointer: coarse)"
        srcSet={`${m(k, 720)} 720w, ${m(k, 1080)} 1080w`}
        sizes="100vw"
      />
      <img
        className={`awk__layer ${className}`}
        src={d(k, 1920)}
        srcSet={`${d(k, 1280)} 1280w, ${d(k, 1920)} 1920w`}
        sizes="100vw"
        width={1920}
        height={1080}
        alt=""
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}

/** Visual headline as masked words (aria-hidden; the real h2 is in the screen-reader copy). */
function Headline() {
  const { headline, highlight } = AWAKENING_COPY;
  const cut = headline.endsWith(highlight) ? headline.length - highlight.length : headline.length;
  const word = (w: string, i: number) => (
    <span className="awk__w" key={i}>
      <span className="awk__wi">{w}</span>
    </span>
  );
  const lead = headline.slice(0, cut).trim().split(/\s+/);
  const tail = headline.slice(cut).trim().split(/\s+/).filter(Boolean);
  return (
    <p className="awk__headline">
      <span>
        {lead.map((w, i) => (
          <span key={i}>
            {word(w, i)}{" "}
          </span>
        ))}
        {tail.length > 0 && (
          <span className="awk__hl">
            <span className="awk__hl-bg" />
            {tail.map((w, i) => (
              <span key={i}>
                {i > 0 && " "}
                {word(w, i)}
              </span>
            ))}
          </span>
        )}
      </span>
    </p>
  );
}

export function SceneIntroduction() {
  return (
    <SceneShell id="awakening" label="About" className="awk">
      <div className="awk__window awk__window--back" aria-hidden="true">
        <Layer k="far" className="awk__far" />
        <Layer k="mid" className="awk__mid" />
        <div className="awk__shade" />
      </div>

      {/* Screen-reader copy: always in the accessibility tree, even while the motion layout hides
          the section before its pin starts. It has no visual box, so it can't register a layout
          shift. The animated copy below is the same text, for the eye only. */}
      <div className="awk__sr sr-only">
        <p>{AWAKENING_COPY.kicker}</p>
        <h2>{AWAKENING_COPY.headline}</h2>
        <ul>
          {AWAKENING_COPY.statements.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>

      <div className="awk__copy" aria-hidden="true">
        <p className="awk__kicker mono">{AWAKENING_COPY.kicker}</p>
        <Headline />
        <ul className="awk__statements">
          {AWAKENING_COPY.statements.map((s) => (
            <li key={s} className="awk__statement">
              <span className="awk__si">{s}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* near beams pass in front of the type */}
      <div className="awk__window awk__window--front" aria-hidden="true">
        <Layer k="near" className="awk__near" />
      </div>

      <span className="awk__caret" aria-hidden="true" />
      <SceneIntroductionMotion />
    </SceneShell>
  );
}
