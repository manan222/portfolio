"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const MIN_DISPLAY_MS = 1800;

export default function PageLoader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReduced) {
      setProgress(100);
      const timer = window.setTimeout(() => setVisible(false), 200);
      return () => window.clearTimeout(timer);
    }

    const started = performance.now();
    let frame = 0;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - started;
      // Ease toward ~90% while waiting, then finish.
      const next = Math.min(90, (elapsed / MIN_DISPLAY_MS) * 90);
      setProgress(next);
      frame = next;
      if (elapsed < MIN_DISPLAY_MS) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    raf = window.requestAnimationFrame(tick);

    const finish = () => {
      const wait = Math.max(0, MIN_DISPLAY_MS - (performance.now() - started));
      window.setTimeout(() => {
        setProgress(100);
        window.setTimeout(() => setVisible(false), 420);
      }, wait);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("load", finish);
      void frame;
    };
  }, [prefersReduced]);

  useEffect(() => {
    document.body.style.overflow = visible ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="page-loader fixed inset-0 z-[100] flex items-center justify-center bg-[#050816]"
          initial={false}
          exit={
            prefersReduced
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.02, filter: "blur(8px)" }
          }
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          aria-busy="true"
          aria-label="Loading portfolio"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(99,102,241,0.18),_transparent_55%)]" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "radial-gradient(circle at center, white 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10 flex w-[min(90vw,22rem)] flex-col items-center">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={`relative mb-8 flex h-24 w-24 items-center justify-center rounded-[1.75rem] bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 p-[1px] ${
                prefersReduced ? "" : "loader-pulse"
              }`}
            >
              <div className="flex h-full w-full items-center justify-center rounded-[1.65rem] bg-[#070d1c]">
                <span className="bg-gradient-to-r from-indigo-200 via-white to-cyan-200 bg-clip-text text-3xl font-black text-transparent">
                  AM
                </span>
              </div>
              {!prefersReduced && (
                <span className="loader-ring absolute -inset-3 rounded-[2rem] border border-indigo-400/25" />
              )}
            </motion.div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="text-lg font-bold tracking-tight text-white"
            >
              Abdul Manan Ali
            </motion.p>
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="mt-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-gray-500"
            >
              Crafting the experience
            </motion.p>

            <div className="mt-10 w-full">
              <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-gray-500">
                <span>Loading</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-400 to-cyan-400"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "linear", duration: 0.1 }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
