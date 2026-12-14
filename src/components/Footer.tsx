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
    <footer className="border-t border-white/10 bg-[#090a0d] py-12 text-[#f6f4ef]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-xl font-semibold tracking-tight text-[#f6f4ef]">
              {footer.name}
            </p>
            <p className="mt-1.5 text-sm text-[#a1a6b3]">{footer.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/12 bg-[#14161d] px-4 py-2 text-xs font-medium text-[#f6f4ef] transition-colors hover:border-[#d4a253] hover:text-[#d4a253]"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded-md border border-white/12 bg-[#14161d] px-4 py-2 text-xs font-medium text-[#f6f4ef] transition-colors hover:border-[#d4a253] hover:text-[#d4a253]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{contact.email}</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#d4a253]/40 bg-[#d4a253]/10 px-4 py-2 text-xs font-semibold text-[#d4a253] transition-colors hover:bg-[#d4a253] hover:text-[#0d0e12]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-[#a1a6b3] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {footer.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#a1a6b3]/80">
            {contact.location}
          </p>
        </div>
      </div>
    </footer>
  );
}

