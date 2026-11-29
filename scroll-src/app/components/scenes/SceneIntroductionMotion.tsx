"use client";
import { useRef } from "react";
import { gsap, setupGsap, useGSAP } from "@/lib/gsap";
import { EASE, MQ, SCRUB } from "@/lib/motion";
import { LENGTH } from "@/lib/scenes";
import { useReducedMotion } from "@/lib/use-motion";

setupGsap();

/**
 * Owns every animation in Scene 02. Renders nothing visible.
 * Handover from Scene 01 without touching it: the section overlaps Scene 01's last viewport
 * (`is-overlap`, negative margin) and stays transparent until its own pin starts (`is-live`),
 * which is the exact scroll position where Scene 01's pin ends. Its first frame is the same
 * centred caret Scene 01 ends on.
 */
export function SceneIntroductionMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const root = marker.current?.closest("section");
      if (!root) return;
      const q = gsap.utils.selector(root);
      const test = document.documentElement.hasAttribute("data-test");

      if (reduced) {
        gsap.set(q(".awk__window"), { clearProps: "--ct,--cr,--cb,--cl,--crad" });
        gsap.set(q(".awk__window, .awk__layer, .awk__shade, .awk__copy, .awk__kicker, .awk__wi, .awk__si, .awk__hl-bg, .awk__caret"), {
          clearProps: "all",
        });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (ctx) => {
        const desktop = Boolean(ctx.conditions?.desktop);
        const len = desktop ? LENGTH.awakening.desktop : LENGTH.awakening.mobile;
        const caret = q(".awk__caret")[0] as HTMLElement;
        const kicker = q(".awk__kicker")[0] as HTMLElement;
        const windows = q(".awk__window");

        // overlap Scene 01's last viewport; must be set before the trigger measures
        root.classList.add("is-overlap");

        // ---- layout-dependent values (re-read on every refresh) ----
        const W = () => root.clientWidth;
        const H = () => root.clientHeight;
        // built like Scene 01's end caret: half the stage height, scaled to 7% (glow included)
        const caretH = () => caret.offsetHeight * 0.07;
        const barW = () => W() * (desktop ? 0.36 : 0.7);
        // The window is clip-path: inset(var(--ct) var(--cr) var(--cb) var(--cl) round var(--crad)).
        // GSAP tweens the four numbers; tweening the inset() string breaks because browsers
        // collapse it to shorthand (equal sides) and the value counts stop matching.
        type Box = { t: number; r: number; b: number; l: number; rad: number };
        const vars = (box: () => Box) => ({
          "--ct": () => `${box().t}%`,
          "--cr": () => `${box().r}%`,
          "--cb": () => `${box().b}%`,
          "--cl": () => `${box().l}%`,
          "--crad": () => `${box().rad}px`,
        });
        const barBox = (): Box => {
          const y = ((H() - caretH()) / 2 / H()) * 100;
          const x = ((W() - barW()) / 2 / W()) * 100;
          return { t: y, r: x, b: y, l: x, rad: 2 };
        };
        const openBox = (): Box => ({ t: 0, r: 0, b: 0, l: 0, rad: 0 });
        const closedBox = (): Box => ({ t: 50, r: 50, b: 50, l: 50, rad: 2 });
        // end: a caret-sized slit at the kicker (top-left of the copy)
        const endRect = () => {
          const k = kicker.getBoundingClientRect();
          const r = root.getBoundingClientRect();
          return { left: k.left - r.left, top: k.top - r.top + (k.height - caretH()) / 2 };
        };
        const endBox = (): Box => {
          const e = endRect();
          return { t: (e.top / H()) * 100, r: ((W() - e.left - 3) / W()) * 100, b: ((H() - e.top - caretH()) / H()) * 100, l: (e.left / W()) * 100, rad: 2 };
        };

        const sync = (self: ScrollTrigger) => root.classList.toggle("is-live", self.isActive || self.progress > 0);

        gsap.set(caret, { x: 0, y: 0, xPercent: -50, yPercent: -50, scaleY: 0.07, autoAlpha: 1 });

        const tl = gsap.timeline({
          defaults: { ease: EASE.none },
          scrollTrigger: {
            id: "scene-awakening",
            trigger: root,
            start: "top top",
            end: () => "+=" + window.innerHeight * len,
            pin: true,
            scrub: test ? true : SCRUB,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onToggle: sync,
            onRefresh: sync,
            onUpdate: sync,
            onLeave: () => caret.classList.add("is-blinking"),
            onEnterBack: () => caret.classList.remove("is-blinking"),
          },
        });

        // 0.00–0.30: the caret becomes a selection bar; the world opens out of it
        // The closed state lives in the timeline at 0 (not a separate gsap.set): ScrollTrigger's
        // setup renders the timeline forward and back, and only a tween at 0 reliably restores it.
        // Under the caret the windows grow from nothing to the bar (hidden by the opaque bar).
        tl.to(caret, { width: barW, duration: 0.06, ease: EASE.inOut }, 0)
          .fromTo(windows, vars(closedBox), { ...vars(barBox), duration: 0.06, ease: EASE.inOut }, 0)
          .fromTo(windows, vars(barBox), { ...vars(openBox), duration: 0.24, ease: "power2.inOut", immediateRender: false }, 0.06)
          .to(caret, { autoAlpha: 0, duration: 0.06 }, 0.08)
          // controlled parallax across the whole scene: near moves most
          .fromTo(q(".awk__far"), { scale: 1.04 }, { scale: 1.12, duration: 1 }, 0)
          .fromTo(q(".awk__mid"), { scale: 1.06 }, { scale: desktop ? 1.24 : 1.16, duration: 1 }, 0)
          .fromTo(q(".awk__near"), { scale: 1.08, xPercent: 0 }, { scale: desktop ? 1.25 : 1.18, xPercent: desktop ? 4 : 2, duration: 1 }, 0)
          // the near beam sweeps up through the headline as it reveals, then clears it for the hold
          .fromTo(q(".awk__near"), { yPercent: 0 }, { yPercent: desktop ? -24 : -30, duration: 0.5, ease: "power1.inOut" }, 0.1)
          .fromTo(q(".awk__shade"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }, 0.2)
          // 0.24–0.60: text in stages (masked rises, no opacity scrub). Text uses opacity, never
          // autoAlpha, so screen readers can reach it at any scroll position.
          .fromTo(q(".awk__kicker"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.06 }, 0.24)
          .fromTo(q(".awk__wi"), { yPercent: 110 }, { yPercent: 0, duration: 0.07, stagger: 0.012, ease: "power2.out" }, 0.26)
          .fromTo(q(".awk__hl-bg"), { scaleX: 0 }, { scaleX: 1, duration: 0.06, ease: EASE.inOut }, 0.46)
          .to(q(".awk__hl .awk__wi"), { color: "#101114", duration: 0.03 }, 0.48)
          .fromTo(q(".awk__si"), { yPercent: 110 }, { yPercent: 0, duration: 0.08, stagger: 0.04, ease: "power2.out" }, 0.5)
          // 0.62–0.86: readable hold (only the slow parallax continues)
          // 0.86–1.00: handover. Copy leaves within 0.08; the world closes into a caret at the kicker.
          // explicit start values: a .to() would record whatever the copy computes when the tween
          // first initialises, which is opacity 0 if that happens before the scene is live
          .fromTo(q(".awk__copy"), { y: 0, opacity: 1 }, { y: -24, opacity: 0, duration: 0.08, ease: EASE.in, immediateRender: false }, 0.86)
          .to(windows, { ...vars(endBox), duration: 0.1, ease: "power3.in" }, 0.88)
          .set(caret, { width: 3, x: () => endRect().left + 1.5 - W() / 2, y: () => endRect().top + caretH() / 2 - H() / 2 }, 0.97)
          .to(caret, { autoAlpha: 1, duration: 0.02 }, 0.97)
          .to(windows, { autoAlpha: 0, duration: 0.02 }, 0.98);

        return () => {
          root.classList.remove("is-overlap", "is-live");
          caret.classList.remove("is-blinking");
        };
      });
    },
    { dependencies: [reduced], revertOnUpdate: true },
  );

  return <span ref={marker} hidden />;
}
