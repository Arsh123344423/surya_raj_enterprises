"use client";

import React, { useState } from "react";
import Image from "next/image";
import { COMPANY_INFO } from "@/data/equipment";

export type StoryPageIndex = 0 | 1 | 2;

interface StoryHeaderProps {
  currentPage: StoryPageIndex;
  onNavigate: (page: StoryPageIndex) => void;
  onOpenAudit: () => void;
  preloaded: boolean;
}

const NAV_CHAPTERS: { index: StoryPageIndex; label: string }[] = [
  { index: 0, label: "Overview" },
  { index: 1, label: "Equipment" },
  { index: 2, label: "Works & Contact" },
];

export default function StoryHeader({
  currentPage,
  onNavigate,
  onOpenAudit,
  preloaded,
}: StoryHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: StoryPageIndex) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className="fixed inset-x-0 top-0 z-30 border-b border-[var(--hairline)] bg-[rgba(13,17,20,0.86)] backdrop-blur-md"
      role="banner"
    >
      <div className="mx-auto flex h-[60px] w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Brand Emblem + Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect(0)}
          aria-label="Suryaraj Fire Safety Enterprises home"
          className="inline-flex items-center gap-3 rounded-lg py-1 pr-2 text-left transition-colors hover:text-[#FBF6E8] cursor-pointer"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F3EAD2] ring-1 ring-[var(--hairline-strong)]">
            <Image
              src="/images/logo.png"
              alt="Suryaraj Fire Safety Enterprises emblem"
              width={64}
              height={64}
              className="h-full w-full object-cover"
              priority
            />
          </span>
          <span className="font-display text-[14px] min-[380px]:text-[16px] font-medium tracking-[-0.01em] text-[var(--text-primary)] whitespace-nowrap">
            Suryaraj Fire Safety
          </span>
        </button>

        {/* Center 3-Page Story Navigation */}
        <nav aria-label="Story pages" className="hidden md:flex items-center gap-1">
          {NAV_CHAPTERS.map((item, idx) => {
            const active = currentPage === item.index;
            return (
              <button
                key={item.index}
                type="button"
                onClick={() => handleSelect(item.index)}
                aria-current={active ? "page" : undefined}
                style={{
                  transitionDelay: preloaded ? "0ms" : `${60 + idx * 45}ms`,
                }}
                className={`inline-flex h-9 items-center rounded-lg px-3.5 text-[14px] font-medium transition-colors duration-150 cursor-pointer ${
                  preloaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
                } ${
                  active
                    ? "bg-[var(--bg-raised)] text-[var(--text-primary)] ring-1 ring-[var(--hairline-strong)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <a
            href={COMPANY_INFO.phoneHref}
            className="hidden lg:inline-flex h-9 items-center px-2 text-[13px] font-normal text-[var(--text-secondary)] tabular-nums transition-colors hover:text-[var(--text-primary)]"
          >
            {COMPANY_INFO.phoneDisplay}
          </a>

          <button
            type="button"
            onClick={onOpenAudit}
            className="hidden sm:inline-flex h-9 items-center rounded-lg bg-[var(--accent)] px-4 text-[13.5px] font-medium text-[var(--accent-ink)] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-colors duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98] cursor-pointer"
          >
            Request audit
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="md:hidden inline-flex h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-lg border border-[var(--hairline-strong)] bg-[var(--bg-card)] cursor-pointer"
          >
            <span
              className={`block h-[1.5px] w-4 bg-[var(--text-primary)] transition-transform duration-200 ${
                mobileOpen ? "translate-y-[3.25px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-4 bg-[var(--text-primary)] transition-transform duration-200 ${
                mobileOpen ? "-translate-y-[3.25px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--hairline)] bg-[var(--bg-deep)] px-4 py-4">
          <div className="flex flex-col gap-1">
            {NAV_CHAPTERS.map((item) => {
              const active = currentPage === item.index;
              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => handleSelect(item.index)}
                  className={`flex h-10 items-center justify-between rounded-lg px-3 text-left text-[14px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--bg-raised)] text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-card)]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[12px] text-[var(--text-muted)] tabular-nums">
                    0{item.index + 1}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex flex-col gap-2 border-t border-[var(--hairline)] pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAudit();
              }}
              className="btn-primary w-full"
            >
              Request audit
            </button>
            <a href={COMPANY_INFO.phoneHref} className="btn-secondary w-full tabular-nums">
              Call {COMPANY_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
