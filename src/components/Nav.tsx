"use client";

import React, { useState, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import CardNav, { type CardNavCta, type CardNavItem, type CardNavLink } from "./CardNav";

interface NavProps {
  loaded?: boolean;
}

const QUICK_LINKS: CardNavLink[] = [
  { label: "Products", href: "#products", ariaLabel: "Jump to Product Catalog" },
  { label: "Solutions", href: "#solutions", ariaLabel: "Jump to Infrastructure Solutions" },
  { label: "About", href: "#about", ariaLabel: "Jump to About Suryaraj" },
];

const NAV_ITEMS: CardNavItem[] = [
  {
    label: "Systems & Catalog",
    description: "Industrial hydrants, landing valves, and suppression hardware.",
    bgColor: "#1B232C",
    textColor: "#FFFFFF",
    links: [
      { label: "Product Catalog", href: "#products", ariaLabel: "Explore Product Catalog" },
      { label: "Deluge & Infrastructure", href: "#solutions", ariaLabel: "View Infrastructure Solutions" },
      { label: "Client Case Studies", href: "#testimonials", ariaLabel: "View Client Case Studies" },
    ],
  },
  {
    label: "Standards & Proof",
    description: "BIS IS 908, IS 15683, and NFPA certified engineering.",
    bgColor: "#212B36",
    textColor: "#FFFFFF",
    links: [
      { label: "Statutory Certifications", href: "#certifications", ariaLabel: "View Statutory Certifications" },
      { label: "Audit & Track Record", href: "#about", ariaLabel: "View 25-Year Track Record" },
      { label: "Client Case Studies", href: "#testimonials", ariaLabel: "Read Client Case Studies" },
    ],
  },
  {
    label: "Emergency & Works",
    description: "Turnkey commissioning, flow tests, and 24/7 support.",
    bgColor: "#A30015",
    textColor: "#FFFFFF",
    links: [
      { label: "Request Safety Audit", href: "#contact", ariaLabel: "Request an On-Site Safety Audit" },
      { label: "Get a Quote", href: "#contact", ariaLabel: "Request an Engineering Quote" },
      { label: "Emergency Works", href: "#contact", ariaLabel: "Contact Emergency Works Support" },
    ],
  },
];

const NAV_CTA: CardNavCta = {
  href: "#contact",
  ariaLabel: "Request an Engineering Quote",
  label: (
    <span className="inline-flex h-full w-full items-stretch rounded-[8px] overflow-hidden text-white">
      <span className="inline-flex flex-1 items-center justify-center bg-[#C8001A] px-3.5 text-[12px] font-bold uppercase tracking-[0.07em]">
        Get a Quote
      </span>
      <span
        className="inline-flex items-center justify-center bg-[#A30015] px-3 border-l border-white/15"
        aria-hidden="true"
      >
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style={{ width: 11, height: 11 }} focusable="false">
          <path
            d="M2 10L10 2M10 2H4M10 2V8"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </span>
  ),
};

const CARD_NAV_STYLE = {
  "--cn-max": "1280px",
  "--cn-bar": "60px",
  "--cn-inset": "8px",
  "--cn-gap": "10px",
  "--cn-radius": "14px",
  "--cn-logo": "36px",
  "--cn-panel": "rgba(19, 25, 32, 0.88)",
  "--cn-solid": "#131920",
  "--cn-text": "#FFFFFF",
  "--cn-muted": "#9EACB9",
  "--cn-hover": "rgba(255, 255, 255, 0.08)",
  "--cn-ring": "#38BDF8",
  "--cn-edge": "rgba(255, 255, 255, 0.12)",
  "--cn-highlight": "rgba(255, 255, 255, 0.10)",
  "--cn-shadow": "0 16px 40px -12px rgba(0, 0, 0, 0.65), 0 4px 12px -2px rgba(0, 0, 0, 0.45)",
  "--cn-cta": "#C8001A",
  "--cn-cta-ink": "#FFFFFF",
  "--cn-cta-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 6px 16px -6px rgba(200, 0, 26, 0.55)",
  "--cn-cta-hover": "brightness(1.12)",
} as CSSProperties;

export default function Nav({ loaded = true }: NavProps) {
  const [open, setOpen] = useState(false);

  const logo = (
    <span className="inline-flex min-w-0 items-center gap-2 sm:gap-2.5 text-white">
      <span
        className="flex h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 shrink-0 items-center justify-center rounded-full overflow-hidden ring-1 ring-white/25 bg-[#FFF5D6]"
        aria-hidden="true"
      >
        <Image src="/images/logo.png" alt="" width={72} height={72} className="h-full w-full object-cover" />
      </span>
      <span className="font-[var(--font-heading)] whitespace-nowrap text-[14px] min-[390px]:text-[15px] sm:text-[17px] md:text-[19px] font-black uppercase tracking-[-0.02em] leading-none text-white">
        Suryaraj Fire Safety
      </span>
    </span>
  );

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[3px] transition-opacity duration-200"
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
      )}
      <header
        className={`fixed inset-x-0 top-0 z-50 px-2.5 pt-2.5 sm:px-5 sm:pt-3.5 transition-opacity duration-300 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        role="banner"
      >
        <CardNav
          logo={logo}
          logoAlt="Suryaraj Fire Safety Home"
          logoHref="/"
          items={NAV_ITEMS}
          quickLinks={QUICK_LINKS}
          cta={NAV_CTA}
          theme="dark"
          surface="glass"
          openOn="click"
          cardEffect="rise"
          cardHeight={192}
          maxWidth={1280}
          menuLabel={true}
          intro={false}
          open={open}
          onOpenChange={setOpen}
          linkComponent={Link}
          ariaLabel="Main navigation"
          style={CARD_NAV_STYLE}
        />
      </header>
    </>
  );
}
