"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

import useMobileLite from "../../hooks/useMobileLite";

const desktopBlobs = [
  {
    size: "h-[450px] w-[450px]",
    color: "from-indigo-600/35 to-blue-500/5",
    position: "-top-20 -left-24",
    className: "aurora-blob aurora-blob-a",
  },
  {
    size: "h-[380px] w-[380px]",
    color: "from-violet-600/30 to-fuchsia-500/5",
    position: "top-32 right-0",
    className: "aurora-blob aurora-blob-b",
  },
  {
    size: "h-[320px] w-[320px]",
    color: "from-cyan-500/25 to-indigo-500/5",
    position: "bottom-0 left-1/3",
    className: "aurora-blob aurora-blob-c",
  },
];

/** CSS-driven ambient glow — lighter on mobile for iPhone GPU. */
export default function AuroraBackground() {
  const prefersReduced = useReducedMotion();
  const mobileLite = useMobileLite();
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || prefersReduced || mobileLite) return;

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "80px", threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReduced, mobileLite]);

  return (
    <div
      ref={rootRef}
      className={`absolute inset-0 overflow-hidden ${
        active && !prefersReduced && !mobileLite
          ? "aurora-active"
          : "aurora-paused"
      }`}
      aria-hidden
    >
      <div className="absolute inset-0 bg-[#050816]" />

      {/* Static / light mobile aurora — no huge animated blurs */}
      {mobileLite || prefersReduced ? (
        <>
          <div className="absolute -left-16 -top-10 h-56 w-56 rounded-full bg-indigo-600/25 blur-3xl" />
          <div className="absolute -right-10 top-24 h-48 w-48 rounded-full bg-cyan-500/15 blur-3xl" />
        </>
      ) : (
        <>
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
            }}
          />

          {desktopBlobs.map((blob, index) => (
            <div
              key={index}
              className={`absolute ${blob.position} ${blob.size} rounded-full bg-gradient-to-br ${blob.color} blur-[120px] ${blob.className}`}
            />
          ))}

          <div className="aurora-beam absolute left-1/2 top-0 h-[1000px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-b from-indigo-500/10 via-violet-500/5 to-transparent blur-[160px]" />
        </>
      )}

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050816] to-transparent" />
    </div>
  );
}
