"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

import { NAV_LINKS } from "../../lib/constants";
import Container from "./Container";

const SCROLL_OFFSET = 120;

function getActiveSection() {
  const scrollPos = window.scrollY + SCROLL_OFFSET;
  let current = NAV_LINKS[0]?.href ?? "#home";

  for (const link of NAV_LINKS) {
    const section = document.querySelector<HTMLElement>(link.href);
    if (!section) continue;
    if (section.offsetTop <= scrollPos) current = link.href;
  }

  const nearBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 48;

  if (nearBottom) {
    current = NAV_LINKS[NAV_LINKS.length - 1]?.href ?? current;
  }

  return current;
}

function highlightSection(href: string) {
  const section = document.querySelector<HTMLElement>(href);
  if (!section) return;

  section.classList.remove("section-nav-highlight");
  void section.offsetWidth;
  section.classList.add("section-nav-highlight");

  window.setTimeout(() => {
    section.classList.remove("section-nav-highlight");
  }, 1600);
}

export default function Navbar() {
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const lockedHref = useRef<string | null>(null);
  const unlockTimer = useRef<number | null>(null);

  const syncActive = useCallback(() => {
    if (lockedHref.current) return;
    setActive(getActiveSection());
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      syncActive();
    };

    const hash = window.location.hash;
    if (hash && NAV_LINKS.some((link) => link.href === hash)) {
      setActive(hash);
      window.setTimeout(() => highlightSection(hash), 350);
    } else {
      syncActive();
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", syncActive);
    window.addEventListener("resize", syncActive);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", syncActive);
      window.removeEventListener("resize", syncActive);
      if (unlockTimer.current) window.clearTimeout(unlockTimer.current);
    };
  }, [syncActive]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    setActive(href);
    setOpen(false);

    lockedHref.current = href;
    if (unlockTimer.current) window.clearTimeout(unlockTimer.current);
    unlockTimer.current = window.setTimeout(() => {
      lockedHref.current = null;
      syncActive();
    }, 900);

    const section = document.querySelector<HTMLElement>(href);
    if (section) {
      section.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
      window.history.pushState(null, "", href);
      highlightSection(href);
    }
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
        <Container className="pointer-events-auto">
          <motion.div
            initial={false}
            animate={{
              y: scrolled ? 0 : 0,
              scale: scrolled ? 1 : 1,
            }}
            className={`site-header-shell relative overflow-hidden rounded-2xl border transition-all duration-500 ${
              scrolled
                ? "border-white/15 bg-[#070d1c]/80 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
                : "border-white/10 bg-[#070d1c]/45 backdrop-blur-xl"
            }`}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent" />
            <div className="pointer-events-none absolute -left-10 top-0 h-24 w-24 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -right-8 top-0 h-20 w-20 rounded-full bg-cyan-400/15 blur-3xl" />

            <nav className="relative flex h-[3.75rem] items-center justify-between gap-3 px-3 md:h-16 md:px-4">
              {/* Brand */}
              <a
                href="#home"
                onClick={(event) => handleNavClick(event, "#home")}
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
              </a>

              {/* Floating command pill */}
              <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
                <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1.5 backdrop-blur-md">
                  {NAV_LINKS.map((link) => {
                    const isActive = active === link.href;
                    return (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          aria-current={isActive ? "page" : undefined}
                          onClick={(event) => handleNavClick(event, link.href)}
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
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Right actions */}
              <div className="flex items-center gap-2 md:gap-3">
                <span className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300 lg:inline-flex">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  Online
                </span>

                <a
                  href="#contact"
                  onClick={(event) => handleNavClick(event, "#contact")}
                  className="btn-shine group hidden cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-[0_10px_30px_rgba(79,70,229,0.35)] transition-transform duration-300 hover:-translate-y-0.5 md:inline-flex"
                >
                  Hire Me
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>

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

      {/* Immersive mobile menu */}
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
                  const isActive = active === link.href;
                  return (
                    <motion.li
                      key={link.href}
                      initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.3 }}
                    >
                      <a
                        href={link.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={(event) => handleNavClick(event, link.href)}
                        className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-4 transition-colors ${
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
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <a
                href="#contact"
                onClick={(event) => handleNavClick(event, "#contact")}
                className="mt-auto inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-4 text-sm font-semibold text-white"
              >
                Let&apos;s work together
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
