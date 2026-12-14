"use client";

import { portfolioConfig } from "@/data/portfolio";
import { EditorialReveal, SectionHeader } from "./MotionPrimitives";

export function About() {
  const { about } = portfolioConfig;

  return (
    <section
      id="about"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeader eyebrow={about.eyebrow} heading={about.heading} />
            <EditorialReveal delay={0.08} className="mt-5">
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {about.summary}
              </p>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-6 lg:self-end">
            <EditorialReveal delay={0.12}>
              <div className="flex flex-wrap gap-2.5">
                {about.qualities.map((quality) => (
                  <span
                    key={quality}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)]"
                  >
                    {quality}
                  </span>
                ))}
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
