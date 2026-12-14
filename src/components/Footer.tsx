"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp, Mail } from "lucide-react";
import { LinkedInIcon } from "./Icons";
import { portfolioConfig } from "@/data/portfolio";

const emptySubscribe = () => () => {};

export function Footer() {
  const { footer, contact } = portfolioConfig;
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-8 text-[var(--text-primary)]">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-base font-semibold text-[var(--text-primary)]">
            {footer.name}
          </p>
          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
            {footer.tagline} &middot; &copy; {currentYear}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>

          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email</span>
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
