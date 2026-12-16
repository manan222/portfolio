"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { isIOS, isCoarsePointer } from "../../utils/device";

const DESKTOP_MIN_MS = 900;
const MOBILE_MIN_MS = 400;
const MOBILE_MAX_MS = 1200;

export default function PageLoader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const displayProgress = prefersReduced ? 100 : progress;

  useEffect(() => {
    const mobile = isIOS() || isCoarsePointer();
    const minMs = prefersReduced ? 0 : mobile ? MOBILE_MIN_MS : DESKTOP_MIN_MS;
    const maxMs = prefersReduced ? 150 : mobile ? MOBILE_MAX_MS : 2200;
    const started = performance.now();
    let raf = 0;
    let finished = false;

    const hide = () => {
      if (finished) return;
      finished = true;
      setProgress(100);
      window.setTimeout(() => setVisible(false), mobile ? 180 : 320);
    };

    if (prefersReduced) {
      const timer = window.setTimeout(hide, 120);
      return () => window.clearTimeout(timer);
    }

    const tick = (now: number) => {
      const elapsed = now - started;
      setProgress(Math.min(90, (elapsed / Math.max(minMs, 1)) * 90));
      if (elapsed < minMs) {
        raf = window.requestAnimationFrame(tick);
      }
    };
    raf = window.requestAnimationFrame(tick);

    const finish = () => {
      const elapsed = performance.now() - started;
      const wait = Math.max(0, minMs - elapsed);
      window.setTimeout(hide, wait);
    };

    // Hard cap so iPhone never sits on the splash too long
    const maxTimer = window.setTimeout(hide, maxMs);

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
      // DOMContentLoaded is enough to show content on mobile
      if (mobile) {
        window.addEventListener("DOMContentLoaded", finish, { once: true });
      }
    }

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(maxTimer);
      window.removeEventListener("load", finish);
      window.removeEventListener("DOMContentLoaded", finish);
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!visible) {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
      return;
    }

    // Avoid iOS scroll lock bugs from overflow:hidden alone
    const scrollY = window.pageYOffset || 0;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    if (isIOS()) {
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
      document.body.style.top = `-${scrollY}px`;
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      const top = document.body.style.top;
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
      if (top) {
        const y = Math.abs(Number.parseInt(top, 10)) || 0;
        window.scrollTo(0, y);
      }
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="page-loader fixed inset-0 z-[100] flex items-center justify-center bg-[#050816]"
          initial={false}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          aria-busy="true"
          aria-label="Loading portfolio"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(99,102,241,0.18),_transparent_55%)]" />

          <div className="relative z-10 flex w-[min(90vw,22rem)] flex-col items-center">
            <div className="relative mb-8 flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 p-[1px] sm:h-24 sm:w-24 sm:rounded-[1.75rem]">
              <div className="flex h-full w-full items-center justify-center rounded-[1.4rem] bg-[#070d1c] sm:rounded-[1.65rem]">
                <span className="bg-gradient-to-r from-indigo-200 via-white to-cyan-200 bg-clip-text text-3xl font-black text-transparent">
                  AM
                </span>
              </div>
            </div>

            <p className="text-lg font-bold tracking-tight text-white">
              Abdul Manan Ali
            </p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-gray-500">
              Crafting the experience
            </p>

            <div className="mt-10 w-full">
              <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-gray-500">
                <span>Loading</span>
                <span>{Math.round(displayProgress)}%</span>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-400 to-cyan-400 transition-[width] duration-150 ease-linear"
                  style={{ width: `${displayProgress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
