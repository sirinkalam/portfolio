"use client";

import { portfolioConfig } from "@/data/portfolio";
import { EditorialReveal, SectionHeader } from "./MotionPrimitives";

export function WorkingApproach() {
  const { approach } = portfolioConfig;

  return (
    <section
      id="approach"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow={approach.eyebrow}
          heading={approach.heading}
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {approach.steps.map((item, idx) => (
            <EditorialReveal key={item.step} delay={idx * 0.05}>
              <article className="h-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--accent-border)]">
                <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                  {item.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[var(--text-primary)]">
                  {item.step} &ndash; {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </article>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
