"use client";

/**
 * Shared Framer Motion animation primitives.
 * Import these everywhere instead of writing raw motion props.
 */

import { motion, type Variants, type MotionProps } from "framer-motion";
export { motion };

/* ── Spring presets ─────────────────────────────────── */
export const spring = {
  smooth:  { type: "spring", stiffness: 260, damping: 28 },
  snappy:  { type: "spring", stiffness: 380, damping: 32 },
  gentle:  { type: "spring", stiffness: 120, damping: 20 },
  bouncy:  { type: "spring", stiffness: 500, damping: 26 },
} as const;

/* ── Shared variants ────────────────────────────────── */

/** Standard fade + rise — use on every section's children */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0,  transition: spring.smooth },
};

/** For containers — stagger children automatically */
export const stagger = (delayChildren = 0, staggerChildren = 0.12): Variants => ({
  hidden: {},
  show:   { transition: { delayChildren, staggerChildren } },
});

/** Slide in from left */
export const slideLeft: Variants = {
  hidden: { opacity: 0, x: -28 },
  show:   { opacity: 1, x: 0, transition: spring.smooth },
};

/** Slide in from right */
export const slideRight: Variants = {
  hidden: { opacity: 0, x: 28 },
  show:   { opacity: 1, x: 0, transition: spring.smooth },
};

/** Scale in — for cards and chips */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  show:   { opacity: 1, scale: 1, transition: spring.snappy },
};

/** Quick fade only */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: 0.4 } },
};

/* ── viewport trigger props ─────────────────────────── */
export const viewport = { once: true, margin: "-80px" };

/* ── Convenience wrapper components ─────────────────── */

interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

/** Single element that fades up when it enters the viewport */
export function FadeUp({ children, delay = 0, className, style }: FadeUpProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      transition={{ ...spring.smooth, delay }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: React.ReactNode;
  delay?: number;
  staggerDelay?: number;
  className?: string;
  style?: React.CSSProperties;
  as?: keyof React.JSX.IntrinsicElements;
}

/** Container that staggers its children on scroll entry */
export function StaggerContainer({
  children,
  delay = 0,
  staggerDelay = 0.1,
  className,
  style,
  as = "div",
}: StaggerContainerProps) {
  const Tag = motion[as as keyof typeof motion] as typeof motion.div;
  return (
    <Tag
      variants={stagger(delay, staggerDelay)}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className={className}
      style={style}
    >
      {children}
    </Tag>
  );
}

/** Child item inside StaggerContainer */
export function StaggerItem({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div variants={fadeUp} className={className} style={style}>
      {children}
    </motion.div>
  );
}

/** Card with hover lift + scale effect */
export function AnimatedCard({
  children,
  className,
  style,
  delay = 0,
}: FadeUpProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      transition={{ ...spring.smooth, delay }}
      whileHover={{ y: -4, transition: spring.snappy }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
