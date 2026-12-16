"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

import useMousePosition from "../../hooks/useMousePosition";

/** Soft cursor glow — desktop fine-pointer only (skipped on iPhone / touch). */
export default function MouseSpotlight() {
  const prefersReduced = useReducedMotion();
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useMousePosition((x, y) => {
    const node = spotlightRef.current;
    if (!node) return;
    node.style.transform = `translate3d(${x - 250}px, ${y - 250}px, 0)`;
  }, enabled && !prefersReduced);

  if (prefersReduced || !enabled) return null;

  return (
    <div
      ref={spotlightRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[500px] w-[500px] rounded-full will-change-transform lg:block"
      style={{
        background:
          "radial-gradient(circle, rgba(99,102,241,.16) 0%, rgba(99,102,241,.06) 35%, transparent 75%)",
        transform: "translate3d(-9999px, -9999px, 0)",
        contain: "strict",
      }}
    />
  );
}
