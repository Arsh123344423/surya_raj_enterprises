"use client";

import React from "react";
import { HERO_CAPTIONS } from "@/data/equipment";

interface HeroPageProps {
  active: boolean;
  preloaded: boolean;
  onExploreEquipment: () => void;
  onOpenAudit: () => void;
}

const WORDMARK_LETTERS = ["S", "U", "R", "Y", "A", "R", "A", "J"];
const LETTER_DELAYS = [160, 200, 260, 230, 210, 290, 250, 310];

export default function HeroPage({
  active,
  preloaded,
  onExploreEquipment,
  onOpenAudit,
}: HeroPageProps) {
  const positionClass = active ? "is-active" : "is-above";

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className={`page-panel page-panel-scroll ${positionClass}`}
    >
      {/* Quiet architectural floor wordmark */}
      <div className="hero-watermark-wrap" aria-hidden="true">
        <div className="hero-watermark">
          {WORDMARK_LETTERS.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              className="hero-watermark-letter"
              style={{
                transitionDelay: preloaded ? "0ms" : `${LETTER_DELAYS[idx]}ms`,
              }}
            >
              {char}
            </span>
          ))}
        </div>
      </div>

      {/* Main Hero Container */}
      <div className="relative z-10 mx-auto flex min-h-[100dvh] lg:min-h-full w-full max-w-[1380px] flex-col justify-between px-4 pt-[84px] pb-[32px] sm:px-8 sm:pt-[96px] sm:pb-[48px] lg:pt-[108px] lg:pb-[76px] lg:pl-20 lg:pr-12">
        <div className="my-auto max-w-[640px]">
          
          <h1
            id="hero-title"
            className="font-display text-[clamp(36px,4.4vw,64px)] font-medium leading-[1.04] tracking-[-0.025em] text-[var(--text-primary)]"
          >
            <span className="mask-clip pb-1">
              <span
                className="mask-line"
                style={{ transitionDelay: preloaded ? "0ms" : "130ms" }}
              >
                Industrial fire defense,
              </span>
            </span>
            <span className="mask-clip pb-1">
              <span
                className="mask-line"
                style={{ transitionDelay: preloaded ? "0ms" : "190ms" }}
              >
                engineered for zero failure
              </span>
            </span>
          </h1>

          <div className="mask-clip mt-4">
            <p
              className="mask-line max-w-[34rem] text-[16px] sm:text-[18px] font-normal leading-[1.55] text-[var(--text-secondary)]"
              style={{ transitionDelay: preloaded ? "0ms" : "240ms" }}
            >
              BIS-certified extinguishers, automatic hose reels, and forged
              gunmetal landing valves tested to{" "}
              <span className="text-[var(--text-primary)] tabular-nums">
                25 Bar
              </span>{" "}
              hydraulic proof.
            </p>
          </div>

          {/* One primary and one secondary action */}
          <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExploreEquipment}
              className="btn-primary w-full min-[420px]:w-auto"
            >
              <span>Explore equipment</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8 3.5V12.5M8 12.5L4.5 9M8 12.5L11.5 9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={onOpenAudit}
              className="btn-secondary w-full min-[420px]:w-auto"
            >
              Request audit
            </button>
          </div>

          {/* Quiet certification metadata strip — uniform 16px stroke 1.5 icons */}
          <div
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[var(--text-secondary)]"
            role="list"
            aria-label="Key certifications"
          >
            <div className="flex items-center gap-2" role="listitem">
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className="text-[var(--text-muted)]"
              >
                <path
                  d="M10 2.5L4 5.5V10C4 14.2 6.8 17.6 10 18.5C13.2 17.6 16 14.2 16 10V5.5L10 2.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M7.5 10L9 11.5L12.5 8.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span>BIS IS 1641 &amp; 15683</span>
            </div>

            <div className="flex items-center gap-2" role="listitem">
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className="text-[var(--text-muted)]"
              >
                <circle
                  cx="10"
                  cy="10"
                  r="7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M10 6.5V10.5L12.5 12.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span className="tabular-nums">25 Bar hydraulic proof</span>
            </div>

            <div className="flex items-center gap-2" role="listitem">
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className="text-[var(--text-muted)]"
              >
                <rect
                  x="3"
                  y="4"
                  width="14"
                  height="12"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M6 8h8M6 11.5h5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span>NFPA 10 &amp; 24 compliant</span>
            </div>
          </div>
        </div>

        {/* Bottom 4-item story ledger */}
        <div className="mt-8 grid grid-cols-1 min-[420px]:grid-cols-2 gap-4 border-t border-[var(--hairline)] pt-4 md:grid-cols-4 lg:mt-6 lg:gap-6 lg:pr-28">
          {HERO_CAPTIONS.map((cap, i) => (
            <div key={cap.num} className="overflow-hidden">
              <div
                className="mask-line flex items-center gap-3"
                style={{ transitionDelay: preloaded ? "0ms" : `${280 + i * 45}ms` }}
              >
                <span className="font-display text-[22px] sm:text-[24px] font-normal leading-none text-[var(--text-primary)] tabular-nums">
                  {cap.num}
                </span>
                <span className="border-l border-[var(--hairline-strong)] pl-3 text-[12px] leading-[1.35] text-[var(--text-secondary)]">
                  {cap.line1}
                  <br />
                  {cap.line2}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
