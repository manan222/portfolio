"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiArrowUp } from "react-icons/fi";

import { getScrollY } from "../../utils/device";
import { scrollToTop } from "../../utils/scrollToSection";

export default function BackToTop() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const hero = document.getElementById("home");
      const scrollY = getScrollY();
      const heroBottom = hero
        ? hero.getBoundingClientRect().top + scrollY + hero.offsetHeight
        : window.innerHeight;

      setVisible(scrollY >= heroBottom - 80);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.visualViewport?.addEventListener("resize", update);
    window.visualViewport?.addEventListener("scroll", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.visualViewport?.removeEventListener("resize", update);
      window.visualViewport?.removeEventListener("scroll", update);
    };
  }, []);

  const jumpToTop = () => {
    scrollToTop({
      reducedMotion: Boolean(prefersReduced),
      duration: 0.45,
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
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[max(1.5rem,env(safe-area-inset-right))] z-[55] flex h-12 w-12 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-indigo-400/30 bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-[0_12px_40px_rgba(79,70,229,0.45)] transition-colors hover:border-cyan-300/50 md:bottom-8 md:right-8 md:h-14 md:w-14"
        >
          <FiArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
