"use client";

import { useEffect, useRef, useState } from "react";
import { SkillCategory } from "@/lib/skill";
import { motion, useReducedMotion } from "framer-motion";

import useMobileLite from "../../hooks/useMobileLite";

interface Props {
  category: SkillCategory;
  index?: number;
  active?: boolean;
  onActivate?: () => void;
}

const ACCENTS = [
  {
    ring: "from-indigo-500 to-violet-400",
    meter: "from-indigo-500 to-violet-400",
    chip: "border-indigo-400/25 bg-indigo-500/10 text-indigo-200 hover:border-indigo-300/50",
    glow: "bg-indigo-500/20",
  },
  {
    ring: "from-cyan-400 to-teal-300",
    meter: "from-cyan-400 to-teal-300",
    chip: "border-cyan-400/25 bg-cyan-500/10 text-cyan-100 hover:border-cyan-300/50",
    glow: "bg-cyan-500/20",
  },
  {
    ring: "from-fuchsia-400 to-pink-400",
    meter: "from-fuchsia-400 to-pink-400",
    chip: "border-fuchsia-400/25 bg-fuchsia-500/10 text-fuchsia-100 hover:border-fuchsia-300/50",
    glow: "bg-fuchsia-500/20",
  },
  {
    ring: "from-amber-300 to-orange-400",
    meter: "from-amber-300 to-orange-400",
    chip: "border-amber-400/25 bg-amber-500/10 text-amber-100 hover:border-amber-300/50",
    glow: "bg-amber-500/15",
  },
];

export default function SkillCard({
  category,
  index = 0,
  active = false,
  onActivate,
}: Props) {
  const prefersReduced = useReducedMotion();
  const mobileLite = useMobileLite();
  const Icon = category.icon;
  const accent = ACCENTS[index % ACCENTS.length];
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(true);
  const isVisible = visible;
  const mastery = Math.min(92, 68 + category.skills.length * 4);
  const skipEntrance = Boolean(prefersReduced || mobileLite);

  useEffect(() => {
    if (skipEntrance) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -5% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [skipEntrance]);

  return (
    <motion.article
      ref={ref}
      initial={skipEntrance ? false : { opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.08, margin: "0px 0px -10% 0px" }}
      transition={{
        duration: 0.5,
        delay: skipEntrance ? 0 : Math.min(index * 0.08, 0.32),
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={`skill-band group relative rounded-2xl border p-4 transition-[border-color,background,transform] duration-300 sm:rounded-3xl sm:p-6 md:p-8 ${
        isVisible ? "is-visible" : ""
      } ${
        active
          ? "border-white/20 bg-white/[0.07] shadow-[0_20px_60px_rgba(99,102,241,0.12)]"
          : "border-white/10 bg-white/[0.03] hover:border-white/15 hover:bg-white/[0.05]"
      }`}
      style={{ willChange: "transform, opacity" }}
    >
      <div
        className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full ${accent.glow} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100`}
      />

      <div className="relative z-10 grid gap-4 sm:gap-6 lg:grid-cols-[200px_1fr] lg:items-start xl:grid-cols-[220px_1fr]">
        <div className="flex items-start gap-3 sm:gap-4">
          <div
            className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br sm:h-14 sm:w-14 sm:rounded-2xl ${accent.ring} ${
              active && !prefersReduced ? "skill-pulse" : ""
            }`}
          >
            <div className="absolute inset-[2px] rounded-[0.65rem] bg-[#0a1020] sm:rounded-[0.9rem]" />
            <Icon className="relative z-10 h-5 w-5 text-white sm:h-6 sm:w-6" />
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gray-500 sm:text-[11px] sm:tracking-[0.28em]">
              {category.id}
            </p>
            <h3 className="text-title mt-1 text-white sm:mt-2">
              {category.title}
            </h3>
            <p className="text-caption mt-1 text-gray-400 sm:mt-2">
              {category.skills.length} tools in stack
            </p>
          </div>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between gap-4 sm:mb-4">
            <span className="text-[10px] uppercase tracking-[0.18em] text-gray-500 sm:text-xs sm:tracking-[0.2em]">
              Proficiency signal
            </span>
            <span className="font-mono text-xs text-cyan-300 sm:text-sm">{mastery}%</span>
          </div>

          <div className="mb-4 h-1 overflow-hidden rounded-full bg-white/10 sm:mb-6 sm:h-1.5">
            <div
              className={`skill-meter h-full rounded-full bg-gradient-to-r ${accent.meter}`}
              style={{
                animationDelay: prefersReduced ? "0ms" : `${index * 90}ms`,
                width: `${mastery}%`,
              }}
            />
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2.5">
            {category.skills.map((skill, skillIndex) => (
              <span
                key={skill}
                className={`skill-chip rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors duration-300 sm:px-3.5 sm:py-1.5 sm:text-xs ${accent.chip}`}
                style={{
                  animationDelay: prefersReduced
                    ? "0ms"
                    : `${120 + index * 60 + skillIndex * 55}ms`,
                  animationPlayState: isVisible ? "running" : "paused",
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
