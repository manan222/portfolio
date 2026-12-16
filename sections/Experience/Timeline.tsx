"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { EXPERIENCE } from "../../lib/experience";
import TimelineItem from "./TimelineItem";
import useMobileLite from "../../hooks/useMobileLite";
import { easeOutExpo } from "../../utils/animation";
import { scrollToSection } from "../../utils/scrollToSection";

function formatTenure(startDate: string, endDate: string, current: boolean) {
  const start = startDate.includes("-") ? startDate.slice(-4) : startDate;
  const end = current ? "Now" : endDate.includes("-") ? endDate.slice(-4) : endDate || "Now";
  return `${start} — ${end}`;
}

export default function Timeline() {
  const prefersReduced = useReducedMotion();
  const mobileLite = useMobileLite();
  const [activeId, setActiveId] = useState(EXPERIENCE[0]?.id ?? 1);
  const lockedId = useRef<number | null>(null);
  const skipEntrance = Boolean(prefersReduced || mobileLite);

  const activeIndex = useMemo(
    () => EXPERIENCE.findIndex((item) => item.id === activeId),
    [activeId]
  );

  useEffect(() => {
    if (prefersReduced) return;

    const nodes = EXPERIENCE.map((item) =>
      document.getElementById(`experience-${item.id}`)
    ).filter(Boolean) as HTMLElement[];

    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (lockedId.current != null) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          const id = Number(visible.target.id.replace("experience-", ""));
          if (!Number.isNaN(id)) setActiveId(id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.2, 0.45, 0.7] }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [prefersReduced]);

  const scrollToRole = (id: number) => {
    setActiveId(id);
    lockedId.current = id;

    scrollToSection(`experience-${id}`, {
      reducedMotion: Boolean(prefersReduced),
      duration: 0.75,
      onComplete: () => {
        if (lockedId.current === id) lockedId.current = null;
      },
      onInterrupt: () => {
        if (lockedId.current === id) lockedId.current = null;
      },
    });
  };

  return (
    <div className="mt-8 grid gap-6 sm:mt-12 sm:gap-8 lg:mt-16 lg:grid-cols-[200px_1fr] lg:gap-10 xl:grid-cols-[240px_1fr]">
      {/* Sticky career rail */}
      <aside className="hidden lg:block">
        <div className="sticky top-28">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-gray-500">
            Timeline
          </p>

          <nav className="career-rail space-y-2 pl-1" aria-label="Career timeline">
            {EXPERIENCE.map((item, index) => {
              const active = item.id === activeId;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToRole(item.id)}
                  className={`group relative flex w-full items-start gap-4 rounded-2xl px-2 py-3 text-left transition-colors duration-300 ${
                    active ? "bg-white/[0.05]" : "hover:bg-white/[0.03]"
                  }`}
                >
                  <span
                    className={`relative z-10 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold transition-all duration-300 ${
                      active
                        ? "border-cyan-300 bg-cyan-400 text-[#050816] shadow-[0_0_20px_rgba(34,211,238,0.45)]"
                        : "border-white/20 bg-[#050816] text-gray-400 group-hover:border-indigo-400/50"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="min-w-0">
                    <span
                      className={`block truncate text-sm font-semibold transition-colors ${
                        active ? "text-white" : "text-gray-400 group-hover:text-gray-200"
                      }`}
                    >
                      {item.company}
                    </span>
                    <span className="mt-1 block text-[11px] uppercase tracking-[0.16em] text-gray-500">
                      {formatTenure(item.startDate, item.endDate, item.current)}
                    </span>
                  </span>

                  {active && !prefersReduced && (
                    <motion.span
                      layoutId="career-active"
                      className="absolute inset-0 rounded-2xl border border-indigo-400/20"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-gray-500">
              Viewing
            </p>
            <AnimatePresence mode="wait">
              <motion.p
                key={activeId}
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="mt-2 text-sm font-semibold text-indigo-200"
              >
                Chapter {String(activeIndex + 1).padStart(2, "0")}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </aside>

      {/* Mobile year chips */}
      <div className="flex gap-2 overflow-x-auto pb-2 lg:hidden">
        {EXPERIENCE.map((item, index) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToRole(item.id)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                active
                  ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-200"
                  : "border-white/10 bg-white/[0.03] text-gray-400"
              }`}
            >
              {String(index + 1).padStart(2, "0")} ·{" "}
              {item.startDate.includes("-")
                ? item.startDate.slice(-4)
                : item.startDate}
            </button>
          );
        })}
      </div>

      {/* Dossier stack */}
      <div className="space-y-5 sm:space-y-6 lg:space-y-8">
        {EXPERIENCE.map((item, index) => (
          <motion.div
            key={item.id}
            id={`experience-${item.id}`}
            initial={skipEntrance ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08, margin: "0px 0px -10% 0px" }}
            transition={{
              duration: 0.5,
              delay: skipEntrance ? 0 : Math.min(index * 0.08, 0.24),
              ease: easeOutExpo,
            }}
            onFocus={() => setActiveId(item.id)}
            onMouseEnter={() => setActiveId(item.id)}
          >
            <TimelineItem
              experience={item}
              index={index}
              active={item.id === activeId}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
