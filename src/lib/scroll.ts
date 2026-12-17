import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);

export interface SmoothScrollOptions {
  /** Pixels to offset above the target (e.g., to clear fixed headers) */
  offsetY?: number;
  /** Override auto-calculated duration in seconds */
  duration?: number;
  /** GSAP easing curve */
  ease?: string;
  /** Callback after scroll animation finishes */
  onComplete?: () => void;
}

/**
 * Smoothly animates window scroll to a selector, element, or numeric Y coordinate
 * using GSAP ScrollToPlugin with distance-scaled duration and user-interrupt (autoKill).
 */
export function smoothScrollTo(
  target: string | number | HTMLElement,
  options: SmoothScrollOptions = {}
) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let targetY: number | string | HTMLElement = target;
  let defaultOffsetY = 20;

  if (target === "#hero" || target === 0) {
    targetY = 0;
    defaultOffsetY = 0;
  } else if (target === "#story") {
    // Desktop StoryScroller pins at "top top"; mobile benefits from navbar clearance
    defaultOffsetY = window.innerWidth >= 1024 ? 0 : 76;
  }

  const offsetY = options.offsetY ?? defaultOffsetY;

  // Estimate pixel distance to scale duration naturally (snappy short hops, buttery long glides)
  let computedDuration = options.duration;
  if (computedDuration === undefined) {
    let destinationY = 0;
    if (typeof targetY === "number") {
      destinationY = targetY;
    } else {
      const el =
        typeof targetY === "string" ? document.querySelector(targetY) : targetY;
      if (!el) return;
      destinationY = el.getBoundingClientRect().top + window.scrollY - offsetY;
    }

    const distance = Math.abs(destinationY - window.scrollY);
    // Clamp between 0.65s and 1.35s for natural momentum
    computedDuration = Math.min(1.35, Math.max(0.65, distance / 1800));
  }

  // Cancel any in-flight scroll tween so rapid clicks redirect smoothly
  gsap.killTweensOf(window, "scrollTo");

  gsap.to(window, {
    duration: prefersReducedMotion ? 0 : computedDuration,
    ease: options.ease ?? "power3.inOut",
    scrollTo: {
      y: targetY,
      offsetY: typeof targetY === "number" ? 0 : offsetY,
      autoKill: true,
    },
    onComplete: () => {
      ScrollTrigger.update();
      options.onComplete?.();
    },
  });
}
