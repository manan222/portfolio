"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowUpRight, FiMail, FiMapPin } from "react-icons/fi";

import Container from "./Container";
import { NAV_LINKS, SOCIAL_LINKS, PERSONAL_INFO, TECH_STACK } from "../../lib/constants";

const MARQUEE = [
  ...TECH_STACK.slice(0, 8),
  "Available for hire",
  "React",
  "Next.js",
  "Fintech UI",
  "Enterprise SaaS",
];

export default function Footer() {
  const prefersReduced = useReducedMotion();
  const year = new Date().getFullYear();

  const goTo = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    const section = document.querySelector<HTMLElement>(href);
    if (!section) return;
    section.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
    window.history.pushState(null, "", href);
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050816]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent" />
      <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-indigo-600/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[110px]" />

      {/* Marquee ribbon */}
      <div className="relative border-b border-white/5 bg-white/[0.02] py-3">
        <div
          className={`flex w-max gap-10 whitespace-nowrap px-4 text-xs font-semibold uppercase tracking-[0.28em] text-gray-500 ${
            prefersReduced ? "" : "footer-marquee"
          }`}
        >
          {[...MARQUEE, ...MARQUEE].map((item, index) => (
            <span key={`${item}-${index}`} className="inline-flex items-center gap-10">
              {item}
              <span className="h-1 w-1 rounded-full bg-cyan-400/70" />
            </span>
          ))}
        </div>
      </div>

      <Container>
        <div className="relative py-16 md:py-20">
          {/* Giant watermark */}
          <p
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-8 select-none text-center text-[14vw] font-black leading-none tracking-tighter text-white/[0.03]"
          >
            AMA
          </p>

          <div className="relative grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/80"
              >
                End of transmission
              </motion.p>

              <motion.h2
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 }}
                className="mt-4 max-w-xl text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl"
              >
                Let&apos;s build the next{" "}
                <span className="bg-gradient-to-r from-indigo-300 via-violet-200 to-cyan-300 bg-clip-text text-transparent">
                  remarkable product
                </span>
              </motion.h2>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="mt-5 max-w-md text-sm leading-7 text-gray-400"
              >
                {PERSONAL_INFO.role} based in {PERSONAL_INFO.location}. Open to
                full-time roles, freelance collaborations, and product partnerships.
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="mt-8 flex flex-wrap gap-3"
              >
                <a
                  href="#contact"
                  onClick={(event) => goTo(event, "#contact")}
                  className="btn-shine inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_40px_rgba(79,70,229,0.35)] transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Start a project
                  <FiArrowUpRight size={16} />
                </a>
                <a
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-indigo-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40"
                >
                  <FiMail size={14} />
                  Email me
                </a>
              </motion.div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gray-500">
                  Explore
                </p>
                <ul className="mt-4 space-y-2">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(event) => goTo(event, link.href)}
                        className="group flex cursor-pointer items-center justify-between rounded-xl px-2 py-2 text-sm text-gray-300 transition-colors hover:bg-white/[0.04] hover:text-white"
                      >
                        {link.label}
                        <FiArrowUpRight
                          size={14}
                          className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gray-500">
                  Connect
                </p>
                <div className="mt-4 space-y-3">
                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-sm text-gray-300 transition-colors hover:border-indigo-400/40 hover:text-white"
                  >
                    <FaGithub size={16} />
                    GitHub
                  </a>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-sm text-gray-300 transition-colors hover:border-indigo-400/40 hover:text-white"
                  >
                    <FaLinkedin size={16} />
                    LinkedIn
                  </a>
                  <div className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-gray-400">
                    <FiMapPin className="text-cyan-300" size={14} />
                    {PERSONAL_INFO.location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center">
            <p className="text-sm text-gray-500">
              © {year} {PERSONAL_INFO.name}. Crafted with precision.
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-600">
              v{year}.portfolio // ready
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
