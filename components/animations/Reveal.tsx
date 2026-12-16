"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

import useMobileLite from "../../hooks/useMobileLite";

type Direction = "up" | "down" | "left" | "right" | "none";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  direction?: Direction;
  className?: string;
  once?: boolean;
  amount?: number;
}

const OFFSET: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 28 },
  down: { x: 0, y: -28 },
  left: { x: 28, y: 0 },
  right: { x: -28, y: 0 },
  none: { x: 0, y: 0 },
};

/** Single site-wide scroll reveal — transform + opacity only. */
export default function Reveal({
  children,
  delay = 0,
  duration = 0.55,
  direction = "up",
  className,
  once = true,
  amount = 0.15,
}: RevealProps) {
  const prefersReduced = useReducedMotion();
  const mobileLite = useMobileLite();
  const offset = OFFSET[direction];

  // Skip entrance animation on mobile/iOS so content never sticks at opacity 0
  if (prefersReduced || mobileLite) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: Math.min(amount, 0.12), margin: "0px 0px -10% 0px" }}
      transition={{
        delay,
        duration,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
