"use client";
import { useSyncExternalStore } from "react";
import { MOTION_STORAGE_KEY, type MotionPref } from "./motion";

const EVENT = "motionchange";
const query = () => window.matchMedia("(prefers-reduced-motion: reduce)");

function resolve(pref: MotionPref) {
  return pref === "reduce" || (pref === "auto" && query().matches);
}

function read(): MotionPref {
  const v = document.documentElement.getAttribute("data-motion");
  return v === "reduce" || v === "full" ? v : "auto";
}

/** Persist the visitor's choice and update the html attributes CSS reads. */
export function setMotionPref(pref: MotionPref) {
  const d = document.documentElement;
  d.setAttribute("data-motion", pref);
  d.setAttribute("data-reduced", resolve(pref) ? "true" : "false");
  try {
    localStorage.setItem(MOTION_STORAGE_KEY, pref);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  const mq = query();
  const onSystem = () => setMotionPref(read()); // re-resolve "auto" when the OS setting flips
  window.addEventListener(EVENT, cb);
  mq.addEventListener("change", onSystem);
  return () => {
    window.removeEventListener(EVENT, cb);
    mq.removeEventListener("change", onSystem);
  };
}

/** The stored choice: auto | reduce | full. */
export function useMotionPref(): MotionPref {
  return useSyncExternalStore(subscribe, read, () => "auto");
}

/** The resolved answer: should motion be reduced right now? Server snapshot = reduced (static). */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.getAttribute("data-reduced") === "true",
    () => true,
  );
}
