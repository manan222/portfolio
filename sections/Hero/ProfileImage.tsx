"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { FiStar } from "react-icons/fi";
import developerImage from "../../public/images/abdul-manan-ali.jpeg";

const ORBIT_TAGS = [
  { label: "React", className: "top-[8%] -left-2 md:-left-6" },
  { label: "Next.js", className: "top-[18%] -right-3 md:-right-8" },
  { label: "TypeScript", className: "bottom-[28%] -left-4 md:-left-10" },
  { label: "Tailwind", className: "bottom-[12%] -right-2 md:-right-6" },
];

export default function ProfileImage() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className="relative mx-auto w-full max-w-[420px]"
      initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-indigo-500/30 via-violet-500/15 to-cyan-400/25 opacity-70 blur-3xl" />
      {!prefersReduced && (
        <div className="hero-glow-pulse absolute -inset-4 rounded-[2.3rem] bg-gradient-to-br from-indigo-500/20 to-cyan-400/10 blur-2xl" />
      )}

      {!prefersReduced && (
        <>
          <div className="profile-ring profile-ring-a absolute -inset-3 rounded-[2.2rem] border border-indigo-400/25" />
          <div className="profile-ring profile-ring-b absolute -inset-7 rounded-[2.6rem] border border-dashed border-cyan-400/20" />
        </>
      )}

      <div
        className={`hero-portrait group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b1224] shadow-[0_40px_100px_rgba(0,0,0,0.45)] ${
          prefersReduced ? "" : "profile-float"
        }`}
      >
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#050816]/85 via-transparent to-indigo-500/5" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-indigo-300/60 to-transparent" />
        {!prefersReduced && (
          <div className="hero-portrait-sheen pointer-events-none absolute inset-0 z-10" />
        )}

        <div className="relative h-[360px] w-full sm:h-[420px] lg:h-[520px]">
          <Image
            src={developerImage}
            alt="Abdul Manan Ali"
            fill
            priority
            sizes="(max-width: 1024px) 320px, 420px"
            className="object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 z-20 p-5 md:p-6">
          <div className="rounded-2xl border border-white/10 bg-black/55 p-4 backdrop-blur-xl transition-colors duration-500 group-hover:border-cyan-400/25">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
                  Signature focus
                </p>
                <p className="mt-1 text-lg font-bold text-white">
                  React · Next.js · TypeScript
                </p>
              </div>
              <div className="flex items-center gap-1 rounded-full border border-amber-300/20 bg-amber-400/10 px-2.5 py-1 text-amber-200">
                <FiStar size={12} />
                <span className="text-xs font-semibold">5.0</span>
              </div>
            </div>
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full w-[92%] rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 ${
                  prefersReduced ? "" : "hero-meter"
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      <motion.div
        initial={prefersReduced ? false : { opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7, duration: 0.55 }}
        className={`absolute -right-2 top-10 z-30 rounded-2xl border border-indigo-400/25 bg-[#0b1224]/90 px-4 py-3 shadow-xl backdrop-blur-xl md:-right-4 ${
          prefersReduced ? "" : "badge-float"
        }`}
      >
        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
          Experience
        </p>
        <p className="mt-1 bg-gradient-to-r from-indigo-200 to-cyan-300 bg-clip-text text-lg font-black text-transparent">
          6+ Years
        </p>
      </motion.div>

      <motion.div
        initial={prefersReduced ? false : { opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.85, duration: 0.55 }}
        className="absolute -left-1 bottom-28 z-30 rounded-2xl border border-emerald-400/25 bg-[#0b1224]/90 px-4 py-3 shadow-xl backdrop-blur-xl md:-left-6"
      >
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 motion-reduce:animate-none" />
          <p className="text-sm font-semibold text-emerald-300">Open to work</p>
        </div>
      </motion.div>

      {ORBIT_TAGS.map((tag, index) => (
        <motion.span
          key={tag.label}
          initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9 + index * 0.08, duration: 0.4 }}
          whileHover={prefersReduced ? undefined : { scale: 1.06, y: -2 }}
          className={`absolute z-20 hidden cursor-default rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[11px] font-medium text-gray-200 backdrop-blur-md transition-colors hover:border-cyan-400/40 hover:text-white sm:inline-flex ${tag.className} ${
            prefersReduced ? "" : "hero-orbit-tag"
          }`}
          style={
            prefersReduced ? undefined : { animationDelay: `${index * 0.4}s` }
          }
        >
          {tag.label}
        </motion.span>
      ))}
    </motion.div>
  );
}
