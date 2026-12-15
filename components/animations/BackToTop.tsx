"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiArrowUp } from "react-icons/fi";

export default function BackToTop() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const viewport = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight;
      const distanceFromBottom = fullHeight - (scrollTop + viewport);

      // Show near the end of the page (footer / contact area)
      setVisible(distanceFromBottom < 520 || scrollTop + viewport >= fullHeight - 80);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const jumpToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Jump to top"
          onClick={jumpToTop}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed bottom-6 right-6 z-[55] flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-indigo-400/30 bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-[0_12px_40px_rgba(79,70,229,0.45)] transition-colors hover:border-cyan-300/50 md:bottom-8 md:right-8 md:h-14 md:w-14 ${
            prefersReduced ? "" : "back-to-top-bounce"
          }`}
        >
          <FiArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
