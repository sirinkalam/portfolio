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

/**
 * Editorial scroll-triggered reveal respecting reduced-motion settings.
 */
export function EditorialReveal({
  children,
  className = "",
  delay = 0,
  yOffset = 20,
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
        duration: 0.6,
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
  theme?: "dark" | "light";
  align?: "left" | "center";
}

/**
 * Shared editorial section header for visual consistency across light and dark bands.
 */
export function SectionHeader({
  eyebrow,
  heading,
  subheading,
  theme = "dark",
  align = "left",
}: SectionHeaderProps) {
  const isDark = theme === "dark";

  return (
    <EditorialReveal
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <div
        className={`inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] ${
          isDark ? "text-[#d4a253]" : "text-[#9c6a1c]"
        } ${align === "center" ? "justify-center" : ""}`}
      >
        <span
          className={`h-px w-7 ${isDark ? "bg-[#d4a253]" : "bg-[#9c6a1c]"}`}
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
      </div>
      <h2
        className={`mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] ${
          isDark ? "text-[#f6f4ef]" : "text-[#14161d]"
        }`}
      >
        {heading}
      </h2>
      {subheading ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-[#a1a6b3]" : "text-[#525763]"
          }`}
        >
          {subheading}
        </p>
      ) : null}
    </EditorialReveal>
  );
}

