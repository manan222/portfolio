"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  FiMapPin,
  FiCalendar,
  FiChevronDown,
  FiCheck,
} from "react-icons/fi";

import { Experience } from "../../lib/experience";

interface Props {
  experience: Experience;
  index?: number;
  active?: boolean;
}

const ACCENTS = [
  {
    monogram: "from-indigo-500 to-cyan-400",
    chip: "border-indigo-400/25 bg-indigo-500/10 text-indigo-200",
    glow: "bg-indigo-500/20",
    bar: "from-indigo-500 to-cyan-400",
  },
  {
    monogram: "from-cyan-400 to-teal-300",
    chip: "border-cyan-400/25 bg-cyan-500/10 text-cyan-100",
    glow: "bg-cyan-500/15",
    bar: "from-cyan-400 to-teal-300",
  },
  {
    monogram: "from-violet-400 to-fuchsia-400",
    chip: "border-violet-400/25 bg-violet-500/10 text-violet-100",
    glow: "bg-violet-500/15",
    bar: "from-violet-400 to-fuchsia-400",
  },
  {
    monogram: "from-amber-300 to-orange-400",
    chip: "border-amber-400/25 bg-amber-500/10 text-amber-100",
    glow: "bg-amber-500/15",
    bar: "from-amber-300 to-orange-400",
  },
];

function formatRange(startDate: string, endDate: string, current: boolean) {
  const clean = (value: string) => {
    if (!value) return "";
    if (/^\d{4}$/.test(value)) return value;
    const parts = value.split("-");
    if (parts.length === 3) return parts[2];
    return value;
  };

  return `${clean(startDate)} — ${current ? "Present" : clean(endDate)}`;
}

export default function TimelineItem({
  experience,
  index = 0,
  active = false,
}: Props) {
  const prefersReduced = useReducedMotion();
  const [logoFailed, setLogoFailed] = useState(false);
  const [open, setOpen] = useState(experience.current || index === 0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const accent = ACCENTS[index % ACCENTS.length];
  const showLogo = Boolean(experience.logo) && !logoFailed;
  const chapter = String(index + 1).padStart(2, "0");
  const isVisible = Boolean(prefersReduced) || visible;
  const isOpen = active || open;

  useEffect(() => {
    if (prefersReduced) return;

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReduced]);

  return (
    <article
      ref={ref}
      className={`dossier-plate group relative overflow-hidden rounded-2xl bg-[#0a1224]/85 transition-[transform,box-shadow] duration-300 sm:rounded-[1.75rem] ${
        isVisible ? "is-visible" : ""
      } ${active ? "is-active shadow-[0_24px_80px_rgba(79,70,229,0.12)]" : ""}`}
    >
      <div
        className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full ${accent.glow} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${
          active ? "opacity-100" : ""
        }`}
      />

      <span
        aria-hidden
        className="pointer-events-none absolute -right-1 -top-3 select-none text-[4.5rem] font-black leading-none text-white/[0.035] sm:text-[6rem] md:text-[7.5rem]"
      >
        {chapter}
      </span>

      <div className="relative z-10 p-4 sm:p-6 md:p-8">
        <div className="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-start md:justify-between md:gap-6">
          <div className="flex items-start gap-3 sm:gap-4">
            <div
              className={`relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br sm:h-14 sm:w-14 sm:rounded-2xl ${accent.monogram} p-[1px]`}
            >
              <div className="flex h-full w-full items-center justify-center rounded-[0.65rem] bg-[#0a1224] sm:rounded-[0.9rem]">
                {showLogo ? (
                  <Image
                    src={experience.logo}
                    alt={experience.company}
                    width={40}
                    height={40}
                    className="object-contain"
                    onError={() => setLogoFailed(true)}
                  />
                ) : (
                  <span className="text-base font-black text-white sm:text-xl">
                    {experience.company.charAt(0)}
                  </span>
                )}
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500 sm:text-[11px] sm:tracking-[0.24em]">
                  Chapter {chapter}
                </p>
                {experience.current && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-emerald-300 sm:px-2.5 sm:py-1 sm:text-[10px]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 motion-reduce:animate-none" />
                    Current
                  </span>
                )}
              </div>

              <h3 className="text-title mt-1.5 text-white sm:mt-2">
                {experience.role}
              </h3>
              <p className="text-body mt-1 font-medium text-indigo-300 sm:mt-1.5">
                {experience.company}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2 md:justify-end">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-gray-300 sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs">
              <FiCalendar className="text-cyan-300" size={12} />
              {formatRange(
                experience.startDate,
                experience.endDate,
                experience.current
              )}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-gray-300 sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs">
              <FiMapPin className="text-indigo-300" size={12} />
              {experience.location}
            </span>
          </div>
        </div>

        <div className="mt-4 h-0.5 overflow-hidden rounded-full bg-white/10 sm:mt-5 sm:h-1">
          <div
            className={`dossier-progress h-full rounded-full bg-gradient-to-r ${accent.bar}`}
            style={{ width: experience.current ? "100%" : "78%" }}
          />
        </div>

        <p className="text-body mt-4 max-w-3xl text-gray-300 sm:mt-5">
          {experience.description}
        </p>

        <div className="mt-4 sm:mt-5">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-left transition-colors hover:border-white/20 hover:bg-white/[0.05] sm:rounded-2xl sm:px-4 sm:py-3"
            aria-expanded={isOpen}
          >
            <span className="text-xs font-semibold text-white sm:text-sm">
              Key responsibilities
              <span className="ml-2 text-gray-500">
                ({experience.responsibilities.length})
              </span>
            </span>
            <motion.span
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.25 }}
              className="text-gray-400"
            >
              <FiChevronDown size={16} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <ul className="mt-3 grid gap-2 sm:mt-4 sm:gap-2.5 sm:grid-cols-2">
                  {experience.responsibilities.map((item, itemIndex) => (
                    <motion.li
                      key={item}
                      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: prefersReduced ? 0 : itemIndex * 0.04,
                        duration: 0.3,
                      }}
                      className="flex items-start gap-2 rounded-lg border border-white/5 bg-white/[0.02] px-2.5 py-2 text-[12px] leading-5 text-gray-300 sm:gap-3 sm:rounded-xl sm:px-3 sm:py-2.5 sm:text-sm sm:leading-6"
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-br sm:h-5 sm:w-5 ${accent.monogram}`}
                      >
                        <FiCheck className="text-[#050816]" size={10} />
                      </span>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-4 sm:mt-5">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500 sm:mb-3 sm:text-[11px] sm:tracking-[0.22em]">
            Technology stack
          </p>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {experience.technologies.map((tech) => (
              <span
                key={tech}
                className={`rounded-full border px-2 py-1 text-[10px] font-medium transition-transform duration-200 hover:-translate-y-0.5 sm:px-3 sm:py-1.5 sm:text-xs ${accent.chip}`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
