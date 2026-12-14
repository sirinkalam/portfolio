"use client";

import React from "react";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function EditorialReveal({
  children,
  className = "",
  delay = 0,
  yOffset = 16,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  subheading?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  subheading,
}: SectionHeaderProps) {
  return (
    <EditorialReveal className="max-w-2xl">
      <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
        <span className="h-px w-6 bg-[var(--accent)]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
        {heading}
      </h2>
      {subheading ? (
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {subheading}
        </p>
      ) : null}
    </EditorialReveal>
  );
}
