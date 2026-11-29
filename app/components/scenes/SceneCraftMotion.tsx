"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, setupGsap, useGSAP } from "@/lib/gsap";
import { EASE, MQ, SCRUB } from "@/lib/motion";
import { LENGTH } from "@/lib/scenes";
import { useReducedMotion } from "@/lib/use-motion";

setupGsap();

/**
 * Owns every animation in Scene 04. Renders nothing visible.
 * Handover in: the section overlaps Scene 03's last viewport (`is-overlap`) and stays hidden
 * until it starts (`is-live`). Its first frame is Scene 03's end caret (read from Scene 03's
 * layout, read only), which stretches into the VOID rule on the left; PAPER wipes out from it.
 * Desktop: one pinned, scrubbed timeline; groups revealed two at a time, never faded back out.
 * Mobile: no pin (the grid is taller than a phone); the same opening scrubbed over the first
 * 0.4 vp, then each group reveals as it scrolls in.
 */
export function SceneCraftMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const root = marker.current?.closest("section");
      if (!root) return;
      const q = gsap.utils.selector(root);
      const test = document.documentElement.hasAttribute("data-test");

      if (reduced) {
        gsap.set(q(".craft__paper"), { clearProps: "--ct,--cr,--cb,--cl" });
        gsap.set(q(".craft__name"), { clearProps: "--nr" });
        gsap.set(q(".craft__rule, .craft__head, .craft__band, .craft__groups, .craft__num, .craft__item, .craft__used"), { clearProps: "all" });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (ctx) => {
        const desktop = Boolean(ctx.conditions?.desktop);
        const rule = q(".craft__rule")[0] as HTMLElement;
        const kicker = q(".craft__kicker")[0] as HTMLElement;
        const groupsEl = q(".craft__groups")[0] as HTMLElement;
        const groups = q(".craft__group") as HTMLElement[];
        const paper = q(".craft__paper");

        root.classList.add("is-overlap");

        // ---- layout reads (offset chains ignore transforms) ----
        const W = () => root.clientWidth;
        const H = () => root.clientHeight;
        const layoutPos = (el: HTMLElement, stop: Element) => {
          let x = 0;
          let y = 0;
          let e: HTMLElement | null = el;
          while (e && e !== stop) {
            x += e.offsetLeft;
            y += e.offsetTop;
            e = e.offsetParent as HTMLElement | null;
          }
          return { x, y, h: el.offsetHeight };
        };
        const uni = document.querySelector<HTMLElement>("#universe");
        const uniKicker = uni?.querySelector<HTMLElement>(".uni__kicker");
        const uniCaret = uni?.querySelector<HTMLElement>(".uni__caret");
        const caretH = () => (uniCaret?.offsetHeight || innerHeight * (desktop ? 0.042 : 0.0259));
        // Scene 03 ends on a caret centred on its kicker (x = kicker left + 1.5)
        const startC = () => {
          const k = uni && uniKicker ? layoutPos(uniKicker, uni) : layoutPos(kicker, root);
          return { x: k.x + 1.5, y: k.y + k.h / 2 };
        };
        const ruleX = () => startC().x - 1.5;
        const pct = (v: number, of: number) => `${(v / of) * 100}%`;
        // desktop end: the caret parks under the first column's last group
        const parkY = () => Math.min(layoutPos(groupsEl, root).y + groupsEl.offsetHeight + 28, H() - caretH() - 20);

        // Desktop: live only while pinned (Scene 06 covers the last pixel and everything after;
        // visible after its pin, the section would score a layout shift on release).
        // Mobile (no pin): live from the exact start pixel on.
        const sync = (self: ScrollTrigger) => root.classList.toggle("is-live", desktop ? self.isActive : self.scroll() >= self.start);
        // Shared caret state for Scene 06 (CSS variables, read only there): where this scene's
        // caret parks at the end, relative to the section.
        const publish = () => {
          root.style.setProperty("--craft-end-x", `${ruleX()}px`);
          root.style.setProperty("--craft-end-y", `${parkY()}px`);
          root.style.setProperty("--craft-end-h", `${caretH()}px`);
        };

        // Mobile (no pin): ScrollTrigger fires no callback when the scroll lands exactly on the
        // start pixel, where Scene 03 has just hidden; a passive listener keeps is-live exact.
        const watchStart = (st: ScrollTrigger) => {
          const onScroll = () => sync(st);
          window.addEventListener("scroll", onScroll, { passive: true });
          return () => {
            window.removeEventListener("scroll", onScroll);
            root.classList.remove("is-overlap", "is-live");
          };
        };

        // ---- the opening (shared by both branches; t = [stretch, wipe, ink, head] start/length) ----
        type Beat = [number, number];
        const opening = (tl: gsap.core.Timeline, t: { stretch: Beat; wipe: Beat; ink: Beat; head: Beat }) => {
          tl.fromTo(rule, { x: ruleX, y: () => startC().y - caretH() / 2, height: caretH, autoAlpha: 1, backgroundColor: "#d5ff5f", boxShadow: "0 0 18px rgb(213 255 95 / 0.45)" }, { y: 0, height: H, duration: t.stretch[1], ease: EASE.inOut }, t.stretch[0])
            .fromTo(paper, { "--ct": "0%", "--cb": "0%", "--cl": () => pct(ruleX(), W()), "--cr": () => pct(W() - ruleX(), W()) }, { "--cl": "0%", "--cr": "0%", duration: t.wipe[1], ease: "power2.inOut" }, t.wipe[0])
            .to(rule, { backgroundColor: "#101114", boxShadow: "0 0 0px rgb(213 255 95 / 0)", duration: t.ink[1] }, t.ink[0])
            .fromTo(q(".craft__head"), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: t.head[1], ease: "power2.out" }, t.head[0]);
        };
        // one group's reveal: the selection block draws the name in, then items and proof
        const reveal = (tl: gsap.core.Timeline, g: HTMLElement, t: number, d: number) => {
          tl.fromTo(g.querySelector(".craft__num"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: d * 0.3 }, t)
            .fromTo(g.querySelector(".craft__name"), { "--nr": "100%" }, { "--nr": "0%", duration: d * 0.35, ease: EASE.inOut }, t)
            .fromTo(g.querySelectorAll(".craft__item"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: d * 0.3, stagger: d * 0.05, ease: "power2.out" }, t + d * 0.2)
            .fromTo(g.querySelector(".craft__used"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: d * 0.3 }, t + d * 0.55);
        };

        if (desktop) {
          const tl = gsap.timeline({
            defaults: { ease: EASE.none },
            scrollTrigger: {
              id: "scene-craft",
              trigger: root,
              // 1 px early: Scene 03 is still pinned on its last pixel, so this scene is never
              // visible unpinned (a visible box at pin engagement scores CLS 1.0)
              start: "top top+=1",
              end: () => "+=" + window.innerHeight * LENGTH.craft.desktop,
              pin: true,
              scrub: test ? true : SCRUB,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onToggle: sync,
              onRefresh: (self) => {
                sync(self);
                publish();
              },
              onUpdate: sync,
            },
          });
          opening(tl, { stretch: [0, 0.08], wipe: [0.06, 0.1], ink: [0.07, 0.04], head: [0.13, 0.06] });
          // the names drift slowly behind the grid (the only motion during the holds)
          tl.fromTo(q(".craft__band--a"), { xPercent: 0 }, { xPercent: -12, duration: 1 }, 0)
            .fromTo(q(".craft__band--b"), { xPercent: 0 }, { xPercent: 10, duration: 1 }, 0);
          // 0.20–0.86: four steps of two groups; revealed groups stay
          groups.forEach((g, i) => reveal(tl, g, 0.2 + Math.floor(i / 2) * 0.165 + (i % 2) * 0.035, 0.12));
          // 0.88–0.96: the rule shrinks back to a caret, parked under the grid
          tl.to(rule, { height: caretH, y: parkY, duration: 0.08, ease: EASE.inOut }, 0.88);
          return () => {
            root.classList.remove("is-overlap", "is-live");
            ["--craft-end-x", "--craft-end-y", "--craft-end-h"].forEach((v) => root.style.removeProperty(v));
          };
        }

        // mobile: opening scrubbed over the first 0.6 vp (no pin), then one trigger per group
        const intro = gsap.timeline({
          defaults: { ease: EASE.none },
          scrollTrigger: {
            id: "scene-craft",
            trigger: root,
            start: "top top",
            end: () => "+=" + window.innerHeight * LENGTH.craft.mobile,
            scrub: test ? true : SCRUB,
            invalidateOnRefresh: true,
            onToggle: sync,
            onRefresh: sync,
            onUpdate: sync,
          },
        });
        opening(intro, { stretch: [0, 0.25], wipe: [0.15, 0.4], ink: [0.2, 0.15], head: [0.4, 0.3] });
        // the group list waits for the paper (its chips are PAPER text, invisible on VOID)
        intro.fromTo(groupsEl, { opacity: 0 }, { opacity: 1, duration: 0.1 }, 0.5);
        intro.set({}, {}, 1); // the opening fills the first 0.4 vp exactly
        // Start state set directly (reverted with the context): unrevealed items showed at full
        // opacity at load, because fromTo tweens that start later in a scrubbed timeline were not
        // rendered at 0.
        gsap.set(q(".craft__num, .craft__item, .craft__used"), { opacity: 0, y: 8 });
        gsap.set(q(".craft__name"), { "--nr": "100%" });
        groups.forEach((g) => {
          const t = gsap.timeline({
            defaults: { ease: EASE.none },
            scrollTrigger: { trigger: g, start: "clamp(top 92%)", end: "clamp(top 62%)", scrub: test ? true : SCRUB, invalidateOnRefresh: true },
          });
          reveal(t, g, 0, 1);
        });
        return watchStart(intro.scrollTrigger!);
      });
    },
    { dependencies: [reduced], revertOnUpdate: true },
  );

  return <span ref={marker} hidden />;
}
