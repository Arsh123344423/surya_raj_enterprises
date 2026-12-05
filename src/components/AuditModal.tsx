"use client";

import React, { useState } from "react";
import { COMPANY_INFO, EQUIPMENT_CATALOG } from "@/data/equipment";

interface AuditModalProps {
  open: boolean;
  initialSubject?: string;
  onClose: () => void;
}

export default function AuditModal({
  open,
  initialSubject = "",
  onClose,
}: AuditModalProps) {
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [equipment, setEquipment] = useState(
    initialSubject || EQUIPMENT_CATALOG[0].name
  );
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Suryaraj Fire Safety Enterprises,\nFacility: ${company || "Industrial Inquiry"}\nPhone: ${phone || "N/A"}\nSystem: ${equipment}\nNotes: ${notes || "Requesting safety audit & BOM quote."}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(10,13,16,0.84)] p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90dvh] w-full max-w-[520px] overflow-y-auto rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg-card)] p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close audit request"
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

        <p className="text-[12px] font-medium text-[var(--solar)]">
          Suryaraj engineering desk
        </p>
        <h3
          id="audit-modal-title"
          className="mt-1 font-display text-[22px] font-medium leading-[1.2] text-[var(--text-primary)]"
        >
          Request safety audit and quote
        </h3>
        <p className="mt-2 text-[13.5px] leading-[1.5] text-[var(--text-secondary)]">
          Dispatched from{" "}
          <span className="text-[var(--text-primary)]">
            {COMPANY_INFO.shortAddress}
          </span>
          . Direct line:{" "}
          <a
            href={COMPANY_INFO.phoneHref}
            className="font-medium text-[var(--text-primary)] underline decoration-[var(--hairline-strong)] underline-offset-2 tabular-nums"
          >
            {COMPANY_INFO.phoneDisplay}
          </a>
        </p>

        {submitted ? (
          <div className="mt-5 rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg-raised)] p-5">
            <div className="text-[14px] font-medium text-[var(--solar)]">
              Inquiry prepared
            </div>
            <p className="mt-2 text-[13.5px] leading-[1.55] text-[var(--text-secondary)]">
              Send your specification brief to our Indore engineering desk via
              WhatsApp or call{" "}
              <span className="text-[var(--text-primary)] tabular-nums">
                {COMPANY_INFO.phoneDisplay}
              </span>{" "}
              to schedule an on-site inspection.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/919302248398?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Send on WhatsApp
              </a>
              <a href={COMPANY_INFO.phoneHref} className="btn-secondary">
                Call now
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
            <div>
              <label
                htmlFor="audit-company"
                className="block text-[12.5px] font-medium text-[var(--text-secondary)]"
              >
                Facility or company name
              </label>
              <input
                id="audit-company"
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Central Steel Works, Pithampur"
                className="mt-1.5 h-10 w-full rounded-lg border border-[var(--hairline-strong)] bg-[var(--bg-page)] px-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--solar)] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="audit-phone"
                  className="block text-[12.5px] font-medium text-[var(--text-secondary)]"
                >
                  Contact number
                </label>
                <input
                  id="audit-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98000 00000"
                  className="mt-1.5 h-10 w-full rounded-lg border border-[var(--hairline-strong)] bg-[var(--bg-page)] px-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] tabular-nums focus:border-[var(--solar)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="audit-system"
                  className="block text-[12.5px] font-medium text-[var(--text-secondary)]"
                >
                  Equipment or service
                </label>
                <select
                  id="audit-system"
                  value={equipment}
                  onChange={(e) => setEquipment(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-lg border border-[var(--hairline-strong)] bg-[var(--bg-page)] px-3 text-[14px] text-[var(--text-primary)] focus:border-[var(--solar)] focus:outline-none"
                >
                  {EQUIPMENT_CATALOG.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                  <option value="Full plant statutory audit and NOC">
                    Full plant statutory audit and NOC
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="audit-notes"
                className="block text-[12.5px] font-medium text-[var(--text-secondary)]"
              >
                Site requirements
              </label>
              <textarea
                id="audit-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Cylinder counts, hydrant riser floors, or inspection deadline"
                className="mt-1.5 w-full rounded-lg border border-[var(--hairline-strong)] bg-[var(--bg-page)] p-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--solar)] focus:outline-none"
              />
            </div>

            <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[12px] text-[var(--text-muted)] tabular-nums">
                GSTIN: {COMPANY_INFO.gstin}
              </span>
              <button type="submit" className="btn-primary">
                Prepare brief
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
