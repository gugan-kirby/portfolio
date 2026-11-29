import type { ReactNode } from "react";

/** Section wrapper for every scene. The section itself is the pinned element: never animate it. */
export function SceneShell({
  id,
  label,
  className = "",
  children,
}: {
  id: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} data-scene={id} aria-label={label} className={`scene ${className}`}>
      {children}
    </section>
  );
}
