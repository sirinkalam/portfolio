"use client";

import {
  CalendarCheck,
  Megaphone,
  Handshake,
  Users,
  Share2,
  ClipboardList,
  type LucideIcon,
} from "lucide-react";
import { portfolioConfig, type CapabilityItem } from "@/data/portfolio";
import { EditorialReveal, SectionHeader } from "./MotionPrimitives";

const ICON_MAP: Record<CapabilityItem["icon"], LucideIcon> = {
  calendar: CalendarCheck,
  megaphone: Megaphone,
  handshake: Handshake,
  users: Users,
  share: Share2,
  clipboard: ClipboardList,
};

export function Capabilities() {
  const { capabilities } = portfolioConfig;

  return (
    <section
      id="capabilities"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow={capabilities.eyebrow}
          heading={capabilities.heading}
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.items.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <EditorialReveal key={item.id} delay={idx * 0.04}>
                <article className="group h-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--accent-border)]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </article>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
