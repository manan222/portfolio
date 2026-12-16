"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

import useMobileLite from "../../hooks/useMobileLite";
import { Project } from "../../lib/projects";

interface Props {
  project: Project;
  index?: number;
  featuredSlot?: boolean;
}

export default function ProjectCard({
  project,
  index = 0,
  featuredSlot = false,
}: Props) {
  const prefersReduced = useReducedMotion();
  const mobileLite = useMobileLite();
  const skipEntrance = Boolean(prefersReduced || mobileLite);
  const technologies = project.technologies.slice(0, featuredSlot ? 6 : 4);
  const remaining = project.technologies.length - technologies.length;
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      layout={!skipEntrance}
      initial={skipEntrance ? false : { opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08, margin: "0px 0px -10% 0px" }}
      transition={{
        duration: 0.65,
        delay: skipEntrance ? 0 : Math.min(index * 0.07, 0.35),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        skipEntrance
          ? undefined
          : {
              y: -5,
              transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
            }
      }
      className={`project-plate group relative overflow-hidden rounded-3xl bg-[#0b1224]/90 ${
        featuredSlot
          ? "md:col-span-2 md:grid md:grid-cols-[1.1fr_0.9fr] md:gap-8"
          : ""
      }`}
    >
      <div className="project-glow" />
      <div className="project-sheen" />

      {/* Left spine */}
      <div className="project-spine absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-indigo-400 via-cyan-400 to-violet-500" />

      {/* Index watermark */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-2 -top-4 select-none text-[4.5rem] font-black leading-none text-white/[0.04] transition-colors duration-1000 ease-out group-hover:text-indigo-400/[0.08] sm:text-[6.5rem] md:text-[8.5rem]"
      >
        {number}
      </span>

      <div className="relative z-10 flex flex-col p-5 sm:p-7 md:p-9">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-cyan-300 sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-[0.2em]">
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-indigo-200 sm:px-3 sm:py-1 sm:text-[10px]">
                <Sparkles className="h-3 w-3" />
                Featured
              </span>
            )}
          </div>

          {(project.demo || project.github) && (
            <Link
              href={project.demo || project.github}
              target="_blank"
              className="rounded-full border border-white/10 bg-white/5 p-2.5 text-gray-400 transition-all duration-300 hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-white"
            >
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          )}
        </div>

        <div className="mt-5 sm:mt-8">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-indigo-300/80 sm:text-xs sm:tracking-[0.28em]">
            {project.subtitle}
          </p>
          <h3 className="text-title mt-2 text-white transition-all duration-1000 ease-out group-hover:bg-gradient-to-r group-hover:from-indigo-200 group-hover:to-cyan-300 group-hover:bg-clip-text group-hover:text-transparent sm:mt-3">
            {project.title}
          </h3>
        </div>

        <p
          className={`text-body mt-3 text-gray-400 transition-colors duration-700 group-hover:text-gray-300 sm:mt-5 ${
            featuredSlot ? "line-clamp-4 sm:line-clamp-5 md:line-clamp-none" : "line-clamp-3"
          }`}
        >
          {project.description}
        </p>

        <div className="mt-auto pt-8">
          <div className="mb-4 h-px w-full overflow-hidden bg-white/10">
            <div className="h-full w-0 bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-1000 ease-out group-hover:w-full" />
          </div>

          <div className="flex flex-wrap gap-2">
            {technologies.map((tech, techIndex) => (
              <motion.span
                key={tech}
                initial={false}
                whileHover={prefersReduced ? undefined : { y: -2, scale: 1.04 }}
                transition={{
                  delay: techIndex * 0.04,
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-gray-300 transition-colors duration-700 ease-out group-hover:border-indigo-400/30 group-hover:text-white"
              >
                {tech}
              </motion.span>
            ))}
            {remaining > 0 && (
              <span className="rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-300">
                +{remaining}
              </span>
            )}
          </div>
        </div>
      </div>

      {featuredSlot && (
        <div className="relative z-10 hidden flex-col justify-end border-t border-white/5 p-7 md:flex md:border-l md:border-t-0 md:p-9">
          <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
            Capabilities
          </p>
          <ul className="mt-5 space-y-3">
            {project.features.slice(0, 5).map((feature, featureIndex) => (
              <li
                key={feature}
                className="flex items-center gap-3 text-sm text-gray-300"
                style={{
                  transitionDelay: `${featureIndex * 40}ms`,
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.6)]" />
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/10 to-cyan-500/5 p-4">
            <p className="text-xs text-gray-400">Stack focus</p>
            <p className="mt-1 text-lg font-semibold text-white">
              {project.technologies.slice(0, 3).join(" · ")}
            </p>
          </div>
        </div>
      )}
    </motion.article>
  );
}
