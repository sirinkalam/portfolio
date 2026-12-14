"use client";

import React, { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
  Copy,
  Check,
  Send,
} from "lucide-react";
import { LinkedInIcon } from "./Icons";
import { portfolioConfig } from "@/data/portfolio";
import { EditorialReveal, SectionHeader } from "./MotionPrimitives";

export function Contact() {
  const { contact } = portfolioConfig;
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleMailtoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Event / Collaboration Inquiry${organisation ? ` — ${organisation}` : ""}`
    );
    const body = encodeURIComponent(
      `Hi Shouvik,\n\nMy name is ${senderName || "[Your Name]"}${
        organisation ? ` from ${organisation}` : ""
      }.\n\n${message || "I would like to connect regarding an event opportunity."}\n`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 bg-[#0d0e12] py-20 text-[#f6f4ef] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column — Call to action & verified contact channels */}
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow={contact.eyebrow}
              heading={contact.heading}
              subheading={contact.supportingText}
              theme="dark"
            />

            <EditorialReveal delay={0.1} className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-md bg-[#d4a253] px-6 py-3.5 text-sm font-semibold tracking-wide text-[#0d0e12] transition-colors hover:bg-[#e1b46a]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{contact.primaryCtaLabel}</span>
              </a>

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/18 bg-[#14161d] px-6 py-3.5 text-sm font-semibold tracking-wide text-[#f6f4ef] transition-colors hover:border-[#d4a253] hover:text-[#d4a253]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>{contact.secondaryCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </EditorialReveal>

            {/* Contact detail cards */}
            <EditorialReveal delay={0.16} className="mt-10 space-y-3.5">
              {/* Email */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#14161d] p-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#d4a253]/30 bg-[#1b1e27] text-[#d4a253]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a6b3]">
                      Email{" "}
                      {contact.emailIsPlaceholder ? "(Editable Placeholder)" : ""}
                    </p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-sm font-semibold text-[#f6f4ef] hover:text-[#d4a253]"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded border border-white/12 bg-[#1b1e27] px-3 py-1.5 text-xs font-medium text-[#f6f4ef] transition-colors hover:border-[#d4a253]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#14161d] p-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#d4a253]/30 bg-[#1b1e27] text-[#d4a253]">
                    <LinkedInIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a6b3]">
                      LinkedIn{" "}
                      {contact.linkedinIsPlaceholder
                        ? "(Editable Placeholder)"
                        : ""}
                    </p>
                    <a
                      href={contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-[#f6f4ef] hover:text-[#d4a253]"
                    >
                      {contact.linkedinLabel}
                    </a>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#a1a6b3]"
                  aria-hidden="true"
                />
              </div>

              {/* Location */}
              <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#14161d] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#d4a253]/30 bg-[#1b1e27] text-[#d4a253]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a6b3]">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-[#f6f4ef]">
                    {contact.location}
                  </p>
                </div>
              </div>

              {/* Phone — rendered only if provided */}
              {contact.phone ? (
                <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#14161d] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#d4a253]/30 bg-[#1b1e27] text-[#d4a253]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a6b3]">
                      Phone
                    </p>
                    <a
                      href={`tel:${contact.phone}`}
                      className="text-sm font-semibold text-[#f6f4ef]"
                    >
                      {contact.phone}
                    </a>
                  </div>
                </div>
              ) : null}
            </EditorialReveal>
          </div>

          {/* Right column — Direct Mailto Composer */}
          <div className="lg:col-span-6">
            <EditorialReveal
              delay={0.14}
              className="rounded-xl border border-white/12 bg-[#14161d] p-6 shadow-xl sm:p-8"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d4a253]">
                Direct Brief Composer
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#f6f4ef]">
                Send an Opportunity or Collaboration Note
              </h3>
              <p className="mt-2 text-sm text-[#a1a6b3]">
                Draft your inquiry below and open it directly in your email client.
              </p>

              <form onSubmit={handleMailtoSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#a1a6b3]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Recruiter or Team Lead"
                      className="mt-1.5 w-full rounded-md border border-white/12 bg-[#0d0e12] px-3.5 py-2.5 text-sm text-[#f6f4ef] placeholder:text-[#a1a6b3]/50 focus:border-[#d4a253] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#a1a6b3]"
                    >
                      Organisation / Event
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={organisation}
                      onChange={(e) => setOrganisation(e.target.value)}
                      placeholder="Agency, Fest, or Team"
                      className="mt-1.5 w-full rounded-md border border-white/12 bg-[#0d0e12] px-3.5 py-2.5 text-sm text-[#f6f4ef] placeholder:text-[#a1a6b3]/50 focus:border-[#d4a253] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#a1a6b3]"
                  >
                    Role / Collaboration Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about the event, internship, PR/outreach role, or partnership opportunity..."
                    className="mt-1.5 w-full rounded-md border border-white/12 bg-[#0d0e12] px-3.5 py-2.5 text-sm text-[#f6f4ef] placeholder:text-[#a1a6b3]/50 focus:border-[#d4a253] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#d4a253] px-5 py-3.5 text-sm font-semibold text-[#0d0e12] transition-colors hover:bg-[#e1b46a]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Compose Email</span>
                </button>
              </form>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
