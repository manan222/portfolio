"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const blobs = [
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

/** CSS-driven ambient glow — paused when offscreen / reduced motion. */
export default function AuroraBackground() {
  const prefersReduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || prefersReduced) return;

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "80px", threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReduced]);

  return (
    <div
      ref={rootRef}
      className={`absolute inset-0 overflow-hidden ${active && !prefersReduced ? "aurora-active" : "aurora-paused"}`}
      aria-hidden
    >
      <div className="absolute inset-0 bg-[#050816]" />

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

      {blobs.map((blob, index) => (
        <div
          key={index}
          className={`absolute ${blob.position} ${blob.size} rounded-full bg-gradient-to-br ${blob.color} blur-[120px] ${blob.className}`}
        />
      ))}

      <div className="aurora-beam absolute left-1/2 top-0 h-[1000px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-b from-indigo-500/10 via-violet-500/5 to-transparent blur-[160px]" />

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050816] to-transparent" />
    </div>
  );
}
