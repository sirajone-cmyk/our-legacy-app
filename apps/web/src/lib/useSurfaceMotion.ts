import { useEffect, useRef } from "react";

const surfaces = ".legacy-mission-button, .legacy-browse-button, .book-card, .library-featured, .library-continue-card, .library-cat-pill";
const properties = ["--surface-x", "--surface-y", "--surface-rx", "--surface-ry", "--surface-drift"];

/** One delegated listener set per screen; only the active surface receives frame updates. */
export function useSurfaceMotion() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const enabled = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let active: HTMLElement | null = null;
    let bounds: DOMRect | null = null;
    let frame = 0;
    let point = { x: 0, y: 0 };

    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      active?.removeAttribute("data-surface-active");
      properties.forEach((name) => active?.style.removeProperty(name));
      active = null;
      bounds = null;
    }

    function paint() {
      frame = 0;
      if (!active || !enabled.matches || document.hidden) return;
      if (!active.isConnected) { reset(); return; }
      // Cache geometry until entry, scrolling or resizing invalidates it.
      bounds ??= active.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (point.x - bounds.left) / Math.max(1, bounds.width)));
      const y = Math.max(0, Math.min(1, (point.y - bounds.top) / Math.max(1, bounds.height)));
      active.style.setProperty("--surface-x", `${x * 100}%`);
      active.style.setProperty("--surface-y", `${y * 100}%`);
      active.style.setProperty("--surface-rx", `${(.5 - y) * 2.2}deg`);
      active.style.setProperty("--surface-ry", `${(x - .5) * 2.5}deg`);
      active.style.setProperty("--surface-drift", `${(x - .5) * 2}px`);
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !enabled.matches || document.hidden) return;
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>(surfaces) : null;
      if (!target || !root!.contains(target) || target.matches(":disabled, [aria-disabled='true']")) return;
      if (target !== active) {
        reset();
        active = target;
        active.setAttribute("data-surface-active", "");
      }
      point = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(paint);
    }

    function leave(event: PointerEvent) {
      if (!(event.relatedTarget instanceof Node) || !active?.contains(event.relatedTarget)) reset();
    }
    function invalidate() { bounds = null; }

    // The occasional invitation is opacity-only and runs only while visible and eligible.
    const invitation = root.querySelector<HTMLElement>(".legacy-mission-button");
    let inView = false;
    function updateAttention() {
      invitation?.toggleAttribute("data-mission-attention", inView && enabled.matches && !document.hidden);
      if (!enabled.matches || document.hidden) reset();
    }
    const observer = invitation ? new IntersectionObserver(([entry]) => {
      inView = !!entry && entry.isIntersecting && entry.intersectionRatio >= .7;
      updateAttention();
    }, { threshold: [0, .7] }) : null;
    if (invitation) observer?.observe(invitation);

    root.addEventListener("pointerover", move, { passive: true });
    root.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerout", leave, { passive: true });
    root.addEventListener("pointercancel", reset, { passive: true });
    window.addEventListener("scroll", invalidate, { passive: true, capture: true });
    window.addEventListener("resize", invalidate, { passive: true });
    document.addEventListener("visibilitychange", updateAttention);
    enabled.addEventListener("change", updateAttention);
    return () => {
      reset();
      observer?.disconnect();
      invitation?.removeAttribute("data-mission-attention");
      root.removeEventListener("pointerover", move);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerout", leave);
      root.removeEventListener("pointercancel", reset);
      window.removeEventListener("scroll", invalidate, true);
      window.removeEventListener("resize", invalidate);
      document.removeEventListener("visibilitychange", updateAttention);
      enabled.removeEventListener("change", updateAttention);
    };
  }, []);

  return rootRef;
}
