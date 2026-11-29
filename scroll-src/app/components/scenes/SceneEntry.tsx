import { ENTRY_COPY, IDENTITY } from "@/lib/content";
import { SceneShell } from "../layout/SceneShell";
import { SceneEntryMotion } from "./SceneEntryMotion";
import { BASE } from "@/lib/base";

// Seed layers rendered in Blender (docs/design/blender/seed.py). Bottom to top.
const LAYERS = [
  { key: "core", cls: "seed__core" },
  { key: "frag-far", cls: "seed__frag seed__frag--far" },
  { key: "shell-left", cls: "seed__shell seed__shell--left" },
  { key: "shell-right", cls: "seed__shell seed__shell--right" },
  { key: "frag-near", cls: "seed__frag seed__frag--near" },
] as const;

const src = (key: string, w: number) => `${BASE}/assets/entry/seed-${key}-${w}.webp`;

export function SceneEntry() {
  return (
    <SceneShell id="top" label="Introduction" className="entry">
      <div className="entry__haze" aria-hidden="true" />

      <div className="entry__stage" aria-hidden="true">
        <div className="seed-intro">
          <div className="seed__glow" />
          {LAYERS.map((l) => (
            // <picture> stops React from hoisting <link rel=preload> for these images above the
            // viewport meta, where phones resolve `sizes` against a 980px viewport and fetch 1400w.
            <picture key={l.key}>
              <img
                className={`seed__layer ${l.cls}`}
                src={src(l.key, 1400)}
                srcSet={`${src(l.key, 700)} 700w, ${src(l.key, 1000)} 1000w, ${src(l.key, 1400)} 1400w`}
                // stage width = stage height × 7/9: 120svh → 94svh on desktop; 74svh → ~58svh on
                // phones, written as 125vw because Chrome's preload scanner misreads svh there
                sizes="(min-width: 1024px) and (pointer: fine) 94svh, 125vw"
                width={1400}
                height={1800}
                alt=""
                decoding="async"
              />
            </picture>
          ))}
        </div>
      </div>

      <div className="entry__copy">
        <p className="entry__id mono">
          <span>{IDENTITY.fullName}</span>
          <span>{IDENTITY.role}</span>
        </p>
        <p className="entry__pitch">{ENTRY_COPY.pitch}</p>
        <ul className="entry__meta mono">
          <li>{IDENTITY.current}</li>
          <li>
            {IDENTITY.location} · {IDENTITY.workMode}
          </li>
        </ul>
      </div>

      <h1 className="entry__name">
        <span className="sr-only">{IDENTITY.fullName}, </span>
        {IDENTITY.name}
        <span className="caret caret--name" aria-hidden="true" />
      </h1>

      <div className="entry__cue mono" aria-hidden="true">
        <span>{ENTRY_COPY.scrollCue}</span>
        <span className="entry__cue-line">
          <span />
        </span>
      </div>

      <span className="entry__handover" aria-hidden="true" />
      <SceneEntryMotion />
    </SceneShell>
  );
}
