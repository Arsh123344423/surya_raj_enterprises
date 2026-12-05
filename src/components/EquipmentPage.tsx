"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  EQUIPMENT_CATALOG,
  type EquipmentCategory,
  type EquipmentItem,
} from "@/data/equipment";

interface EquipmentPageProps {
  active: boolean;
  directionState: "above" | "active" | "below";
  selectedEquipmentId: string | null;
  onSelectEquipment: (id: string | null) => void;
  onGoFooter: () => void;
  onRequestQuoteFor: (equipmentName: string) => void;
}

const FILTER_TABS: { key: EquipmentCategory; label: string }[] = [
  { key: "all", label: "All systems" },
  { key: "portable", label: "Extinguishers" },
  { key: "hydrant", label: "Hose & hydrants" },
  { key: "suppression", label: "Cabinets" },
];

export default function EquipmentPage({
  active,
  directionState,
  selectedEquipmentId,
  onSelectEquipment,
  onGoFooter,
  onRequestQuoteFor,
}: EquipmentPageProps) {
  const [filter, setFilter] = useState<EquipmentCategory>("all");

  const filteredItems = useMemo(() => {
    if (filter === "all") return EQUIPMENT_CATALOG;
    return EQUIPMENT_CATALOG.filter((item) => item.category === filter);
  }, [filter]);

  const activeSpecItem: EquipmentItem | null = useMemo(() => {
    if (!selectedEquipmentId) return null;
    return EQUIPMENT_CATALOG.find((item) => item.id === selectedEquipmentId) ?? null;
  }, [selectedEquipmentId]);

  const posClass =
    directionState === "active"
      ? "is-active"
      : directionState === "above"
        ? "is-above"
        : "is-below";

  return (
    <section
      id="equipment"
      aria-labelledby="equipment-title"
      className={`page-panel page-panel-scroll ${posClass}`}
    >
      <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[1380px] flex-col justify-center px-4 py-[48px] sm:px-8 sm:py-[64px] lg:py-0 lg:pt-[80px] lg:pb-[60px] lg:pl-20 lg:pr-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative & Hydraulic Proof Column */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <p className="text-[13px] font-medium text-[var(--solar)]">
              Fire safety equipment
            </p>

            <h2
              id="equipment-title"
              className="mt-2 font-display text-[clamp(28px,3.2vw,42px)] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--text-primary)]"
            >
              Certified hardware for critical facilities
            </h2>

            <p className="mt-3 max-w-[34rem] text-[14.5px] leading-[1.55] text-[var(--text-secondary)]">
              Every cylinder, automatic hose reel, recessed hydrant cabinet, and
              gunmetal landing valve in our inventory ships hydrostatically
              tested for immediate industrial response.
            </p>

            {/* Category Filter Tabs */}
            <div
              className="mt-5 flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter fire safety equipment"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setFilter(tab.key)}
                    className={`inline-flex h-9 items-center rounded-lg px-3.5 text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? "bg-[var(--accent)] text-[var(--accent-ink)] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
                        : "border border-[var(--hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--hairline-strong)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Compact Hydraulic Telemetry Strip */}
            <div className="mt-5 grid w-full max-w-[420px] grid-cols-3 gap-2.5 sm:gap-4 rounded-xl border border-[var(--hairline)] bg-[var(--bg-card)] p-3.5 sm:p-4">
              <div>
                <div className="font-display text-[18px] min-[390px]:text-[21px] font-medium leading-none text-[var(--text-primary)] tabular-nums">
                  1,200+
                </div>
                <div className="mt-1.5 text-[11.5px] sm:text-[12px] text-[var(--text-muted)]">
                  GPM deluge
                </div>
              </div>
              <div className="border-l border-[var(--hairline)] pl-2.5 sm:pl-4">
                <div className="font-display text-[18px] min-[390px]:text-[21px] font-medium leading-none text-[var(--text-primary)] tabular-nums">
                  25 Bar
                </div>
                <div className="mt-1.5 text-[11.5px] sm:text-[12px] text-[var(--text-muted)]">
                  Proof rating
                </div>
              </div>
              <div className="border-l border-[var(--hairline)] pl-2.5 sm:pl-4">
                <div className="font-display text-[18px] min-[390px]:text-[21px] font-medium leading-none text-[var(--text-primary)] tabular-nums">
                  &lt; 6s
                </div>
                <div className="mt-1.5 text-[11.5px] sm:text-[12px] text-[var(--text-muted)]">
                  Activation
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onGoFooter}
              className="mt-5 inline-flex items-center gap-2 text-[13.5px] font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--solar)] cursor-pointer"
            >
              <span>Indore works &amp; contact</span>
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
          </div>

          {/* Right Equipment 2x2 Grid */}
          <div className="lg:col-span-7">
            <div
              className={`grid gap-3.5 ${
                filteredItems.length === 1
                  ? "grid-cols-1 max-w-[440px]"
                  : "grid-cols-1 sm:grid-cols-2"
              }`}
            >
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="equip-card flex flex-col p-2.5"
                >
                  {/* Nested Image Container (outer 12px - 10px pad -> 8px inner radius) */}
                  <div className="relative h-[168px] sm:h-[136px] lg:h-[124px] w-full overflow-hidden rounded-lg bg-[#0E1317]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 360px"
                      className={
                        item.imageMode === "contain"
                          ? "object-contain p-3"
                          : "object-cover"
                      }
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1317]/75 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Equipment Text Content */}
                  <div className="flex flex-1 flex-col justify-between pt-2.5 px-1 pb-0.5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[12px] text-[var(--text-muted)]">
                        <span>{item.categoryLabel}</span>
                        <span className="tabular-nums">{item.standard}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-[16px] font-medium leading-[1.25] text-[var(--text-primary)]">
                        {item.name}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.48] text-[var(--text-secondary)]">
                        {item.shortDesc}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[var(--hairline)] pt-2.5">
                      <span className="text-[12px] text-[var(--text-muted)] tabular-nums">
                        {item.highlightMetric}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectEquipment(item.id)}
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--solar)] cursor-pointer"
                      >
                        <span>Specifications</span>
                        <svg
                          width="14"
                          height="14"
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
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Equipment Specification Modal */}
      {activeSpecItem && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-[rgba(10,13,16,0.84)] p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="spec-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onSelectEquipment(null);
          }}
        >
          <div className="relative max-h-[88dvh] w-full max-w-[760px] overflow-y-auto rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg-card)] p-5 sm:p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => onSelectEquipment(null)}
              aria-label="Close specifications"
              className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--hairline-strong)] bg-[var(--bg-raised)] text-[var(--text-primary)] hover:border-[var(--text-secondary)] cursor-pointer"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M2.5 2.5L11.5 11.5M11.5 2.5L2.5 11.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-5 relative min-h-[220px] overflow-hidden rounded-xl border border-[var(--hairline)] bg-[#0E1317]">
                <Image
                  src={activeSpecItem.image}
                  alt={activeSpecItem.imageAlt}
                  fill
                  sizes="340px"
                  className={
                    activeSpecItem.imageMode === "contain"
                      ? "object-contain p-4"
                      : "object-cover"
                  }
                />
              </div>

              <div className="md:col-span-7 flex flex-col">
                <span className="text-[12px] font-medium text-[var(--solar)] tabular-nums">
                  {activeSpecItem.code} · {activeSpecItem.standard}
                </span>
                <h3
                  id="spec-modal-title"
                  className="mt-1 font-display text-[22px] font-medium leading-[1.2] text-[var(--text-primary)]"
                >
                  {activeSpecItem.name}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.55] text-[var(--text-secondary)]">
                  {activeSpecItem.fullDesc}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 border-y border-[var(--hairline)] py-3.5">
                  {activeSpecItem.specs.map((spec) => (
                    <div key={spec.label}>
                      <div className="text-[11.5px] text-[var(--text-muted)]">
                        {spec.label}
                      </div>
                      <div className="mt-0.5 text-[13px] font-medium text-[var(--text-primary)] tabular-nums">
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3.5">
                  <div className="text-[12px] text-[var(--text-muted)]">
                    Recommended deployments
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeSpecItem.applications.map((app) => (
                      <span
                        key={app}
                        className="rounded-md border border-[var(--hairline)] bg-[var(--bg-raised)] px-2.5 py-1 text-[12px] text-[var(--text-secondary)]"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const name = activeSpecItem.name;
                      onSelectEquipment(null);
                      onRequestQuoteFor(name);
                    }}
                    className="btn-primary"
                  >
                    Request BOM quote
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectEquipment(null)}
                    className="btn-secondary"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
