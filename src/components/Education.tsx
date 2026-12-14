"use client";

import { Calendar } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { EditorialReveal, SectionHeader } from "./MotionPrimitives";
import { OrgEmblem } from "./OrgEmblem";

export function Education() {
  const { education } = portfolioConfig;

  return (
    <section
      id="education"
      className="relative border-t border-white/10 bg-[#0d0e12] py-20 text-[#f6f4ef] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow={education.eyebrow}
          heading={education.heading}
          subheading={education.subheading}
          theme="dark"
        />

        {/* Academic Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {education.items.map((edu, idx) => (
            <EditorialReveal key={edu.id} delay={idx * 0.08}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#14161d] p-6 transition-all duration-300 hover:border-[#d4a253]/45 hover:bg-[#181b23] sm:p-8">
                <div>
                  <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                    <div className="flex items-start gap-4">
                      <OrgEmblem
                        logoSrc={edu.logoSrc}
                        monogram={edu.monogram}
                        alt={`${edu.institution} emblem`}
                        theme="dark"
                        size="md"
                      />
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#d4a253]">
                          {edu.shortName}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#f6f4ef]">
                          {edu.institution}
                        </h3>
                      </div>
                    </div>

                    {/* Clean Grade Pill */}
                    <div className="shrink-0 rounded-lg border border-[#d4a253]/35 bg-[#0d0e12] px-3.5 py-2 text-center">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-[#a1a6b3]">
                        {edu.gradeLabel}
                      </span>
                      <span className="mt-0.5 block font-display text-xl font-semibold text-[#d4a253]">
                        {edu.gradeValue}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2">
                    <p className="font-display text-base font-semibold text-[#f6f4ef]">
                      {edu.degree}
                    </p>
                    <p className="text-sm font-medium text-[#e5dec9]">
                      {edu.programme}
                    </p>
                    {edu.duration ? (
                      <p className="inline-flex items-center gap-1.5 pt-1 font-mono text-xs text-[#a1a6b3]">
                        <Calendar className="h-3.5 w-3.5 text-[#d4a253]" aria-hidden="true" />
                        <span>{edu.duration}</span>
                      </p>
                    ) : null}
                  </div>
                </div>

                <p className="mt-6 border-t border-white/10 pt-4 text-sm leading-relaxed text-[#a1a6b3]">
                  {edu.notes}
                </p>
              </article>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
