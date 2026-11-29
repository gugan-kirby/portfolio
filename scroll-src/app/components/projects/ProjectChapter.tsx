import type { Project, SideProject } from "@/lib/projects";
import { BrowserFrame } from "./BrowserFrame";

const pad = (n: number) => String(n).padStart(2, "0");

// The visible chapter is for the eye (aria-hidden) except its link; screen readers get the
// same text from the scene's sr-only copy, which stays readable while the motion layout hides
// the section before its pin starts.

/** Masked line: the inner span is what the scene timeline moves. */
function Rise({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`rise ${className}`}>
      <span className="rise__i">{children}</span>
    </span>
  );
}

export function ProjectChapter({ p, n }: { p: Project; n: number }) {
  return (
    <li className="uni__ch" style={{ "--tint": p.tint } as React.CSSProperties} data-chapter={n}>
      <div className="uni__art">
        <div className="uni__visual" aria-hidden="true">
          <div className="uni__glow" aria-hidden="true" />
          <BrowserFrame shot={p.key} domain={p.domain} alt={p.shotAlt} />
        </div>
        <div className="uni__text">
          <p className="uni__num mono" aria-hidden="true">
            <Rise>{p.org}</Rise>
          </p>
          <p className="uni__name" aria-hidden="true">
            <Rise>{p.title}</Rise>
          </p>
          <div className="uni__body">
            <p className="uni__what" aria-hidden="true">{p.what}</p>
            <p className="uni__role" aria-hidden="true">{p.role}</p>
            {p.built.length > 1 && (
              <ul className="uni__built" aria-hidden="true">
                {p.built.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            {p.built.length === 1 && <p className="uni__role uni__role--sub" aria-hidden="true">{p.built[0]}.</p>}
            <ul className="uni__stack" aria-hidden="true">
              {p.stack.map((s) => (
                <li key={s} className="mono">
                  {s}
                </li>
              ))}
            </ul>
            <a className="uni__link" href={p.url} target="_blank" rel="noopener noreferrer">
              <span aria-hidden="true">Visit {p.domain} ↗</span>
              <span className="sr-only">
                {p.title} website, {p.domain} (opens in a new tab)
              </span>
            </a>
          </div>
        </div>
      </div>
    </li>
  );
}

export function SideChapter({ items, n, title, note }: { items: SideProject[]; n: number; title: string; note: string }) {
  return (
    <li className="uni__ch uni__ch--side" data-chapter={n}>
      <div className="uni__art">
        <div className="uni__visual" aria-hidden="true">
          <ul className="uni__side">
            {items.map((s, i) => (
              <li key={s.title} className="uni__side-item">
                <p className="uni__side-n mono">{pad(i + 1)}</p>
                <h4 className="uni__side-title">{s.title}</h4>
                <p className="uni__side-what">{s.what}</p>
                <p className="uni__side-stack mono">{s.stack.join(" · ")}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="uni__text">
          <p className="uni__num mono" aria-hidden="true">
            <Rise>From the CV</Rise>
          </p>
          <p className="uni__name" aria-hidden="true">
            <Rise>{title}</Rise>
          </p>
          <div className="uni__body">
            <p className="uni__what" aria-hidden="true">Python and LLM apps built with LangChain, Groq, the Gemini API and Streamlit.</p>
            <p className="uni__role uni__role--sub" aria-hidden="true">{note}</p>
          </div>
        </div>
      </div>
    </li>
  );
}
