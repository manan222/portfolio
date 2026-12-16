"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

import { NAV_LINKS, type NavSectionId } from "../../lib/constants";
import {
  getSectionIdFromScroll,
  scrollToSection,
} from "../../utils/scrollToSection";
import { getScrollY } from "../../utils/device";
import Container from "./Container";

const SCROLL_OFFSET = 120;
const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export default function Navbar() {
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<NavSectionId>("home");
  const lockedId = useRef<NavSectionId | null>(null);

  const syncActive = useCallback(() => {
    if (lockedId.current) return;
    setActive(
      getSectionIdFromScroll(SCROLL_OFFSET, [...SECTION_IDS]) as NavSectionId
    );
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(getScrollY() > 18);
      syncActive();
    };

    const frame = window.requestAnimationFrame(() => {
      setActive(
        getSectionIdFromScroll(SCROLL_OFFSET, [...SECTION_IDS]) as NavSectionId
      );
      setScrolled(getScrollY() > 18);
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncActive);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncActive);
    };
  }, [syncActive]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNavClick = (id: NavSectionId) => {
    setActive(id);
    setOpen(false);
    lockedId.current = id;

    scrollToSection(id, {
      reducedMotion: Boolean(prefersReduced),
      highlight: true,
      onComplete: () => {
        if (lockedId.current === id) {
          lockedId.current = null;
          setActive(id);
        }
      },
      onInterrupt: () => {
        // A newer nav click owns the lock; leave lockedId alone.
      },
    });
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 md:pt-4">
        <Container className="pointer-events-auto">
          <motion.div
            initial={false}
            className={`site-header-shell relative overflow-hidden rounded-2xl border transition-all duration-500 ${
              scrolled
                ? "border-white/15 bg-[#070d1c]/92 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-md md:bg-[#070d1c]/80 md:backdrop-blur-2xl"
                : "border-white/10 bg-[#070d1c]/85 backdrop-blur-sm md:bg-[#070d1c]/45 md:backdrop-blur-xl"
            }`}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent" />
            <div className="pointer-events-none absolute -left-10 top-0 h-24 w-24 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -right-8 top-0 h-20 w-20 rounded-full bg-cyan-400/15 blur-3xl" />

            <nav className="relative flex h-[3.75rem] items-center justify-between gap-2 px-3 md:h-16 md:gap-3 md:px-4">
              <button
                type="button"
                onClick={() => handleNavClick("home")}
                className="group flex cursor-pointer items-center gap-3"
              >
                <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 p-[1px]">
                  <span className="flex h-full w-full items-center justify-center rounded-[0.65rem] bg-[#070d1c] text-sm font-black text-white">
                    AM
                  </span>
                </span>
                <span className="hidden leading-tight sm:block">
                  <span className="block text-sm font-bold tracking-tight text-white">
                    Abdul Manan
                  </span>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-gray-500">
                    Frontend Engineer
                  </span>
                </span>
              </button>

              <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
                <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1.5 backdrop-blur-md">
                  {NAV_LINKS.map((link) => {
                    const isActive = active === link.id;
                    return (
                      <li key={link.id}>
                        <button
                          type="button"
                          aria-current={isActive ? "true" : undefined}
                          onClick={() => handleNavClick(link.id)}
                          className={`relative inline-flex cursor-pointer items-center rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-300 ${
                            isActive
                              ? "text-white"
                              : "text-gray-400 hover:text-white"
                          }`}
                        >
                          {isActive &&
                            (prefersReduced ? (
                              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500" />
                            ) : (
                              <motion.span
                                layoutId="nav-liquid"
                                className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 shadow-[0_0_24px_rgba(99,102,241,0.45)]"
                                transition={{
                                  type: "spring",
                                  stiffness: 420,
                                  damping: 34,
                                }}
                              />
                            ))}
                          <span className="relative z-10">{link.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="flex items-center gap-2 md:gap-3">
                <span className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300 lg:inline-flex">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  Online
                </span>

                <button
                  type="button"
                  onClick={() => handleNavClick("contact")}
                  className="btn-shine group hidden cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-[0_10px_30px_rgba(79,70,229,0.35)] transition-transform duration-300 hover:-translate-y-0.5 md:inline-flex"
                >
                  Hire Me
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>

                <button
                  type="button"
                  aria-label={open ? "Close menu" : "Open menu"}
                  aria-expanded={open}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-cyan-400/40 md:hidden"
                  onClick={() => setOpen((value) => !value)}
                >
                  {open ? <X size={18} /> : <Menu size={18} />}
                </button>
              </div>
            </nav>
          </motion.div>
        </Container>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#050816]/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex h-full flex-col px-6 pb-10 pt-24">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gray-500">
                Navigate
              </p>

              <ul className="mt-6 space-y-2">
                {NAV_LINKS.map((link, index) => {
                  const isActive = active === link.id;
                  return (
                    <motion.li
                      key={link.id}
                      initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.3 }}
                    >
                      <button
                        type="button"
                        aria-current={isActive ? "true" : undefined}
                        onClick={() => handleNavClick(link.id)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border px-4 py-4 transition-colors ${
                          isActive
                            ? "border-cyan-400/30 bg-gradient-to-r from-indigo-500/20 to-cyan-500/10 text-white"
                            : "border-white/10 bg-white/[0.03] text-gray-300"
                        }`}
                      >
                        <span className="flex items-center gap-4">
                          <span className="font-mono text-xs text-gray-500">
                            0{index + 1}
                          </span>
                          <span className="text-2xl font-bold">{link.label}</span>
                        </span>
                        <ArrowUpRight size={18} />
                      </button>
                    </motion.li>
                  );
                })}
              </ul>

              <button
                type="button"
                onClick={() => handleNavClick("contact")}
                className="mt-auto inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-4 text-sm font-semibold text-white"
              >
                Let&apos;s work together
                <ArrowUpRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
