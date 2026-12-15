import { Variants, Transition } from "framer-motion";

/** Shared expo-out curve used across the site. */
export const easeOutExpo: Transition["ease"] = [0.16, 1, 0.3, 1];

export const fadeUp = (delay = 0, duration = 0.55): Variants => ({
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay, duration, ease: easeOutExpo },
  },
});

export const fadeDown = (delay = 0, duration = 0.55): Variants => ({
  hidden: { opacity: 0, y: -28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay, duration, ease: easeOutExpo },
  },
});

export const fadeLeft = (delay = 0, duration = 0.55): Variants => ({
  hidden: { opacity: 0, x: -28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { delay, duration, ease: easeOutExpo },
  },
});

export const fadeRight = (delay = 0, duration = 0.55): Variants => ({
  hidden: { opacity: 0, x: 28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { delay, duration, ease: easeOutExpo },
  },
});

export const zoomIn = (delay = 0, duration = 0.55): Variants => ({
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { delay, duration, ease: easeOutExpo },
  },
});

export const rotateIn = (delay = 0): Variants => ({
  hidden: { opacity: 0, rotate: -8, scale: 0.94 },
  visible: {
    opacity: 1,
    rotate: 0,
    scale: 1,
    transition: { delay, duration: 0.6, ease: easeOutExpo },
  },
});

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

export const cardHover = {
  whileHover: {
    y: -8,
    transition: { duration: 0.28, ease: easeOutExpo },
  },
};
