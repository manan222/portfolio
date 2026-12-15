"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import Container from "../../components/layout/Container";
import Reveal from "../../components/animations/Reveal";
import { PROJECTS, PROJECT_CATEGORIES } from "../../lib/projects";
import ProjectFilter from "./ProjectFilter";
import ProjectCard from "./ProjectsCard";

export default function Projects() {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      className="reveal-ready relative overflow-hidden bg-[#050816] py-32"
    >
      {/* Distinct diagonal atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.12),_transparent_55%)]" />
      <div className="pointer-events-none absolute -right-32 top-24 h-[28rem] w-[28rem] rotate-12 rounded-[3rem] border border-cyan-400/10 bg-cyan-400/[0.03]" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 -rotate-6 rounded-full bg-indigo-600/10 blur-[100px]" />

      {!prefersReduced && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 overflow-hidden opacity-40">
          <div className="scanline absolute inset-x-0 h-24" />
        </div>
      )}

      <Container>
        <Reveal className="mb-4 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-indigo-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
            Selected Work
          </div>
          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Featured{" "}
            <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Enterprise platforms, SaaS products, and fintech systems — each built
            for performance, clarity, and real business outcomes.
          </p>
        </Reveal>

        <ProjectFilter
          categories={PROJECT_CATEGORIES}
          selected={selectedCategory}
          onChange={setSelectedCategory}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  featuredSlot={index === 0 && selectedCategory === "All"}
                />
              ))
            ) : (
              <div className="col-span-full flex items-center justify-center py-24">
                <div className="text-center">
                  <h3 className="text-2xl font-semibold text-white">
                    No Projects Found
                  </h3>
                  <p className="mt-3 text-gray-400">
                    Try selecting another category.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
