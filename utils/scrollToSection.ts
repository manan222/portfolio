import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

import { getScrollY, shouldUseNativeScroll } from "./device";

gsap.registerPlugin(ScrollToPlugin);

const DEFAULT_OFFSET = 104;

let activeTween: gsap.core.Tween | null = null;
let activeOnInterrupt: (() => void) | undefined;
let nativeScrollTimer: number | null = null;

function getScrollPadding() {
  if (typeof window === "undefined") return DEFAULT_OFFSET;
  const raw = getComputedStyle(document.documentElement).scrollPaddingTop;
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : DEFAULT_OFFSET;
}

function getSectionTop(section: HTMLElement) {
  return section.getBoundingClientRect().top + getScrollY();
}

function highlightSection(section: HTMLElement) {
  section.classList.remove("section-nav-highlight");
  void section.offsetWidth;
  section.classList.add("section-nav-highlight");
  window.setTimeout(() => {
    section.classList.remove("section-nav-highlight");
  }, 1600);
}

export type ScrollToSectionOptions = {
  reducedMotion?: boolean;
  duration?: number;
  offset?: number;
  highlight?: boolean;
  onComplete?: () => void;
  onInterrupt?: () => void;
};

function clearActiveScroll(callInterrupt = true) {
  if (activeTween) {
    activeTween.kill();
    activeTween = null;
  }
  if (nativeScrollTimer != null) {
    window.clearTimeout(nativeScrollTimer);
    nativeScrollTimer = null;
  }
  if (callInterrupt) {
    const previousInterrupt = activeOnInterrupt;
    activeOnInterrupt = undefined;
    previousInterrupt?.();
  } else {
    activeOnInterrupt = undefined;
  }
}

/**
 * Native scroll that works on iOS Safari (html + body + window).
 * GSAP ScrollTo + autoKill often fails with iOS rubber-banding.
 */
function nativeScrollTo(top: number, smooth: boolean, onComplete?: () => void) {
  const clamped = Math.max(0, top);

  try {
    window.scrollTo({
      top: clamped,
      behavior: smooth ? "smooth" : "auto",
    });
  } catch {
    window.scrollTo(0, clamped);
  }

  // Legacy WebKit / iOS fallbacks
  document.documentElement.scrollTop = clamped;
  document.body.scrollTop = clamped;

  const settleMs = smooth ? Math.min(1200, 400 + Math.abs(getScrollY() - clamped) * 0.4) : 0;
  nativeScrollTimer = window.setTimeout(() => {
    nativeScrollTimer = null;
    // Hard snap if smooth scroll stalled (common on iOS)
    if (Math.abs(getScrollY() - clamped) > 8) {
      window.scrollTo(0, clamped);
      document.documentElement.scrollTop = clamped;
      document.body.scrollTop = clamped;
    }
    activeOnInterrupt = undefined;
    onComplete?.();
  }, settleMs);
}

function animateScrollTo(top: number, options: ScrollToSectionOptions = {}) {
  clearActiveScroll(true);
  activeOnInterrupt = options.onInterrupt;

  const useNative =
    options.reducedMotion || shouldUseNativeScroll();

  if (useNative) {
    nativeScrollTo(top, !options.reducedMotion, options.onComplete);
    return;
  }

  activeTween = gsap.to(window, {
    duration: options.duration ?? 0.85,
    ease: "power2.inOut",
    overwrite: true,
    scrollTo: {
      y: top,
      autoKill: false,
    },
    onComplete: () => {
      activeTween = null;
      activeOnInterrupt = undefined;
      options.onComplete?.();
    },
  });
}

export function scrollToSection(
  id: string,
  options: ScrollToSectionOptions = {}
) {
  const section = document.getElementById(id);
  if (!section) return false;

  const offsetY = getScrollPadding() + (options.offset ?? 0);
  const top = Math.max(0, getSectionTop(section) - offsetY);

  if (options.highlight) highlightSection(section);
  animateScrollTo(top, options);
  return true;
}

export function scrollToTop(options: ScrollToSectionOptions = {}) {
  // Always prefer a decisive jump to 0 on mobile / iOS
  animateScrollTo(0, {
    ...options,
    reducedMotion: options.reducedMotion || shouldUseNativeScroll(),
    duration: options.duration ?? 0.55,
  });
  return true;
}

export function getSectionIdFromScroll(offset = 120, ids: string[]) {
  const scrollPos = getScrollY() + offset;
  let current = ids[0] ?? "home";

  for (const id of ids) {
    const section = document.getElementById(id);
    if (!section) continue;
    if (getSectionTop(section) <= scrollPos + 1) current = id;
  }

  const nearBottom =
    window.innerHeight + getScrollY() >=
    document.documentElement.scrollHeight - 48;

  if (nearBottom) {
    current = ids[ids.length - 1] ?? current;
  }

  return current;
}
