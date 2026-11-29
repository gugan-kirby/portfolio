import { CONNECTION_COPY } from "@/lib/content";
import { BackToTop } from "../contact/BackToTop";
import { CopyEmail } from "../contact/CopyEmail";
import { SceneShell } from "../layout/SceneShell";
import { SceneConnectionMotion } from "./SceneConnectionMotion";
import { BASE } from "@/lib/base";

// Background: Gugan's image (docs/design/source/connection-portal.png, 1790x879), used as given.
// Phones get a crop around the ring and the figure (x 200–1100).
const img = (name: string) => `${BASE}/assets/contact/${name}.webp`;

/**
 * Scene 06: the invitation and contact links. Static default (no JS, reduced motion) is the
 * finished panel. The links are never animated: they are real anchors, usable at any moment.
 */
export function SceneConnection() {
  const c = CONNECTION_COPY;
  return (
    <>
    <SceneShell id="connection" label="Contact" className="con">
      <div className="con__curtain" aria-hidden="true">
        <picture>
          <source media="(max-width: 639px)" srcSet={`${img("portal-m-640")} 640w, ${img("portal-m-900")} 900w`} sizes="100vw" width={900} height={879} />
          <img
            className="con__plate"
            src={img("portal-1790")}
            srcSet={`${img("portal-1280")} 1280w, ${img("portal-1790")} 1790w`}
            sizes="100vw"
            width={1790}
            height={879}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className="con__scrim" />
      </div>

      {/* Screen-reader copy of the text (always in the tree; the motion layout hides the section
          until its pin starts). The links are not duplicated: they stay reachable (see CSS). */}
      <div className="con__sr sr-only">
        <h2>{c.headline.join(" ")}</h2>
        <p>{c.invite}</p>
      </div>

      <div className="con__content">
        <p className="con__kicker mono" aria-hidden="true">
          {c.kicker}
        </p>
        <p className="con__title" aria-hidden="true">
          {c.headline.map((l) => (
            <span className="rise" key={l}>
              <span className="rise__i">{l}</span>
            </span>
          ))}
        </p>
        <p className="con__invite" aria-hidden="true">
          {c.invite}
        </p>
        <div className="con__links">
          <p className="con__email-row">
            <a className="con__email" href={`mailto:${c.email}`}>
              {c.email}
            </a>
            <span className="con__cursor" aria-hidden="true" />
          </p>
          <div className="con__actions">
            <a className="con__link con__link--wa" href={c.whatsapp.href} target="_blank" rel="noopener noreferrer">
              WhatsApp<span className="con__arrow" aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <CopyEmail email={c.email} />
          </div>
          <ul className="con__profiles" aria-label="Profiles">
            {c.profiles.map((l) => (
              <li key={l.label}>
                <a className="con__profile" href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label}
                  {"tag" in l && <span className="con__tag mono">{l.tag}</span>}
                  <span className="con__arrow" aria-hidden="true">↗</span>
                  <span className="sr-only"> ({l.note})</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="con__where mono">{c.where}</p>
        </div>
      </div>

      <footer className="con__foot">
        <span className="mono">{c.footer}</span>
        <BackToTop />
      </footer>
      <span className="con__caret" aria-hidden="true" />
      <SceneConnectionMotion />
    </SceneShell>
    {/* Desktop motion: the pin's scroll room, 3 px short (the pin starts 2 px early and
        releases on its end pixel), so the page ends while the scene is still pinned: a pin
        releasing at the bottom scored a layout shift. */}
    <div className="con__room" aria-hidden="true" />
    </>
  );
}
