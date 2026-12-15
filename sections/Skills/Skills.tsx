"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import Container from "../../components/layout/Container";
import Reveal from "../../components/animations/Reveal";
import { SKILLS } from "../../lib/skill";
import SkillCard from "./SkillCard";

export default function Skills() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [flashIndex, setFlashIndex] = useState<number | null>(null);
  const totalSkills = SKILLS.reduce((sum, item) => sum + item.skills.length, 0);

  useEffect(() => {
    if (flashIndex == null) return;
    const timer = window.setTimeout(() => setFlashIndex(null), 1200);
    return () => window.clearTimeout(timer);
  }, [flashIndex]);

  const focusSkill = (index: number, scroll = false) => {
    setActiveIndex(index);
    setFlashIndex(index);

    if (!scroll) return;

    const target = document.getElementById(`skill-${SKILLS[index].id}`);
    target?.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "center",
    });
  };

  return (
    <section
      id="skills"
      className="reveal-ready relative overflow-hidden bg-[#050816] py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(34,211,238,0.1),_transparent_50%)]" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" />

      {!prefersReduced && (
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-24 hidden h-[420px] w-[420px] -translate-x-1/2 opacity-30 lg:block"
        >
          <div className="absolute inset-0 animate-[spinSlow_40s_linear_infinite] rounded-full border border-dashed border-indigo-400/20" />
          <div className="absolute inset-10 animate-[spinSlowReverse_55s_linear_infinite] rounded-full border border-cyan-400/15" />
          <div className="absolute inset-[4.5rem] rounded-full border border-white/5" />
        </div>
      )}

      <Container>
        <div className="relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <Reveal>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
              Capability Matrix
            </div>
            <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
              Technical{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-violet-300 bg-clip-text text-transparent">
                Skills
              </span>
            </h2>
            <p className="mt-5 max-w-md text-gray-400">
              A living signal board of languages, frameworks, data systems, and
              cloud tooling used to ship production-grade products.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="grid grid-cols-3 gap-3 sm:gap-4">
            {[
              { label: "Categories", value: SKILLS.length },
              { label: "Technologies", value: totalSkills },
              { label: "Years", value: "6+" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-5 text-center backdrop-blur-sm"
              >
                <motion.p
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.4 }}
                  className="text-2xl font-black text-white sm:text-3xl"
                >
                  {stat.value}
                </motion.p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-gray-500">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </Reveal>
        </div>

        <div className="mt-12 flex flex-wrap gap-2">
          {SKILLS.map((category, index) => {
            const active = activeIndex === index;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => focusSkill(index, true)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 ${
                  active
                    ? "border-indigo-400/50 bg-indigo-500/20 text-white shadow-[0_0_24px_rgba(99,102,241,0.25)]"
                    : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-white/20 hover:text-white"
                }`}
              >
                {category.title}
              </button>
            );
          })}
        </div>

        <div className="relative mt-10 space-y-5">
          {SKILLS.map((category, index) => (
            <div
              key={category.id}
              id={`skill-${category.id}`}
              className={flashIndex === index ? "skill-card-highlight rounded-3xl" : ""}
            >
              <SkillCard
                category={category}
                index={index}
                active={activeIndex === index}
                onActivate={() => focusSkill(index)}
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
