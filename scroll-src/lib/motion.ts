// Motion tokens shared by CSS (globals.css) and GSAP, so the two never drift.
export const EASE = {
  out: "expo.out",
  inOut: "power3.inOut",
  in: "power2.in",
  none: "none",
} as const;

export const DUR = { fast: 0.18, base: 0.3, slow: 0.6 } as const; // intro durations live in globals.css (CSS-driven)

export const SCRUB = 0.6;

// Animation branches. Desktop = wide screen with a fine pointer; everything else uses mobile.
export const MQ = {
  desktop: "(min-width: 1024px) and (pointer: fine)",
  mobile: "(max-width: 1023px), (pointer: coarse)",
} as const;

export type MotionPref = "auto" | "reduce" | "full";
export const MOTION_STORAGE_KEY = "motion";
export const INTRO_SESSION_KEY = "entry-intro-played";

// Inline <head> script: runs before first paint. Sets html[data-motion] (the visitor's choice),
// html[data-reduced] (the resolved answer) and html.intro (play the Entry intro this session).
export const MOTION_HEAD_SCRIPT = `(function(){try{var d=document.documentElement,p="auto";try{p=localStorage.getItem("${MOTION_STORAGE_KEY}")||"auto"}catch(e){}var q=window.matchMedia("(prefers-reduced-motion: reduce)").matches;var r=p==="reduce"||(p==="auto"&&q);var t=/[?&]test=1/.test(location.search);d.setAttribute("data-motion",p);d.setAttribute("data-reduced",r?"true":"false");if(t)d.setAttribute("data-test","1");var s=false;try{s=sessionStorage.getItem("${INTRO_SESSION_KEY}")==="1"}catch(e){}if(!r&&!s&&!t)d.classList.add("intro")}catch(e){}})();`;
