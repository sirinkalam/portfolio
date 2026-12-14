"use client";

import { MapPin, Briefcase, CheckCircle2, Sparkles } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { EditorialReveal, SectionHeader } from "./MotionPrimitives";
import { OrgEmblem } from "./OrgEmblem";

export function ExperienceTimeline() {
  const { experience } = portfolioConfig;

  return (
    <section
      id="experience"
      className="relative bg-[#f6f4ef] py-20 text-[#14161d] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={experience.eyebrow}
            heading={experience.heading}
            subheading={experience.subheading}
            theme="light"
          />
          <EditorialReveal delay={0.1} className="shrink-0">
            <div className="inline-flex items-center gap-2 rounded-md border border-[#14161d]/12 bg-white px-4 py-2.5 text-xs font-medium text-[#525763]">
              <Briefcase className="h-4 w-4 text-[#9c6a1c]" aria-hidden="true" />
              <span>2025 – 2026 Organisational Timeline</span>
            </div>
          </EditorialReveal>
        </div>

        {/* Vertical Editorial Timeline */}
        <div className="relative mt-14">
          {/* Continuous vertical spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-5 top-4 w-px bg-gradient-to-b from-[#9c6a1c] via-[#14161d]/20 to-transparent sm:left-7"
          />

          <div className="space-y-8">
            {experience.items.map((item, idx) => {
              const isPriority = Boolean(item.isFeatured);
              return (
                <EditorialReveal
                  key={item.id}
                  delay={idx * 0.06}
                  className="relative pl-14 sm:pl-20"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-[13px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:left-[21px] ${
                      item.isCurrent
                        ? "border-[#9c6a1c] bg-[#9c6a1c] ring-4 ring-[#9c6a1c]/20"
                        : isPriority
                          ? "border-[#9c6a1c] bg-[#f6f4ef]"
                          : "border-[#14161d]/35 bg-[#f6f4ef]"
                    }`}
                  >
                    {item.isCurrent ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    ) : null}
                  </span>

                  <article
                    className={`rounded-xl border transition-all duration-300 ${
                      item.isCurrent
                        ? "border-[#9c6a1c]/45 bg-white p-6 shadow-md sm:p-8"
                        : isPriority
                          ? "border-[#14161d]/15 bg-white p-6 shadow-sm hover:border-[#9c6a1c]/40 sm:p-8"
                          : "border-[#14161d]/12 bg-white/75 p-5 hover:border-[#14161d]/25 hover:bg-white sm:p-6"
                    }`}
                  >
                    {/* Card top row */}
                    <div className="flex flex-col justify-between gap-4 border-b border-[#14161d]/10 pb-5 sm:flex-row sm:items-start">
                      <div className="flex items-start gap-4">
                        <OrgEmblem
                          logoSrc={item.logoSrc}
                          monogram={item.monogram}
                          alt={`${item.organisation} logo`}
                          theme="light"
                          size={isPriority ? "md" : "sm"}
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3
                              className={`font-display font-semibold tracking-tight text-[#14161d] ${
                                isPriority ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
                              }`}
                            >
                              {item.organisation}
                            </h3>
                            {item.isCurrent ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#9c6a1c] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                                <Sparkles className="h-3 w-3" aria-hidden="true" />
                                Current Leadership
                              </span>
                            ) : isPriority ? (
                              <span className="rounded-full border border-[#9c6a1c]/35 bg-[#9c6a1c]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#9c6a1c]">
                                Key Experience
                              </span>
                            ) : null}
                          </div>

                          {/* Roles list */}
                          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                            {item.roles.map((role) => (
                              <div
                                key={`${role.title}-${role.duration}`}
                                className="flex items-center gap-2 text-sm"
                              >
                                <span className="font-semibold text-[#14161d]">
                                  {role.title}
                                </span>
                                {item.roles.length > 1 ? (
                                  <span className="font-mono text-xs text-[#525763]">
                                    ({role.duration})
                                  </span>
                                ) : null}
                              </div>
                            ))}
                          </div>

                          {item.location || item.workMode ? (
                            <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#525763]">
                              <MapPin className="h-3.5 w-3.5 text-[#9c6a1c]" aria-hidden="true" />
                              <span>
                                {[item.location, item.workMode]
                                  .filter(Boolean)
                                  .join(" · ")}
                              </span>
                            </p>
                          ) : null}
                        </div>
                      </div>

                      <div className="shrink-0 sm:text-right">
                        <span className="inline-block rounded border border-[#14161d]/12 bg-[#f6f4ef] px-3 py-1 font-mono text-xs font-medium text-[#14161d]">
                          {item.duration}
                        </span>
                      </div>
                    </div>

                    {/* Description + Responsibilities */}
                    <div className="mt-5 grid gap-6 lg:grid-cols-12">
                      <div className="lg:col-span-5">
                        <p className="text-sm leading-relaxed text-[#3f4450] sm:text-[0.95rem]">
                          {item.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded border border-[#14161d]/10 bg-[#f6f4ef] px-2.5 py-1 text-[11px] font-medium text-[#525763]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="lg:col-span-7">
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9c6a1c]">
                          Responsibilities &amp; Focus Areas
                        </p>
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                          {item.responsibilities.map((resp) => (
                            <li
                              key={resp}
                              className="flex items-start gap-2 text-sm text-[#3f4450]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#9c6a1c]"
                                aria-hidden="true"
                              />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </EditorialReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

