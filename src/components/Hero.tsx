"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";

export function Hero() {
  const { profile } = portfolioConfig;
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[var(--bg-page)] bg-editorial-grid py-14 sm:py-20 lg:py-24"
    >
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="lg:col-span-7">
            <motion.div
              {...fadeUp(0)}
              className="mb-6 inline-flex flex-wrap items-center gap-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs"
            >
              <span className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)]">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                {profile.availabilityText}
              </span>
              <span className="h-3 w-px bg-[var(--border-strong)]" aria-hidden="true" />
              <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                {profile.shortLocation}
              </span>
            </motion.div>

            <motion.p
              {...fadeUp(0.05)}
              className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]"
            >
              {profile.eyebrow}
            </motion.p>

            <motion.h1
              {...fadeUp(0.1)}
              className="mt-4 font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              Turning Ideas Into{" "}
              <span className="text-[var(--accent)]">Experiences.</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.15)}
              className="mt-4 font-display text-sm font-medium tracking-wide text-[var(--text-primary)] sm:text-base"
            >
              {profile.supportingHeadline}
            </motion.p>

            <motion.p
              {...fadeUp(0.2)}
              className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
            >
              {profile.heroDescription}
            </motion.p>

            <motion.div
              {...fadeUp(0.25)}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={profile.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                <span>{profile.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profile.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
              >
                <span>{profile.secondaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right column — Clean Portrait Frame */}
          <motion.div {...fadeUp(0.15)} className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:ml-auto lg:mr-0">
              <div className="relative aspect-[16/15] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-lg">
                <Image
                  src={profile.photoSrc}
                  alt={profile.photoAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 384px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
