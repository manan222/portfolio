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
  const [visible, setVisible] = useState(Boolean(prefersReduced));
  const ref = useRef<HTMLElement>(null);
  const accent = ACCENTS[index % ACCENTS.length];
  const showLogo = Boolean(experience.logo) && !logoFailed;
  const chapter = String(index + 1).padStart(2, "0");

  useEffect(() => {
    if (prefersReduced) {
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
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReduced]);

  useEffect(() => {
    if (active) setOpen(true);
  }, [active]);

  return (
    <article
      ref={ref}
      className={`dossier-plate group relative overflow-hidden rounded-[1.75rem] bg-[#0a1224]/85 transition-[transform,box-shadow] duration-300 ${
        visible ? "is-visible" : ""
      } ${active ? "is-active shadow-[0_24px_80px_rgba(79,70,229,0.12)]" : ""}`}
    >
      <div
        className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full ${accent.glow} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${
          active ? "opacity-100" : ""
        }`}
      />

      <span
        aria-hidden
        className="pointer-events-none absolute -right-1 -top-4 select-none text-[6.5rem] font-black leading-none text-white/[0.035] md:text-[7.5rem]"
      >
        {chapter}
      </span>

      <div className="relative z-10 p-7 md:p-9">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex items-start gap-4 md:gap-5">
            <div
              className={`relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${accent.monogram} p-[1px]`}
            >
              <div className="flex h-full w-full items-center justify-center rounded-[0.95rem] bg-[#0a1224]">
                {showLogo ? (
                  <Image
                    src={experience.logo}
                    alt={experience.company}
                    width={44}
                    height={44}
                    className="object-contain"
                    onError={() => setLogoFailed(true)}
                  />
                ) : (
                  <span className="text-xl font-black text-white">
                    {experience.company.charAt(0)}
                  </span>
                )}
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gray-500">
                  Chapter {chapter}
                </p>
                {experience.current && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 motion-reduce:animate-none" />
                    Current
                  </span>
                )}
              </div>

              <h3 className="mt-2 text-2xl font-bold tracking-tight text-white md:text-3xl">
                {experience.role}
              </h3>
              <p className="mt-2 text-lg font-medium text-indigo-300">
                {experience.company}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 md:justify-end">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-gray-300">
              <FiCalendar className="text-cyan-300" size={13} />
              {formatRange(
                experience.startDate,
                experience.endDate,
                experience.current
              )}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-gray-300">
              <FiMapPin className="text-indigo-300" size={13} />
              {experience.location}
            </span>
          </div>
        </div>

        <div className="mt-7 h-1 overflow-hidden rounded-full bg-white/10">
          <div
            className={`dossier-progress h-full rounded-full bg-gradient-to-r ${accent.bar}`}
            style={{ width: experience.current ? "100%" : "78%" }}
          />
        </div>

        <p className="mt-7 max-w-3xl leading-8 text-gray-300">
          {experience.description}
        </p>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition-colors hover:border-white/20 hover:bg-white/[0.05]"
            aria-expanded={open}
          >
            <span className="text-sm font-semibold text-white">
              Key responsibilities
              <span className="ml-2 text-gray-500">
                ({experience.responsibilities.length})
              </span>
            </span>
            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.25 }}
              className="text-gray-400"
            >
              <FiChevronDown size={18} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {experience.responsibilities.map((item, itemIndex) => (
                    <motion.li
                      key={item}
                      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: prefersReduced ? 0 : itemIndex * 0.04,
                        duration: 0.3,
                      }}
                      className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3.5 py-3 text-sm leading-6 text-gray-300"
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${accent.monogram}`}
                      >
                        <FiCheck className="text-[#050816]" size={12} />
                      </span>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-8">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gray-500">
            Technology stack
          </p>
          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech) => (
              <span
                key={tech}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-transform duration-200 hover:-translate-y-0.5 ${accent.chip}`}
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
