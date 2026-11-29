"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, setupGsap, useGSAP } from "@/lib/gsap";
import { EASE, MQ, SCRUB } from "@/lib/motion";
import { LENGTH } from "@/lib/scenes";
import { useReducedMotion } from "@/lib/use-motion";

setupGsap();

/**
 * Owns every animation in Scene 06. Renders nothing visible. The links are never animated.
 * Desktop: overlaps Scene 04's last frame (PAPER + its parked caret, published by Scene 04 as
 * CSS variables), pins 1 px early like Scene 04, and a VOID curtain rises from the bottom; the
 * caret turns lime as the curtain passes it and travels to the end of the email, where it
 * blinks. Mobile: no pin or overlap; the heading and invitation reveal as they scroll in.
 */
export function SceneConnectionMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const root = marker.current?.closest("section");
      if (!root) return;
      const q = gsap.utils.selector(root);
      const test = document.documentElement.hasAttribute("data-test");
      const text = q(".con__kicker, .rise__i, .con__invite");
      // the links' one scroll motion: a small lift, never opacity, so they work at every frame
      const links = q(".con__actions > *, .con__profiles li");

      if (reduced) {
        gsap.set(q(".con__curtain, .con__content, .con__foot"), { clearProps: "--ct" });
        gsap.set([...text, ...links, ...q(".con__caret, .con__scrim, .con__plate")], { clearProps: "all" });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (ctx) => {
        if (!ctx.conditions?.desktop) {
          // mobile: reveal on the way in (scrubbed, so reverse scroll works); links untouched
          gsap.set(q(".con__kicker, .con__invite"), { opacity: 0, y: 12 });
          gsap.set(q(".rise__i"), { yPercent: 120 });
          gsap
            .timeline({
              defaults: { ease: "power2.out" },
              scrollTrigger: { trigger: q(".con__content")[0], start: "clamp(top 88%)", end: "clamp(top 45%)", scrub: test ? true : SCRUB },
            })
            .to(q(".con__kicker"), { opacity: 1, y: 0, duration: 0.3 }, 0)
            .to(q(".rise__i"), { yPercent: 0, duration: 0.45, stagger: 0.15 }, 0.1)
            .to(q(".con__invite"), { opacity: 1, y: 0, duration: 0.35 }, 0.5);
          // links: start state set directly (see Scene 04: later fromTo starts did not render)
          gsap.set(links, { y: 10 });
          gsap.to(links, {
            y: 0,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: { trigger: q(".con__links")[0], start: "clamp(top 95%)", end: "clamp(top 70%)", scrub: test ? true : SCRUB },
          });
          return;
        }

        const caret = q(".con__caret")[0] as HTMLElement;
        const cursor = q(".con__cursor")[0] as HTMLElement;
        const curtain = q(".con__curtain");
        // the content and footer clip to the curtain's edge; inset % is relative to each element's
        // own box, so they get pixel values measured against the section
        const riders = q(".con__content, .con__foot") as HTMLElement[];
        root.classList.add("is-overlap");

        const H = () => root.clientHeight;
        const layoutPos = (el: HTMLElement) => {
          let x = 0;
          let y = 0;
          let e: HTMLElement | null = el;
          while (e && e !== root) {
            x += e.offsetLeft;
            y += e.offsetTop;
            e = e.offsetParent as HTMLElement | null;
          }
          return { x, y, w: el.offsetWidth, h: el.offsetHeight };
        };
        // Scene 04's parked caret (top-left corner + height), or a fallback when it is absent
        const start = () => {
          const craft = document.querySelector<HTMLElement>("#craft");
          const v = (n: string) => parseFloat(craft ? getComputedStyle(craft).getPropertyValue(n) : "");
          const h = v("--craft-end-h");
          // - 1: Scene 04 is pinned 1 px from the top, this scene 2 px
          return Number.isFinite(h) ? { x: v("--craft-end-x"), y: v("--craft-end-y") - 1, h } : { x: 24, y: H() - 70, h: 30 };
        };
        const end = () => {
          const c = layoutPos(cursor);
          return { x: c.x, y: c.y, h: c.h };
        };

        // Live only while pinned (scroll > start): a box that is visible when its pin engages or
        // releases scores a layout shift of ~1.0. The pin engages on the pixel where Scene 04's
        // releases (see start below), so one of the two scenes is always showing. A passive
        // scroll listener keeps the class exact when a jump lands on a pixel without a callback.
        const sync = (self: ScrollTrigger) => {
          root.classList.toggle("is-live", self.scroll() > self.start);
          caret.classList.toggle("is-blinking", self.progress >= 0.7);
        };

        gsap.set(links, { y: 10 });
        const tl = gsap.timeline({
          defaults: { ease: EASE.none },
          scrollTrigger: {
            id: "scene-connection",
            trigger: root,
            // 2 px early: Scene 04 starts 1 px early, so it releases 1 px early too; this pin
            // must engage (start + 1) on that same pixel
            start: "top top+=2",
            end: () => "+=" + window.innerHeight * LENGTH.connection.desktop,
            pin: true,
            pinSpacing: false, // the room is .con__room, 3 px short (see SceneConnection)
            scrub: test ? true : SCRUB,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onToggle: sync,
            onRefresh: sync,
            onUpdate: sync,
          },
        });

        // 0–0.30: the VOID curtain rises out of the bottom; the caret turns lime as it passes
        tl.fromTo(caret, { x: () => start().x, y: () => start().y, height: () => start().h, autoAlpha: 1, backgroundColor: "#101114", boxShadow: "0 0 0px rgb(213 255 95 / 0)" }, { x: () => start().x, duration: 0.001 }, 0)
          .fromTo(curtain, { "--ct": "100%" }, { "--ct": "0%", duration: 0.3, ease: "power2.inOut" }, 0)
          .fromTo(riders, { "--ct": (_i: number, el: HTMLElement) => `${H() - layoutPos(el).y}px` }, { "--ct": (_i: number, el: HTMLElement) => `${-layoutPos(el).y}px`, duration: 0.3, ease: "power2.inOut" }, 0)
          .to(caret, { backgroundColor: "#d5ff5f", boxShadow: "0 0 14px rgb(213 255 95 / 0.45)", duration: 0.02 }, 0.08)
          .fromTo(q(".con__plate"), { scale: 1.08 }, { scale: 1, duration: 1 }, 0)
          // the image fades up out of the dark while the curtain rises
          .fromTo(q(".con__plate"), { opacity: 0.2 }, { opacity: 1, duration: 0.32, ease: "power1.in" }, 0)
          // the scrim darkens the copy side just before the copy arrives
          .fromTo(q(".con__scrim"), { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.2)
          // 0.30–0.50: the invitation (masked lines); the links are already there
          .fromTo(q(".con__kicker"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.05 }, 0.3)
          .fromTo(q(".rise__i"), { yPercent: 120 }, { yPercent: 0, duration: 0.08, stagger: 0.03, ease: "power2.out" }, 0.32)
          .fromTo(q(".con__invite"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.06 }, 0.42)
          // links settle into place (a lift only; they are visible and usable throughout)
          .to(links, { y: 0, duration: 0.06, stagger: 0.012, ease: "power2.out" }, 0.46)
          // 0.55–0.70: the caret travels to the end of the email and waits there (blinks from 0.7)
          .to(caret, { x: () => end().x, y: () => end().y, height: () => end().h, duration: 0.15, ease: EASE.inOut }, 0.55)
          .set({}, {}, 1);

        const onScroll = () => tl.scrollTrigger && sync(tl.scrollTrigger);
        window.addEventListener("scroll", onScroll, { passive: true });

        // Keyboard: focusing a link before the scene has finished jumps to its finished state
        const onFocus = () => {
          const st = tl.scrollTrigger;
          if (st && st.progress < 0.75) window.scrollTo(0, st.end);
        };
        root.addEventListener("focusin", onFocus);
        return () => {
          root.removeEventListener("focusin", onFocus);
          window.removeEventListener("scroll", onScroll);
          root.classList.remove("is-overlap", "is-live");
          caret.classList.remove("is-blinking");
        };
      });
    },
    { dependencies: [reduced], revertOnUpdate: true },
  );

  return <span ref={marker} hidden />;
}
