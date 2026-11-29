"use client";
// The one place GSAP plugins are registered.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let registered = false;
export function setupGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true });
  // Web fonts change text metrics; re-measure trigger positions once they are in.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  registered = true;
}

export { gsap, ScrollTrigger, useGSAP };
