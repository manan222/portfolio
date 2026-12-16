"use client";

import { useReducedMotion } from "framer-motion";

import Container from "../../components/layout/Container";
import Reveal from "../../components/animations/Reveal";
import { EXPERIENCE } from "../../lib/experience";
import Timeline from "./Timeline";

export default function Experience() {
  const prefersReduced = useReducedMotion();
  const yearsActive = "6+";
  const companies = EXPERIENCE.length;
  const currentRole = EXPERIENCE.find((item) => item.current);

  return (
    <section
      id="experience"
      className="reveal-ready relative overflow-hidden bg-[#050816] py-16 sm:py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(99,102,241,0.12),_transparent_50%)]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />

      {!prefersReduced && (
        <div
          aria-hidden
          className="pointer-events-none absolute right-[6%] top-32 hidden opacity-20 xl:block"
        >
          <div className="h-52 w-52 rounded-[2rem] border border-white/10 rotate-12" />
          <div className="absolute left-8 top-8 h-52 w-52 rounded-[2rem] border border-dashed border-cyan-400/20 -rotate-6" />
        </div>
      )}

      <Container>
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-10">
          <Reveal>
            <div className="text-label mb-3 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-violet-200 sm:mb-5 sm:px-4 sm:py-1.5">
              Career chronicle
            </div>
            <h2 className="text-display text-white">
              Professional{" "}
              <span className="bg-gradient-to-r from-indigo-300 via-violet-200 to-cyan-300 bg-clip-text text-transparent">
                Experience
              </span>
            </h2>
            <p className="text-body mt-3 max-w-xl text-gray-400 sm:mt-5">
              A progressive path through enterprise products, SaaS platforms, and
              frontend systems — focused on craft, performance, and delivery.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {[
                { label: "Years", value: yearsActive },
                { label: "Roles", value: companies },
                {
                  label: "Now",
                  value: currentRole ? "Active" : "Open",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-white/[0.04] px-2 py-3 text-center backdrop-blur-sm sm:rounded-2xl sm:px-4 sm:py-5"
                >
                  <p className="text-title text-white">
                    {stat.value}
                  </p>
                  <p className="text-label mt-1 text-gray-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Timeline />
      </Container>
    </section>
  );
}
