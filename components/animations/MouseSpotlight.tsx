"use client";

import { useRef } from "react";
import { useReducedMotion } from "framer-motion";

import useMousePosition from "../../hooks/useMousePosition";

/** Soft cursor glow — CSS transform only, no React state churn. */
export default function MouseSpotlight() {
  const prefersReduced = useReducedMotion();
  const spotlightRef = useRef<HTMLDivElement>(null);

  useMousePosition((x, y) => {
    const node = spotlightRef.current;
    if (!node) return;
    node.style.transform = `translate3d(${x - 250}px, ${y - 250}px, 0)`;
  }, !prefersReduced);

  if (prefersReduced) return null;

  return (
    <div
      ref={spotlightRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 h-[500px] w-[500px] rounded-full will-change-transform"
      style={{
        background:
          "radial-gradient(circle, rgba(99,102,241,.16) 0%, rgba(99,102,241,.06) 35%, transparent 75%)",
        filter: "blur(40px)",
        transform: "translate3d(-9999px, -9999px, 0)",
        contain: "strict",
      }}
    />
  );
}
