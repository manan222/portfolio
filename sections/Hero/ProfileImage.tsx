"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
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
      className="relative mx-auto w-full max-w-[280px] sm:max-w-[360px] lg:max-w-[420px]"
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

        <div className="relative h-[300px] w-full sm:h-[380px] lg:h-[520px]">
          <Image
            src={developerImage}
            alt="Abdul Manan Ali"
            fill
            priority
            sizes="(max-width: 1024px) 320px, 420px"
            className="object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 z-20 hidden p-4 sm:block sm:p-5 md:p-6">
          <div className="rounded-2xl border border-white/10 bg-black/55 p-3 backdrop-blur-xl transition-colors duration-500 group-hover:border-cyan-400/25 sm:p-4">
            <p className="text-label text-cyan-300">Signature focus</p>
            <p className="text-title mt-1 text-white">
              React · Next.js · TypeScript
            </p>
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

      {ORBIT_TAGS.map((tag, index) => (
        <motion.span
          key={tag.label}
          initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9 + index * 0.08, duration: 0.4 }}
          whileHover={prefersReduced ? undefined : { scale: 1.06, y: -2 }}
          className={`absolute z-20 hidden cursor-default rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-caption text-gray-200 backdrop-blur-md transition-colors hover:border-cyan-400/40 hover:text-white sm:inline-flex ${tag.className} ${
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
