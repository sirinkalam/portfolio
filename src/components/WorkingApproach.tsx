"use client";

import { portfolioConfig } from "@/data/portfolio";
import { EditorialReveal, SectionHeader } from "./MotionPrimitives";

export function WorkingApproach() {
  const { approach } = portfolioConfig;

  return (
    <section
      id="approach"
      className="relative bg-[#f6f4ef] bg-editorial-grid-light py-20 text-[#14161d] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow={approach.eyebrow}
          heading={approach.heading}
          subheading={approach.subheading}
          theme="light"
        />

        {/* Horizontal 4-stage process on desktop, vertical stack on mobile */}
        <div className="relative mt-14">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-[#9c6a1c]/65 via-[#14161d]/20 to-[#9c6a1c]/65 lg:block"
          />

          {/* Mobile vertical connector line */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-7 top-6 w-px bg-gradient-to-b from-[#9c6a1c]/65 via-[#14161d]/20 to-[#9c6a1c]/65 lg:hidden"
          />

          <div className="grid gap-8 lg:grid-cols-4 lg:gap-6">
            {approach.steps.map((item, idx) => (
              <EditorialReveal
                key={item.step}
                delay={idx * 0.08}
                className="relative pl-20 lg:pl-0 lg:pt-16"
              >
                {/* Stage badge node */}
                <div className="absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-full border border-[#9c6a1c]/45 bg-white font-mono text-sm font-semibold text-[#9c6a1c] shadow-sm lg:left-0 lg:top-0">
                  {item.step}
                </div>

                <article className="h-full rounded-xl border border-[#14161d]/12 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#9c6a1c]/45">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9c6a1c]">
                    {item.focusTag}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#14161d]">
                    {item.step} &ndash; {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3f4450]">
                    {item.description}
                  </p>
                </article>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
