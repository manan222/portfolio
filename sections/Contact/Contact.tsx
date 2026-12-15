"use client";

import { useReducedMotion } from "framer-motion";

import Container from "../../components/layout/Container";
import Reveal from "../../components/animations/Reveal";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

export default function Contact() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="contact"
      className="reveal-ready relative overflow-hidden bg-[#050816] py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.1),_transparent_55%)]" />
      <div className="pointer-events-none absolute -bottom-24 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

      {!prefersReduced && (
        <div
          aria-hidden
          className="pointer-events-none absolute right-[8%] top-28 hidden h-64 w-64 opacity-25 lg:block"
        >
          <div className="absolute inset-0 rounded-full border border-white/10" />
          <div className="absolute inset-6 rounded-full border border-dashed border-indigo-400/20" />
          <div className="absolute inset-14 rounded-full bg-gradient-to-br from-indigo-500/10 to-cyan-400/5" />
        </div>
      )}

      <Container>
        <Reveal className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for work
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Let&apos;s start a{" "}
            <span className="bg-gradient-to-r from-indigo-300 via-violet-200 to-cyan-300 bg-clip-text text-transparent">
              conversation
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-gray-400">
            Whether you have a product brief, a collaboration idea, or a role in
            mind — share a few details and I&apos;ll get back to you promptly.
          </p>
        </Reveal>

        <Reveal>
          <div className="contact-suite relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#070d1c]/80 shadow-[0_40px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent" />
            <div className="pointer-events-none absolute -left-20 top-1/3 h-56 w-56 rounded-full bg-indigo-600/15 blur-[90px]" />
            <div className="pointer-events-none absolute -right-16 bottom-0 h-48 w-48 rounded-full bg-cyan-500/10 blur-[80px]" />

            <div className="relative grid lg:grid-cols-[0.92fr_1.08fr]">
              <ContactInfo />
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
