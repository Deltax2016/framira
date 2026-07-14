"use client";

import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Web fonts (Zain is much taller than the fallback) shift layout after
// ScrollTrigger measures — recalc trigger positions once fonts are in.
if (typeof window !== "undefined") {
  document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {});
}

export { gsap, ScrollTrigger };

/**
 * Scoped GSAP setup: runs `fn` inside a gsap.context bound to `scope`,
 * only when the user allows motion. Cleans up on unmount.
 */
export function useGsap(
  scope: RefObject<HTMLElement | null>,
  fn: (ctx: { el: HTMLElement }) => void,
  deps: unknown[] = []
) {
  const fnRef = useRef(fn);
  fnRef.current = fn;

  useEffect(() => {
    const el = scope.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => fnRef.current({ el }), el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
