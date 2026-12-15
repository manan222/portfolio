"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import clsx from "clsx";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
  download?: boolean | string;
}

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  download,
}: ButtonProps) {
  const prefersReduced = useReducedMotion();

  const classes = clsx(
    "btn-shine inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold transition-colors duration-300",
    variant === "primary"
      ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30"
      : "border border-indigo-500 text-indigo-400 hover:bg-indigo-500 hover:text-white",
    className
  );

  const content = (
    <motion.span
      whileHover={prefersReduced ? undefined : { scale: 1.04, y: -1 }}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 420, damping: 24 }}
      className={classes}
    >
      {children}
    </motion.span>
  );

  if (href) {
    if (download) {
      return (
        <a
          href={href}
          download={typeof download === "string" ? download : true}
        >
          {content}
        </a>
      );
    }

    return <Link href={href}>{content}</Link>;
  }

  return (
    <button type="button" onClick={onClick}>
      {content}
    </button>
  );
}
