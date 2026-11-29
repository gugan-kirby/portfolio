"use client";
import { useRef } from "react";
import { gsap, setupGsap, useGSAP } from "@/lib/gsap";
import { EASE, INTRO_SESSION_KEY, MQ, SCRUB } from "@/lib/motion";
import { LENGTH } from "@/lib/scenes";
import { useReducedMotion } from "@/lib/use-motion";

setupGsap();

/**
 * Owns Scene 01's scroll animation. Renders nothing visible.
 * - Intro (once per session): a CSS animation on .seed-intro, started before hydration by
 *   html.intro (see globals.css) so it never delays LCP. This component only records it.
 * - Scroll timeline (pinned, scrubbed): seed layers, copy, name, cue, handover caret.
 * Reduced motion: no intro, no pin, no timeline; CSS shows the static open state.
 */
export function SceneEntryMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const root = marker.current?.closest("section");
      if (!root) return;
      const q = gsap.utils.selector(root);
      const html = document.documentElement;
      const test = html.hasAttribute("data-test");

      // the CSS intro has started; don't play it again this session
      if (html.classList.contains("intro")) {
        try {
          sessionStorage.setItem(INTRO_SESSION_KEY, "1");
        } catch {}
      }

      if (reduced) {
        // Switching to reduced at runtime: the full-motion revert can leave inline transforms
        // that would override the static CSS pose. Clear them so CSS owns the reduced state.
        gsap.set(q(".seed__layer, .seed__glow, .entry__name, .entry__id, .entry__pitch, .entry__meta, .entry__cue, .entry__handover, .entry__haze"), {
          clearProps: "transform,translate,rotate,scale,opacity,visibility",
        });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (ctx) => {
        const desktop = Boolean(ctx.conditions?.desktop);
        const len = desktop ? LENGTH.entry.desktop : LENGTH.entry.mobile;
        const open = desktop ? 16 : 12; // % of layer width each shell slides
        const handover = q(".entry__handover")[0] as HTMLElement;

        // distance from the seed seam to the centre of the viewport
        const toCentre = (axis: "x" | "y") => () =>
          axis === "x"
            ? root.clientWidth / 2 - (handover.offsetLeft + handover.offsetWidth / 2)
            : root.clientHeight / 2 - (handover.offsetTop + handover.offsetHeight / 2);

        const tl = gsap.timeline({
          defaults: { ease: EASE.none },
          scrollTrigger: {
            id: "scene-entry",
            trigger: root,
            start: "top top",
            end: () => "+=" + window.innerHeight * len,
            pin: true,
            scrub: test ? true : SCRUB,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onLeave: () => handover.classList.add("is-blinking"),
            onEnterBack: () => handover.classList.remove("is-blinking"),
          },
        });

        // 0.00–0.55: the seed opens
        tl.to(q(".entry__cue"), { autoAlpha: 0, duration: 0.08 }, 0)
          .to(q(".seed__shell--left"), { xPercent: -open, rotation: desktop ? -4 : 0, duration: 0.55, ease: "power2.inOut" }, 0)
          .to(q(".seed__shell--right"), { xPercent: open, rotation: desktop ? 3 : 0, duration: 0.55, ease: "power2.inOut" }, 0)
          .fromTo(q(".seed__glow"), { autoAlpha: 0.2, scale: 0.8 }, { autoAlpha: 0.9, scale: 1.1, duration: 0.55 }, 0)
          .fromTo(q(".seed__core"), { scale: 0.96 }, { scale: 1.03, duration: 0.55 }, 0)
          .to(q(".seed__frag--far"), { scale: 1.08, yPercent: -3, duration: 0.7 }, 0)
          .to(q(".seed__frag--near"), { scale: desktop ? 1.3 : 1.15, yPercent: desktop ? -9 : -5, duration: 0.7 }, 0)
          // text has its own track: the display name drifts slowly; reading text holds still
          // (design-system.md: reading text only leaves at the handover, within 0.1)
          .to(q(".entry__name"), { yPercent: desktop ? -12 : -6, duration: 0.6 }, 0)
          .to(q(".entry__id, .entry__pitch, .entry__meta"), { y: -24, autoAlpha: 0, duration: 0.1, ease: EASE.in }, 0.6)
          .to(q(".entry__name"), { autoAlpha: 0, duration: 0.1, ease: EASE.in }, 0.62)
          .to(q(".entry__haze"), { autoAlpha: 0.35, duration: 0.3 }, 0.7)
          // 0.60–1.00: handover. The seed clears and its lime seam narrows into one caret.
          .to(q(".seed__shell--left"), { xPercent: -open * 2.6, autoAlpha: 0, duration: 0.3, ease: EASE.in }, 0.6)
          .to(q(".seed__shell--right"), { xPercent: open * 2.6, autoAlpha: 0, duration: 0.3, ease: EASE.in }, 0.6)
          .to(q(".seed__frag"), { autoAlpha: 0, duration: 0.25 }, 0.62)
          .to(q(".seed__core"), { scaleX: 0.03, duration: 0.22, ease: EASE.inOut }, 0.62)
          .to(q(".seed__glow"), { autoAlpha: 0, duration: 0.2 }, 0.72)
          .fromTo(handover, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08 }, 0.7)
          .to(q(".seed__core"), { autoAlpha: 0, duration: 0.1 }, 0.76)
          .to(handover, { x: toCentre("x"), y: toCentre("y"), scaleY: 0.07, duration: 0.2, ease: EASE.inOut }, 0.8);

        return () => handover.classList.remove("is-blinking");
      });
    },
    { dependencies: [reduced], revertOnUpdate: true },
  );

  return <span ref={marker} hidden />;
}

