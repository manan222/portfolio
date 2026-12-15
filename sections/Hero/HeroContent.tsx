"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { FiArrowUpRight, FiMapPin, FiZap } from "react-icons/fi";
import { MdEmail } from "react-icons/md";

import Container from "../../components/layout/Container";
import ProfileImage from "./ProfileImage";
import useCounter from "../../hooks/useCounter";
import { SOCIAL_LINKS, TECH_STACK } from "../../lib/constants";
import { easeOutExpo } from "../../utils/animation";

const HIGHLIGHTS = TECH_STACK.slice(0, 6);

const ROLES = [
  "Senior Frontend Engineer",
  "React & Next.js Specialist",
  "UI Systems Builder",
  "Performance-Focused Engineer",
];

function StatValue({
  end,
  suffix = "",
}: {
  end: number;
  suffix?: string;
}) {
  const count = useCounter({ end, duration: 1600 });
  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function HeroContent() {
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [statsReady, setStatsReady] = useState(false);

  useEffect(() => {
    const ready = window.setTimeout(() => setStatsReady(true), 400);
    return () => window.clearTimeout(ready);
  }, []);

  useEffect(() => {
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % ROLES.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Abdul_Manan_resumee.pdf";
    link.download = "Abdul_Manan_resumee.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const enter = (delay = 0, y = 22) =>
    prefersReduced
      ? {
          initial: false as const,
          animate: { opacity: 1 },
          transition: { duration: 0 },
        }
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { delay, duration: 0.65, ease: easeOutExpo },
        };

  return (
    <Container>
      <div className="grid items-center gap-14 pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:gap-16">
        <div className="relative">
          <motion.div {...enter(0.05)} className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for opportunities
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-200">
              <FiZap className="text-cyan-300" size={12} />
              Fast delivery · Clean UI
            </span>
          </motion.div>

          <motion.p
            {...enter(0.1)}
            className="text-sm font-medium uppercase tracking-[0.28em] text-indigo-300/90"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            {...enter(0.16, 30)}
            className="mt-3 text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-7xl"
          >
            Abdul Manan
            <span className="hero-name-shine mt-1 block bg-gradient-to-r from-indigo-300 via-violet-200 to-cyan-300 bg-clip-text text-transparent">
              Ali
            </span>
          </motion.h1>

          <motion.div
            {...enter(0.28)}
            className="mt-6 flex min-h-[2rem] flex-wrap items-center gap-3"
          >
            <div className="relative h-8 overflow-hidden md:h-9">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={ROLES[roleIndex]}
                  initial={
                    prefersReduced ? false : { opacity: 0, y: 14 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -14 }}
                  transition={{ duration: 0.4, ease: easeOutExpo }}
                  className="text-xl font-semibold text-white md:text-2xl"
                >
                  {ROLES[roleIndex]}
                </motion.h2>
              </AnimatePresence>
            </div>
            <span className="hidden h-1 w-1 rounded-full bg-cyan-400 sm:inline-flex" />
            <span className="inline-flex items-center gap-1.5 text-sm text-gray-400">
              <FiMapPin className="text-indigo-300" size={14} />
              Lahore, Pakistan
            </span>
          </motion.div>

          <motion.p
            {...enter(0.38)}
            className="mt-7 max-w-xl text-base leading-8 text-gray-300 md:text-lg"
          >
            Crafting high-performance interfaces for enterprise, fintech, and
            SaaS products — with a focus on clarity, motion, and maintainable
            systems.
          </motion.p>

          <motion.div
            {...enter(0.48)}
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {HIGHLIGHTS.map((tech, index) => (
              <motion.span
                key={tech}
                initial={prefersReduced ? false : { opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  delay: prefersReduced ? 0 : 0.55 + index * 0.06,
                  duration: 0.4,
                  ease: easeOutExpo,
                }}
                whileHover={
                  prefersReduced ? undefined : { y: -3, scale: 1.04 }
                }
                className="cursor-default rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-gray-300 backdrop-blur-sm transition-colors duration-500 hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-white"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            {...enter(0.58)}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="btn-shine group inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_40px_rgba(79,70,229,0.4)] transition-transform duration-500 hover:-translate-y-0.5"
            >
              Hire Me
              <FiArrowUpRight
                size={16}
                className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <button
              type="button"
              onClick={downloadResume}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-indigo-100 transition-all duration-500 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]"
            >
              <FaDownload size={14} />
              Download Resume
            </button>

            <a
              href="#projects"
              className="inline-flex cursor-pointer items-center gap-1 text-sm font-medium text-gray-400 transition-colors duration-300 hover:text-white"
            >
              View work
              <FiArrowUpRight size={14} />
            </a>
          </motion.div>

          <motion.div
            {...enter(0.7)}
            className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/10 pt-8"
          >
            <div>
              <p className="text-2xl font-black text-white">
                {prefersReduced || !statsReady ? (
                  <span>6+</span>
                ) : (
                  <StatValue end={6} suffix="+" />
                )}
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-gray-500">
                Years
              </p>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div>
              <p className="text-2xl font-black text-white">
                {prefersReduced || !statsReady ? (
                  <span>20+</span>
                ) : (
                  <StatValue end={20} suffix="+" />
                )}
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-gray-500">
                Projects
              </p>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div>
              <p className="text-2xl font-black text-white">
                {prefersReduced || !statsReady ? (
                  <span>4</span>
                ) : (
                  <StatValue end={4} />
                )}
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-gray-500">
                Companies
              </p>
            </div>
            <div className="ml-auto flex gap-3">
              {[
                {
                  href: SOCIAL_LINKS.github,
                  icon: <FaGithub size={18} />,
                  label: "GitHub",
                  external: true,
                },
                {
                  href: SOCIAL_LINKS.linkedin,
                  icon: <FaLinkedin size={18} />,
                  label: "LinkedIn",
                  external: true,
                },
                {
                  href: `mailto:${SOCIAL_LINKS.email}`,
                  icon: <MdEmail size={18} />,
                  label: "Email",
                  external: false,
                },
              ].map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  whileHover={prefersReduced ? undefined : { y: -3, scale: 1.06 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-indigo-400/50 hover:bg-indigo-500/15"
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <ProfileImage />
        </div>
      </div>
    </Container>
  );
}
