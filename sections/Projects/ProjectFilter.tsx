"use client";

import { motion, useReducedMotion } from "framer-motion";

interface Props {
  categories: readonly string[];
  selected: string;
  onChange: (value: string) => void;
}

export default function ProjectFilter({
  categories,
  selected,
  onChange,
}: Props) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="mx-auto mt-12 flex w-fit max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-md">
      {categories.map((category) => {
        const active = selected === category;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            className={`relative rounded-xl px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
              active ? "text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            {active && !prefersReduced && (
              <motion.span
                layoutId="project-filter-pill"
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 shadow-lg shadow-indigo-600/25"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            {active && prefersReduced && (
              <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600" />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        );
      })}
    </div>
  );
}
