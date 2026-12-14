"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, ArrowUpRight, Copy, Check } from "lucide-react";
import { LinkedInIcon } from "./Icons";
import { portfolioConfig } from "@/data/portfolio";
import { EditorialReveal, SectionHeader } from "./MotionPrimitives";

export function Contact() {
  const { contact } = portfolioConfig;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={contact.eyebrow}
            heading={contact.heading}
            subheading={contact.supportingText}
          />

          <EditorialReveal delay={0.08} className="flex flex-wrap gap-3">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{contact.primaryCtaLabel}</span>
            </a>

            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>{contact.secondaryCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            </a>
          </EditorialReveal>
        </div>

        <EditorialReveal
          delay={0.12}
          className="mt-10 grid gap-4 md:grid-cols-3"
        >
          {/* Email */}
          <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <div className="flex min-w-0 items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Email
                </p>
                <a
                  href={`mailto:${contact.email}`}
                  className="block truncate text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
                >
                  {contact.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="shrink-0 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* LinkedIn */}
          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--accent-border)]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <LinkedInIcon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                  LinkedIn
                </p>
                <span className="block truncate text-sm font-medium text-[var(--text-primary)]">
                  {contact.linkedinLabel}
                </span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
          </a>

          {/* Location */}
          <div className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                Location
              </p>
              <p className="text-sm font-medium text-[var(--text-primary)]">
                {contact.location}
              </p>
            </div>
          </div>

          {contact.phone ? (
            <div className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <Phone className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Phone
                </p>
                <a
                  href={`tel:${contact.phone}`}
                  className="text-sm font-medium text-[var(--text-primary)]"
                >
                  {contact.phone}
                </a>
              </div>
            </div>
          ) : null}
        </EditorialReveal>
      </div>
    </section>
  );
}
