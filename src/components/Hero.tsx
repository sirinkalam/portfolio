"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MapPin, Sparkles, UserCheck } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";

export function Hero() {
  const { profile } = portfolioConfig;
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#0d0e12] bg-editorial-grid-dark pb-20 pt-12 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-20"
    >
      {/* Subtle architectural warm light glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(212,162,83,0.12)_0%,rgba(13,14,18,0)_68%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top meta status bar */}
        <motion.div
          {...fadeUp(0)}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#d4a253]/30 bg-[#14161d] px-3.5 py-1.5">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-medium tracking-wide text-[#f6f4ef]">
              {profile.availabilityText}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#a1a6b3]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#d4a253]" aria-hidden="true" />
              <span>{profile.shortLocation}</span>
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#d4a253]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{profile.currentLeadershipBadge}</span>
            </span>
          </div>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column — Editorial narrative & CTAs */}
          <div className="lg:col-span-7">
            <motion.p
              {...fadeUp(0.06)}
              className="font-mono text-xs uppercase tracking-[0.26em] text-[#d4a253]"
            >
              {profile.eyebrow}
            </motion.p>

            <motion.h1
              {...fadeUp(0.12)}
              className="mt-5 font-display text-4xl font-semibold tracking-tight text-[#f6f4ef] sm:text-5xl lg:text-[4rem] lg:leading-[1.06]"
            >
              Turning Ideas Into{" "}
              <span className="relative inline-block text-[#d4a253]">
                Experiences.
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-[2px] w-full bg-gradient-to-r from-[#d4a253] via-[#d4a253]/60 to-transparent"
                />
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.18)}
              className="mt-6 font-display text-sm font-medium tracking-wide text-[#e5dec9] sm:text-base"
            >
              {profile.supportingHeadline}
            </motion.p>

            <motion.p
              {...fadeUp(0.24)}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#a1a6b3] sm:text-lg"
            >
              {profile.heroDescription}
            </motion.p>

            <motion.div
              {...fadeUp(0.3)}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <a
                href={profile.primaryCta.href}
                className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-[#d4a253] px-6 py-3.5 text-sm font-semibold tracking-wide text-[#0d0e12] transition-all hover:bg-[#e1b46a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4a253]"
              >
                <span>{profile.primaryCta.label}</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profile.secondaryCta.href}
                className="group inline-flex items-center justify-center gap-2.5 rounded-md border border-white/18 bg-[#14161d] px-6 py-3.5 text-sm font-semibold tracking-wide text-[#f6f4ef] transition-all hover:border-[#d4a253]/60 hover:bg-[#1b1e27]"
              >
                <span>{profile.secondaryCta.label}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#d4a253] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            {/* Credibility summary strip — strictly grounded in provided profile */}
            <motion.div
              {...fadeUp(0.36)}
              className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#a1a6b3]">
                  Current Lead
                </p>
                <p className="mt-1.5 font-display text-sm font-semibold text-[#f6f4ef]">
                  Code Crafters (IITM BS)
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#a1a6b3]">
                  Organisations
                </p>
                <p className="mt-1.5 font-display text-sm font-semibold text-[#f6f4ef]">
                  5 Active &amp; Past Teams
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#a1a6b3]">
                  Dual Academic Track
                </p>
                <p className="mt-1.5 font-display text-sm font-semibold text-[#f6f4ef]">
                  IIT Madras &amp; Brainware Univ.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right column — Editorial Profile Frame */}
          <motion.div
            {...fadeUp(0.2)}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:ml-auto lg:mr-0">
              {/* Architectural offset border */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-full w-full rounded-xl border border-[#d4a253]/30"
              />

              <div className="relative overflow-hidden rounded-xl border border-white/12 bg-[#14161d] p-4 shadow-2xl">
                {/* Frame header */}
                <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a1a6b3]">
                    PORTFOLIO DOSSIER // 2025–2026
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#d4a253]">
                    KOLKATA, IN
                  </span>
                </div>

                {/* Profile portrait or clean replaceable placeholder */}
                <div className="relative aspect-[16/15] w-full overflow-hidden rounded-lg border border-white/10 bg-[#0d0e12]">
                  {profile.photoSrc ? (
                    <Image
                      src={profile.photoSrc}
                      alt={profile.photoAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_top,rgba(212,162,83,0.16)_0%,rgba(20,22,29,0.9)_55%,#0d0e12_100%)] px-6 text-center">
                      {/* Corner registration marks */}
                      <span
                        aria-hidden="true"
                        className="absolute left-4 top-4 h-4 w-4 border-l border-t border-[#d4a253]/50"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute right-4 top-4 h-4 w-4 border-r border-t border-[#d4a253]/50"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-4 left-4 h-4 w-4 border-b border-l border-[#d4a253]/50"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-4 right-4 h-4 w-4 border-b border-r border-[#d4a253]/50"
                      />

                      <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#d4a253]/40 bg-[#14161d] shadow-inner">
                        <span className="font-display text-2xl font-semibold tracking-widest text-[#d4a253]">
                          {profile.monogram}
                        </span>
                      </div>

                      <p className="mt-6 font-display text-lg font-medium text-[#f6f4ef]">
                        {profile.name}
                      </p>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#d4a253]">
                        Profile Photograph Slot
                      </p>
                      <p className="mt-3 max-w-[240px] text-xs leading-relaxed text-[#a1a6b3]">
                        Add your cropped portrait to{" "}
                        <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-[#f6f4ef]">
                          public/images/profile.jpg
                        </code>{" "}
                        and set <code className="font-mono text-[11px]">photoSrc</code> in{" "}
                        <code className="font-mono text-[11px]">src/data/portfolio.ts</code>.
                      </p>
                    </div>
                  )}
                </div>

                {/* Frame footer caption */}
                <div className="mt-3.5 flex items-center justify-between gap-3 rounded-lg border border-white/8 bg-[#1b1e27]/80 px-3.5 py-3">
                  <div>
                    <p className="font-display text-sm font-semibold text-[#f6f4ef]">
                      {profile.name}
                    </p>
                    <p className="text-xs text-[#a1a6b3]">
                      Event Organiser &amp; PR Lead
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded border border-[#d4a253]/30 bg-[#d4a253]/10 px-2.5 py-1 text-[11px] font-medium text-[#d4a253]">
                    <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Verified Profile</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

