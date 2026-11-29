"use client";

/**
 * "#top" is the no-JS fallback. With JS: an instant jump to scroll 0 (the browser's own anchor
 * jump lands on Scene 01's post-pin position), then focus moves to the top bar's first control.
 */
export function BackToTop() {
  const go = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo(0, 0);
    document.querySelector<HTMLElement>("header a, header button")?.focus({ preventScroll: true });
  };
  return (
    <a className="con__top" href="#top" onClick={go}>
      Back to top<span className="con__arrow con__arrow--up" aria-hidden="true">↑</span>
    </a>
  );
}
