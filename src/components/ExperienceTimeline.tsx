"use client";

import { MapPin } from "lucide-react";
import { portfolioConfig, type ExperienceItem } from "@/data/portfolio";
import { EditorialReveal, SectionHeader } from "./MotionPrimitives";
import { OrgEmblem } from "./OrgEmblem";

export function ExperienceTimeline() {
  const { experience } = portfolioConfig;
  const items: ExperienceItem[] = experience.items;

  return (
    <section
      id="experience"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow={experience.eyebrow}
          heading={experience.heading}
        />

        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-4 w-px bg-[var(--border-subtle)] sm:left-5"
          />

          <div className="space-y-5">
            {items.map((item, idx) => (
              <EditorialReveal
                key={item.id}
                delay={idx * 0.05}
                className="relative pl-11 sm:pl-14"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-[11px] top-6 h-3 w-3 rounded-full border-2 sm:left-[15px] ${
                    item.isCurrent
                      ? "border-[var(--accent)] bg-[var(--accent)]"
                      : item.isFeatured
                        ? "border-[var(--accent)] bg-[var(--bg-page)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-page)]"
                  }`}
                />

                <article
                  className={`rounded-xl border bg-[var(--bg-surface)] p-5 transition-colors sm:p-6 ${
                    item.isCurrent
                      ? "border-[var(--accent-border)]"
                      : "border-[var(--border-subtle)] hover:border-[var(--accent-border)]"
                  }`}
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-3.5">
                      <OrgEmblem
                        logoSrc={item.logoSrc}
                        monogram={item.monogram}
                        alt={`${item.organisation} logo`}
                        size="sm"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                            {item.organisation}
                          </h3>
                          {item.isCurrent ? (
                            <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-contrast)]">
                              Current
                            </span>
                          ) : null}
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--text-primary)]">
                          {item.roles.map((role) => (
                            <span key={role.title} className="font-medium">
                              {role.title}
                              {role.duration ? (
                                <span className="ml-1 font-mono text-xs text-[var(--text-secondary)]">
                                  ({role.duration})
                                </span>
                              ) : null}
                            </span>
                          ))}
                        </div>

                        {item.location || item.workMode ? (
                          <p className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                            <MapPin className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                            <span>
                              {[item.location, item.workMode]
                                .filter(Boolean)
                                .join(" · ")}
                            </span>
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <span className="shrink-0 font-mono text-xs text-[var(--text-secondary)]">
                      {item.duration}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-3.5 text-sm text-[var(--text-secondary)]">
                    {item.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
