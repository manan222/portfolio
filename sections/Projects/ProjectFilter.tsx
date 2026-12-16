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
    <div className="mx-auto mt-8 w-full sm:mt-10 lg:mt-12">
      <div className="flex w-full flex-nowrap items-center gap-0.5 rounded-xl border border-white/10 bg-white/[0.03] p-1 backdrop-blur-md sm:gap-1 sm:rounded-2xl sm:p-1.5">
        {categories.map((category) => {
          const active = selected === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => onChange(category)}
              className={`relative min-w-0 flex-1 cursor-pointer rounded-lg px-1 py-1.5 text-center text-[10px] font-medium leading-tight whitespace-nowrap transition-colors duration-300 sm:rounded-xl sm:px-2 sm:py-2 sm:text-xs md:text-[13px] ${
                active ? "text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              {active && !prefersReduced && (
                <motion.span
                  layoutId="project-filter-pill"
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-600 shadow-lg shadow-indigo-600/25 sm:rounded-xl"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              {active && prefersReduced && (
                <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-600 sm:rounded-xl" />
              )}
              <span className="relative z-10 truncate">{category}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
