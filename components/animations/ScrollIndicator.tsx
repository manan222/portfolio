"use client";

import { motion, useReducedMotion } from "framer-motion";
import { scrollToSection } from "../../utils/scrollToSection";

export default function ScrollIndicator() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={() =>
        scrollToSection("experience", {
          reducedMotion: Boolean(prefersReduced),
        })
      }
      initial={prefersReduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: prefersReduced ? 0 : 1.4, duration: 0.5 }}
      className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2 cursor-pointer"
      aria-label="Scroll to experience"
    >
      <div className="flex flex-col items-center">
        <span className="mb-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-gray-400">
          Explore
        </span>

        <div className="relative flex h-14 w-8 items-start justify-center rounded-full border border-white/20 bg-white/[0.03] pt-2 backdrop-blur-sm">
          <div
            className={`h-2.5 w-2.5 rounded-full bg-gradient-to-b from-indigo-400 to-cyan-400 ${
              prefersReduced ? "" : "scroll-dot"
            }`}
          />
        </div>
      </div>
    </motion.button>
  );
}
