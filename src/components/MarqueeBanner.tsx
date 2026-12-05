import React from "react";

const MARQUEE_ITEMS = [
  "BIS IS 15683 Certified Extinguishers",
  "High-Volume Ring Mains 1,200+ GPM",
  "Gunmetal Landing Valves BS 336",
  "NBC 2016 Part 4 Life Safety Compliance",
  "Hydrostatic Factory Proofed at 25 Bar",
  "Automatic Deluge Monitoring Stations",
  "24/7 Hydraulic Field Support Across India",
] as const;

export default function MarqueeBanner() {
  return (
    <aside className="marquee-section" aria-label="Technical Certifications Ticker">
      <div className="marquee-track">
        {MARQUEE_ITEMS.concat(MARQUEE_ITEMS).map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-item">
            <span>{item}</span>
            <span className="marquee-dot" aria-hidden="true" />
          </span>
        ))}
      </div>
    </aside>
  );
}
