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
      className="relative border-t border-white/10 bg-[#0d0e12] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow={capabilities.eyebrow}
          heading={capabilities.heading}
          subheading={capabilities.subheading}
          theme="dark"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.items.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <EditorialReveal key={item.id} delay={idx * 0.05}>
                <article className="group relative flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#14161d] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4a253]/45 hover:bg-[#181b23]">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#d4a253]/30 bg-[#1b1e27] text-[#d4a253] transition-colors group-hover:border-[#d4a253] group-hover:bg-[#d4a253] group-hover:text-[#0d0e12]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs tracking-widest text-[#a1a6b3] transition-colors group-hover:text-[#d4a253]">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-[#f6f4ef]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#a1a6b3]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 h-px w-full bg-gradient-to-r from-[#d4a253]/40 via-white/10 to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                </article>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

