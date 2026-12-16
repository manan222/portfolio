"use client";

import { useReducedMotion } from "framer-motion";

import AuroraBackground from "../../components/animations/AuroraBackground";
import MouseSpotlight from "../../components/animations/MouseSpotlight";
import ScrollIndicator from "../../components/animations/ScrollIndicator";
import HeroContent from "./HeroContent";

export default function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#050816]"
    >
      <MouseSpotlight />

      <div className="absolute inset-0 overflow-hidden">
        <AuroraBackground />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.16),_transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050816]/20 via-transparent to-[#050816]/80" />

      {!prefersReduced && (
        <div className="pointer-events-none absolute inset-0 hidden opacity-[0.035] md:block"
          style={{
            backgroundImage:
              "radial-gradient(circle at center, rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
          aria-hidden
        />
      )}

      {!prefersReduced && (
        <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden>
          <div className="absolute -left-24 top-28 h-72 w-72 rounded-full border border-indigo-400/10" />
          <div className="absolute -right-16 bottom-24 h-80 w-80 rotate-12 rounded-[2.5rem] border border-dashed border-cyan-400/15" />
          <div className="hero-orb absolute left-[18%] top-[22%] h-3 w-3 rounded-full bg-cyan-300/70" />
          <div className="hero-orb hero-orb-delay absolute right-[22%] top-[30%] h-2 w-2 rounded-full bg-indigo-300/80" />
          <div className="hero-orb hero-orb-slow absolute bottom-[28%] left-[12%] h-2.5 w-2.5 rounded-full bg-violet-300/60" />
        </div>
      )}

      <div className="relative z-10 w-full pb-16 pt-6 sm:pb-24 sm:pt-8">
        <HeroContent />
      </div>

      <ScrollIndicator />
    </section>
  );
}
