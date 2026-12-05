"use client";

import React from "react";
import type { StoryPageIndex } from "./StoryHeader";

interface StoryRailProps {
  currentPage: StoryPageIndex;
  onNavigate: (page: StoryPageIndex) => void;
  preloaded: boolean;
}

const CHAPTERS: { index: StoryPageIndex; num: string; label: string }[] = [
  { index: 0, num: "01", label: "Overview" },
  { index: 1, num: "02", label: "Equipment" },
  { index: 2, num: "03", label: "Works & Contact" },
];

export default function StoryRail({
  currentPage,
  onNavigate,
  preloaded,
}: StoryRailProps) {
  return (
    <>
      {/* Left Vertical Chapter Spine (Desktop) */}
      <aside
        aria-label="Story chapter indicator"
        className={`fixed left-6 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-3 transition-opacity duration-300 ${
          preloaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="h-6 w-px bg-[var(--hairline-strong)]" aria-hidden="true" />

        {CHAPTERS.map((ch) => {
          const active = currentPage === ch.index;
          return (
            <button
              key={ch.index}
              type="button"
              onClick={() => onNavigate(ch.index)}
              aria-label={`Page ${ch.num}: ${ch.label}`}
              aria-current={active ? "step" : undefined}
              className="group relative flex h-8 w-8 items-center justify-center rounded-full cursor-pointer"
            >
              <span
                className={`block rounded-full transition-all duration-200 ${
                  active
                    ? "h-2.5 w-2.5 bg-[var(--solar)] ring-4 ring-[rgba(235,185,61,0.18)]"
                    : "h-1.5 w-1.5 bg-[rgba(243,234,210,0.3)] group-hover:bg-[var(--text-primary)]"
                }`}
              />
              <span className="pointer-events-none absolute left-9 whitespace-nowrap rounded-md border border-[var(--hairline-strong)] bg-[var(--bg-deep)] px-2.5 py-1 text-[12px] font-medium text-[var(--text-primary)] opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                {ch.num} · {ch.label}
              </span>
            </button>
          );
        })}

        <div className="h-6 w-px bg-[var(--hairline-strong)]" aria-hidden="true" />
      </aside>

      {/* Bottom-Right Stepper (Desktop Stage Only) */}
      <div
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-8 z-20 hidden lg:flex items-center gap-1.5 rounded-lg border border-[var(--hairline-strong)] bg-[rgba(13,17,20,0.88)] px-2 py-1 backdrop-blur-md transition-opacity duration-300 ${
          preloaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={() => onNavigate(Math.max(0, currentPage - 1) as StoryPageIndex)}
          disabled={currentPage === 0}
          aria-label="Previous page"
          className="inline-flex h-7 w-7 items-center justify-center rounded text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M4.5 9.5L8 6L11.5 9.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <span className="px-1.5 text-[12px] font-medium text-[var(--text-secondary)] tabular-nums">
          <span className="text-[var(--text-primary)]">0{currentPage + 1}</span>
          <span className="mx-1 text-[var(--text-muted)]">/</span>
          <span>03</span>
        </span>

        <button
          type="button"
          onClick={() => onNavigate(Math.min(2, currentPage + 1) as StoryPageIndex)}
          disabled={currentPage === 2}
          aria-label="Next page"
          className="inline-flex h-7 w-7 items-center justify-center rounded text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M4.5 6.5L8 10L11.5 6.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </>
  );
}
