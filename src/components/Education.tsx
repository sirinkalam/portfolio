"use client";

import { portfolioConfig } from "@/data/portfolio";
import { EditorialReveal, SectionHeader } from "./MotionPrimitives";
import { OrgEmblem } from "./OrgEmblem";

export function Education() {
  const { education } = portfolioConfig;

  return (
    <section
      id="education"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow={education.eyebrow}
          heading={education.heading}
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {education.items.map((edu, idx) => (
            <EditorialReveal key={edu.id} delay={idx * 0.06}>
              <article className="flex h-full items-start justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--accent-border)]">
                <div className="flex items-start gap-3.5">
                  <OrgEmblem
                    logoSrc={edu.logoSrc}
                    monogram={edu.monogram}
                    alt={`${edu.institution} emblem`}
                    size="sm"
                  />
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                      {edu.degree}
                    </p>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {edu.programme}
                    </p>
                    {edu.duration ? (
                      <p className="mt-1.5 font-mono text-xs text-[var(--text-secondary)]">
                        {edu.duration}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="shrink-0 rounded-lg border border-[var(--accent-border)] bg-[var(--bg-elevated)] px-3 py-1.5 text-center">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                    {edu.gradeLabel}
                  </span>
                  <span className="block font-display text-lg font-semibold text-[var(--accent)]">
                    {edu.gradeValue}
                  </span>
                </div>
              </article>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
