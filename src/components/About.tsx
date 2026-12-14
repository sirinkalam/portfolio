"use client";

import { portfolioConfig } from "@/data/portfolio";
import { EditorialReveal, SectionHeader } from "./MotionPrimitives";
import { GraduationCap, MapPin, Compass } from "lucide-react";

export function About() {
  const { about, profile } = portfolioConfig;

  return (
    <section
      id="about"
      className="relative bg-[#f6f4ef] bg-editorial-grid-light py-20 text-[#14161d] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column — Narrative */}
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow={about.eyebrow}
              heading={about.heading}
              theme="light"
            />

            <EditorialReveal delay={0.1} className="mt-7 space-y-5">
              {about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[#3f4450] sm:text-[1.0625rem]"
                >
                  {paragraph}
                </p>
              ))}
            </EditorialReveal>

            <EditorialReveal
              delay={0.16}
              className="mt-8 grid gap-4 border-t border-[#14161d]/12 pt-7 sm:grid-cols-3"
            >
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9c6a1c]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#525763]">
                    Based In
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#14161d]">
                    {profile.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <GraduationCap
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9c6a1c]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#525763]">
                    Academics
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#14161d]">
                    CSE &amp; Data Science
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Compass
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9c6a1c]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#525763]">
                    Career Focus
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#14161d]">
                    Events, PR &amp; Ops
                  </p>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Right column — Highlighted Core Qualities */}
          <div className="lg:col-span-6">
            <EditorialReveal
              delay={0.12}
              className="rounded-xl border border-[#14161d]/12 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[#14161d]/10 pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9c6a1c]">
                    Core Strengths
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#14161d]">
                    Qualities &amp; Focus Areas
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#525763]">
                  09 Pillars
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                {about.qualities.map((quality, index) => (
                  <div
                    key={quality}
                    className="group flex flex-col justify-between rounded-lg border border-[#14161d]/10 bg-[#f6f4ef]/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9c6a1c]/50 hover:bg-white hover:shadow-sm"
                  >
                    <span className="font-mono text-[11px] font-medium text-[#9c6a1c]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-3 font-display text-sm font-semibold leading-snug text-[#14161d]">
                      {quality}
                    </p>
                  </div>
                ))}
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

