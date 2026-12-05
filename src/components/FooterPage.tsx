"use client";

import React from "react";
import Image from "next/image";
import {
  COMPANY_INFO,
  EQUIPMENT_CATALOG,
  STATUTORY_STANDARDS,
  TRACK_RECORD_METRICS,
} from "@/data/equipment";
import type { StoryPageIndex } from "./StoryHeader";

interface FooterPageProps {
  active: boolean;
  onNavigate: (page: StoryPageIndex) => void;
  onInspectEquipment: (equipmentId: string) => void;
  onOpenAudit: () => void;
}

export default function FooterPage({
  active,
  onNavigate,
  onInspectEquipment,
  onOpenAudit,
}: FooterPageProps) {
  const posClass = active ? "is-active" : "is-below";

  return (
    <section
      id="footer"
      aria-labelledby="footer-title"
      className={`page-panel page-panel-scroll ${posClass}`}
    >
      <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[1380px] flex-col justify-between px-4 pt-[48px] pb-[36px] sm:px-8 sm:pt-[64px] sm:pb-[48px] lg:pt-[80px] lg:pb-[60px] lg:pl-20 lg:pr-12">
        {/* Top Story Finale: Audit CTA + Track Record */}
        <div className="my-auto grid grid-cols-1 items-end gap-6 border-b border-[var(--hairline)] pb-5 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[var(--solar)]">
              Indore works &amp; statutory audits
            </p>
            <h2
              id="footer-title"
              className="mt-2 font-display text-[clamp(28px,3.4vw,44px)] font-medium leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]"
            >
              Equip your facility with code-compliant fire protection
            </h2>
            <p className="mt-3 max-w-[36rem] text-[14.5px] leading-[1.55] text-[var(--text-secondary)]">
              Annual extinguisher refilling, 25 Bar hydrostatic testing, and
              turnkey hydrant commissioning across Madhya Pradesh and India.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button type="button" onClick={onOpenAudit} className="btn-primary w-full min-[420px]:w-auto">
                <span>Schedule site audit</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 12L12 4M6 4H12V10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <a
                href={COMPANY_INFO.phoneHref}
                className="btn-secondary w-full min-[420px]:w-auto tabular-nums"
              >
                Call {COMPANY_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          {/* 4 Uniform-Height Track Record Metrics */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {TRACK_RECORD_METRICS.map((m) => (
              <div
                key={m.desc}
                className="flex flex-col justify-between rounded-xl border border-[var(--hairline)] bg-[var(--bg-card)] p-4"
              >
                <div className="font-display text-[26px] sm:text-[28px] font-medium leading-none text-[var(--text-primary)] tabular-nums">
                  {m.num}
                  <span className="text-[var(--solar)]">{m.unit}</span>
                </div>
                <div className="mt-2 text-[12.5px] text-[var(--text-secondary)]">
                  {m.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Architectural Footer */}
        <footer className="pt-5" aria-label="Company footer">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand & Indore Works Info */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F3EAD2] ring-1 ring-[var(--hairline-strong)]">
                  <Image
                    src="/images/logo.png"
                    alt="Suryaraj Fire Safety Enterprises emblem"
                    width={80}
                    height={80}
                    className="h-full w-full object-cover"
                  />
                </span>
                <div>
                  <div className="font-display text-[15px] font-medium text-[var(--text-primary)]">
                    {COMPANY_INFO.name}
                  </div>
                  <div className="text-[12px] text-[var(--solar)]">
                    {COMPANY_INFO.tagline}
                  </div>
                </div>
              </div>

              <p className="max-w-[38ch] text-[13px] leading-[1.52] text-[var(--text-secondary)]">
                {COMPANY_INFO.subline}. Supplying BIS-certified extinguishers,
                hose reels, hydrant networks, and statutory inspections.
              </p>

              <div className="flex flex-col gap-1 text-[12.5px] text-[var(--text-secondary)]">
                <div>
                  <span className="text-[var(--text-primary)]">Address:</span>{" "}
                  {COMPANY_INFO.address}
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-1 tabular-nums">
                  <span>
                    <span className="text-[var(--text-primary)]">Phone:</span>{" "}
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="underline decoration-[var(--hairline-strong)] underline-offset-2 hover:text-[var(--text-primary)]"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </span>
                  <span>
                    <span className="text-[var(--text-primary)]">GSTIN:</span>{" "}
                    {COMPANY_INFO.gstin}
                  </span>
                </div>
              </div>
            </div>

            {/* Equipment Quick Links */}
            <div className="lg:col-span-3">
              <div className="text-[12px] font-medium text-[var(--text-primary)]">
                Equipment systems
              </div>
              <ul className="mt-2.5 flex flex-col gap-2 text-[13px] text-[var(--text-secondary)]">
                {EQUIPMENT_CATALOG.map((eq) => (
                  <li key={eq.id}>
                    <button
                      type="button"
                      onClick={() => onInspectEquipment(eq.id)}
                      className="text-left transition-colors hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      {eq.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Standards Column */}
            <div className="lg:col-span-2">
              <div className="text-[12px] font-medium text-[var(--text-primary)]">
                Standards
              </div>
              <ul className="mt-2.5 flex flex-col gap-2 text-[13px] text-[var(--text-secondary)]">
                {STATUTORY_STANDARDS.map((std) => (
                  <li key={std}>{std}</li>
                ))}
              </ul>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-2">
              <div className="text-[12px] font-medium text-[var(--text-primary)]">
                Pages
              </div>
              <ul className="mt-2.5 flex flex-col gap-2 text-[13px] text-[var(--text-secondary)]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate(0)}
                    className="transition-colors hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    Overview
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate(1)}
                    className="transition-colors hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    Equipment catalog
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenAudit}
                    className="transition-colors hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    Request site audit
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Standards Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline)] pt-4 lg:pr-28 text-[12px] text-[var(--text-muted)]">
            <p>
              &copy;&nbsp;{new Date().getFullYear()} {COMPANY_INFO.name}. All
              rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <span>BIS ISI Approved</span>
              <span aria-hidden="true">·</span>
              <span>NFPA Compliant</span>
              <span aria-hidden="true">·</span>
              <span>Make in India</span>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
