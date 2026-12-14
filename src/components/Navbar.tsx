"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", ...portfolioConfig.nav.map((item) => item.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#0d0e12]/90 backdrop-blur-md"
          : "border-b border-transparent bg-[#0d0e12]/70 backdrop-blur-sm"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#d4a253] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0d0e12]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#hero"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Shouvik Datta — Back to top"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-[#d4a253]/40 bg-[#14161d] font-display text-xs font-semibold tracking-widest text-[#d4a253] transition-colors group-hover:border-[#d4a253] group-hover:bg-[#d4a253] group-hover:text-[#0d0e12]">
            {portfolioConfig.profile.monogram}
          </span>
          <div className="hidden sm:block">
            <span className="block font-display text-sm font-semibold tracking-tight text-[#f6f4ef]">
              {portfolioConfig.profile.name}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a6b3]">
              Event Organising &amp; PR
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {portfolioConfig.nav.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative rounded-md px-3.5 py-2 text-xs font-medium tracking-wide transition-colors ${
                  isActive
                    ? "text-[#f6f4ef]"
                    : "text-[#a1a6b3] hover:text-[#f6f4ef]"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-md border border-white/10 bg-white/[0.06]"
                  />
                ) : null}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-md border border-[#d4a253]/50 bg-[#d4a253]/10 px-4 py-2 text-xs font-semibold tracking-wide text-[#d4a253] transition-all hover:border-[#d4a253] hover:bg-[#d4a253] hover:text-[#0d0e12] sm:inline-flex"
          >
            <span>Let&apos;s Collaborate</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/12 bg-[#14161d] text-[#f6f4ef] transition-colors hover:border-[#d4a253]/50 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#0d0e12] lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8">
              {portfolioConfig.nav.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-white/[0.06] text-[#d4a253]"
                        : "text-[#a1a6b3] hover:bg-white/[0.04] hover:text-[#f6f4ef]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[10px] uppercase tracking-widest opacity-60">
                      →
                    </span>
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-md bg-[#d4a253] px-4 py-2.5 text-sm font-semibold text-[#0d0e12]"
              >
                <span>Let&apos;s Collaborate</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

