import { useEffect } from "react";

/* Standard animation: fade in + rise 32px, smooth ease-out, once only */
export const standardReveal = {
  origin: "bottom",
  distance: "32px",
  duration: 700,
  delay: 0,
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  opacity: 0,
  scale: 1,
  viewFactor: 0.15, // reveal when 15% of the element is visible
  reset: false,     // animate once
  cleanup: true,    // remove ScrollReveal's inline styles when done
};

/**
 * useScrollReveal(ref, options)
 *  - ref:     ref on the element (or container) to animate
 *  - options: any ScrollReveal option, plus:
 *      selector: reveal matching children instead (e.g. ".card")
 *      interval: ms between each child (stagger)
 */
export function useScrollReveal(ref, { selector, ...options } = {}) {
  useEffect(() => {
    const root = ref.current;
    if (!root || typeof window === "undefined") return undefined;

    // ScrollReveal doesn't check this itself
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let sr;
    let cancelled = false;
    const targets = selector ? root.querySelectorAll(selector) : root;

    // Imported inside the effect so it never runs on the server (SSR-safe)
    import("scrollreveal").then(({ default: ScrollReveal }) => {
      if (cancelled) return;
      sr = ScrollReveal();
      sr.reveal(targets, { ...standardReveal, ...options });
    });

    return () => {
      cancelled = true;
      if (sr) sr.clean(targets);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}