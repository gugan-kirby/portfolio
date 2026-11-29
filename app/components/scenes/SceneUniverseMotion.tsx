"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, setupGsap, useGSAP } from "@/lib/gsap";
import { EASE, MQ, SCRUB } from "@/lib/motion";
import { LENGTH } from "@/lib/scenes";
import { useReducedMotion } from "@/lib/use-motion";

setupGsap();

// Timeline map (progress 0–1): entry 0–ENTRY, one slice per chapter, exit EXIT–1.
const ENTRY = 0.1;
const EXIT = 0.9;
const IN = 0.3; // share of a slice used to bring a chapter in
const OUT = 0.25; // share of a slice used to take it out (the rest is the readable hold)

/**
 * Owns every animation in Scene 03. Renders nothing visible.
 * Handover in: the section overlaps Scene 02's last viewport (`is-overlap`) and stays hidden
 * until its own pin starts (`is-live`). Its first frame is Scene 02's end caret, read from
 * Scene 02's layout (read only): kicker left + 1.5 px, kicker centre − 24 px (Scene 02's copy
 * ends 24 px up). Handover out: it ends on a caret centred on its own kicker.
 */
export function SceneUniverseMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const root = marker.current?.closest("section");
      if (!root) return;
      const q = gsap.utils.selector(root);
      const test = document.documentElement.hasAttribute("data-test");
      const chapters = q(".uni__ch") as HTMLElement[];
      const N = chapters.length;
      const slice = (EXIT - ENTRY) / N;
      // a chapter starts coming in while the previous one is halfway out (no empty frame)
      const start = (i: number) => (i === 0 ? ENTRY - 0.06 : ENTRY + i * slice - slice * OUT * 0.5);
      const hold = (i: number) => ENTRY + i * slice + slice * (IN + (1 - IN - OUT) / 2);

      if (reduced) {
        gsap.set(q(".uni__window, .uni__body"), { clearProps: "--ct,--cr,--cb,--cl,--crad,--bc" });
        gsap.set(q(".uni__head, .uni__ch, .uni__visual, .rise__i, .uni__body, .uni__caret"), { clearProps: "all" });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (ctx) => {
        const desktop = Boolean(ctx.conditions?.desktop);
        const len = desktop ? LENGTH.universe.desktop : LENGTH.universe.mobile;
        const caret = q(".uni__caret")[0] as HTMLElement;
        const kicker = q(".uni__kicker")[0] as HTMLElement;
        const head = q(".uni__head")[0] as HTMLElement;
        const count = q(".uni__count-cur")[0] as HTMLElement;
        const win = q(".uni__window");

        root.classList.add("is-overlap");

        // ---- layout reads (offset chains ignore transforms; re-read on every refresh) ----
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
        const awk = document.querySelector<HTMLElement>("#awakening");
        const awkKicker = awk?.querySelector<HTMLElement>(".awk__kicker");
        const awkCaret = awk?.querySelector<HTMLElement>(".awk__caret");
        const caretH = () => (awkCaret ? awkCaret.offsetHeight * 0.07 : innerHeight * (desktop ? 0.042 : 0.0259));
        // caret centres, relative to the section
        const startC = () => {
          if (awk && awkKicker) {
            const k = layoutPos(awkKicker, awk);
            return { x: k.x + 1.5, y: k.y + k.h / 2 - 24 };
          }
          return endC();
        };
        const endC = () => {
          const k = layoutPos(kicker, root);
          return { x: k.x + 1.5, y: k.y + k.h / 2 };
        };
        const at = (c: () => { x: number; y: number }) => ({
          x: () => c().x - 1.5,
          y: () => c().y - caretH() / 2,
        });
        // the background window is clip-path: inset(var(--ct) var(--cr) var(--cb) var(--cl) round var(--crad))
        const slit = (c: () => { x: number; y: number }) => ({
          "--ct": () => `${((c().y - caretH() / 2) / H()) * 100}%`,
          "--cr": () => `${((W() - c().x - 1.5) / W()) * 100}%`,
          "--cb": () => `${((H() - c().y - caretH() / 2) / H()) * 100}%`,
          "--cl": () => `${((c().x - 1.5) / W()) * 100}%`,
          "--crad": "2px",
        });
        const open = { "--ct": "0%", "--cr": "0%", "--cb": "0%", "--cl": "0%", "--crad": "0px" };

        let active = -1;
        const setActive = (p: number) => {
          let i = 0;
          for (let k = 1; k < N; k++) if (p >= start(k)) i = k;
          if (i === active) return;
          active = i;
          count.textContent = String(i + 1).padStart(2, "0");
          chapters.forEach((ch, k) => ch.toggleAttribute("data-active", k === i));
        };
        const sync = (self: ScrollTrigger) => {
          // Live only while pinned: visible outside its pin, the section scores a layout shift
          // when the pin releases (seen on Scene 02). Scene 04's first frame is the same caret.
          const live = self.isActive;
          root.classList.toggle("is-live", live);
          setActive(self.progress);
        };
        root.style.setProperty("--uni-caret-h", `${caretH()}px`);

        const tl = gsap.timeline({
          defaults: { ease: EASE.none },
          scrollTrigger: {
            id: "scene-universe",
            trigger: root,
            start: "top top",
            end: () => "+=" + window.innerHeight * len,
            pin: true,
            scrub: test ? true : SCRUB,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefreshInit: () => root.style.setProperty("--uni-caret-h", `${caretH()}px`),
            onToggle: sync,
            onRefresh: sync,
            onUpdate: sync,
            onLeave: () => caret.classList.add("is-blinking"),
            onEnterBack: () => caret.classList.remove("is-blinking"),
            // desktop: settle on a chapter's readable hold (directional, cancelled by any new scroll)
            snap:
              desktop && !test
                ? { snapTo: [...chapters.map((_, i) => hold(i))], directional: true, delay: 0.15, duration: { min: 0.2, max: 0.6 }, ease: "power2.inOut", inertia: false }
                : undefined,
          },
        });

        // ---- 0–ENTRY: Scene 02's caret opens the window onto the dot grid ----
        tl.fromTo(caret, { ...at(startC), autoAlpha: 1 }, { ...at(endC), duration: 0.035, ease: EASE.inOut }, 0)
          .fromTo(win, slit(startC), { ...slit(endC), duration: 0.035, ease: EASE.inOut }, 0)
          .to(win, { ...open, duration: 0.05, ease: "power2.inOut" }, 0.035)
          .to(caret, { autoAlpha: 0, duration: 0.02 }, 0.05)
          .fromTo(head, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.04, ease: "power2.out" }, 0.04);

        // ---- chapters: in from depth, readable hold, out up and back ----
        chapters.forEach((ch, i) => {
          const s = start(i);
          const inDur = i === 0 ? 0.06 : slice * IN;
          const vis = ch.querySelector(".uni__visual");
          const rises = ch.querySelectorAll(".rise__i");
          const body = ch.querySelector(".uni__body");
          tl.set(ch, { opacity: 0, pointerEvents: "none" }, 0)
            .set(ch, { opacity: 1, pointerEvents: "auto" }, s)
            .fromTo(vis, { yPercent: desktop ? 18 : 10, scale: 0.92, opacity: 0 }, { yPercent: 0, scale: 1, opacity: 1, duration: inDur, ease: "power2.out" }, s)
            .fromTo(rises, { yPercent: 120 }, { yPercent: 0, duration: inDur * 0.7, stagger: inDur * 0.15, ease: "power2.out" }, s + inDur * 0.15)
            .fromTo(body, { "--bc": "110%" }, { "--bc": "0%", duration: inDur * 0.6, ease: "power2.out" }, s + inDur * 0.4);
          const o = i === N - 1 ? EXIT : ENTRY + (i + 1) * slice - slice * OUT;
          const oDur = i === N - 1 ? 0.04 : slice * OUT;
          tl.to(vis, { yPercent: desktop ? -14 : -8, scale: 0.94, opacity: 0, duration: oDur, ease: "power2.in" }, o)
            .to(rises, { yPercent: -120, duration: oDur * 0.7, stagger: oDur * 0.1, ease: "power2.in" }, o)
            .to(body, { "--bc": "110%", duration: oDur * 0.7, ease: "power2.in" }, o)
            .set(ch, { opacity: 0, pointerEvents: "none" }, o + oDur);
        });

        // ---- EXIT–1: the head leaves; the window closes into a caret on the kicker ----
        tl.fromTo(head, { opacity: 1 }, { opacity: 0, duration: 0.03, immediateRender: false }, EXIT + 0.02)
          .to(win, { ...slit(endC), duration: 0.06, ease: "power3.in" }, EXIT + 0.03)
          .set(caret, { ...at(endC) }, 0.97)
          .to(caret, { autoAlpha: 1, duration: 0.02 }, 0.97)
          .to(win, { autoAlpha: 0, duration: 0.02 }, 0.98);

        // Keyboard: focusing anything in a chapter scrolls to that chapter's hold, so focus
        // never sits on a chapter that is not on screen.
        const onFocus = (e: FocusEvent) => {
          const ch = (e.target as HTMLElement).closest<HTMLElement>(".uni__ch");
          const st = tl.scrollTrigger;
          if (!ch || !st) return;
          const i = chapters.indexOf(ch);
          const y = st.start + (st.end - st.start) * hold(i);
          if (Math.abs(window.scrollY - y) > 2) window.scrollTo(0, y);
        };
        root.addEventListener("focusin", onFocus);

        return () => {
          root.removeEventListener("focusin", onFocus);
          root.classList.remove("is-overlap", "is-live");
          root.style.removeProperty("--uni-caret-h");
          caret.classList.remove("is-blinking");
          chapters.forEach((ch) => ch.removeAttribute("data-active"));
          active = -1;
        };
      });
    },
    { dependencies: [reduced], revertOnUpdate: true },
  );

  return <span ref={marker} hidden />;
}
