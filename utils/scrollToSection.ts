import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

const DEFAULT_OFFSET = 104;

let activeTween: gsap.core.Tween | null = null;
let activeOnInterrupt: (() => void) | undefined;

function getScrollPadding() {
  if (typeof window === "undefined") return DEFAULT_OFFSET;
  const raw = getComputedStyle(document.documentElement).scrollPaddingTop;
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : DEFAULT_OFFSET;
}

function getSectionTop(section: HTMLElement) {
  return section.getBoundingClientRect().top + window.scrollY;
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
  /** Instant jump when reduced motion is preferred */
  reducedMotion?: boolean;
  duration?: number;
  /** Extra offset beyond CSS scroll-padding (px). */
  offset?: number;
  highlight?: boolean;
  onComplete?: () => void;
  onInterrupt?: () => void;
};

function animateScrollTo(
  top: number,
  options: ScrollToSectionOptions = {}
) {
  if (activeTween) {
    activeTween.kill();
    activeTween = null;
    const previousInterrupt = activeOnInterrupt;
    activeOnInterrupt = undefined;
    previousInterrupt?.();
  }

  activeOnInterrupt = options.onInterrupt;

  if (options.reducedMotion) {
    window.scrollTo(0, top);
    activeOnInterrupt = undefined;
    options.onComplete?.();
    return;
  }

  activeTween = gsap.to(window, {
    duration: options.duration ?? 0.85,
    ease: "power2.inOut",
    overwrite: true,
    scrollTo: {
      y: top,
      autoKill: true,
    },
    onComplete: () => {
      activeTween = null;
      activeOnInterrupt = undefined;
      options.onComplete?.();
    },
  });
}

/**
 * Navigate to a section with GSAP ScrollToPlugin.
 * A new call kills any in-flight scroll so rapid nav clicks stay reliable.
 */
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

/** Jump to the absolute top of the page (kills any in-flight section scroll). */
export function scrollToTop(options: ScrollToSectionOptions = {}) {
  animateScrollTo(0, options);
  return true;
}

export function getSectionIdFromScroll(offset = 120, ids: string[]) {
  const scrollPos = window.scrollY + offset;
  let current = ids[0] ?? "home";

  for (const id of ids) {
    const section = document.getElementById(id);
    if (!section) continue;
    if (getSectionTop(section) <= scrollPos + 1) current = id;
  }

  const nearBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 48;

  if (nearBottom) {
    current = ids[ids.length - 1] ?? current;
  }

  return current;
}
