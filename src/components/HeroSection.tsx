import React from "react";
import Image from "next/image";

interface HeroSectionProps {
  loaded?: boolean;
}

export default function HeroSection({ loaded = true }: HeroSectionProps) {
  return (
    <section
      className={`hero-section transition-opacity duration-500 ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
      id="hero"
      aria-labelledby="hero-title"
    >
      {/* Full-bleed background image + high-contrast directional scrim */}
      <div className="hero-bg-wrap" aria-hidden="true">
        <Image
          src="/images/background.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-bg-img"
        />
        <div className="hero-scrim" />
      </div>

      <div className="hero-container">
        {/* Left Column: Industrial Authority */}
        <div className="hero-left">

          <h1 className="hero-headline" id="hero-title">
            Industrial Fire Defense.
            <br />
            Engineered for <em>Zero Failure.</em>
          </h1>


          <div className="hero-cta-row">
            <a href="#contact" className="btn-primary">
              Request Audit
              <svg
                className="btn-arrow"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M2 12L12 2M12 2H5M12 2V9"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a href="#products" className="btn-ghost">
              Explore Catalog
            </a>
          </div>

          <div className="hero-trust-bar" role="list" aria-label="Key certifications">
            <div className="trust-item" role="listitem">
              <svg
                className="trust-icon"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                focusable="false"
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
            <div className="trust-sep" aria-hidden="true" />
            <div className="trust-item" role="listitem">
              <svg
                className="trust-icon"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M10 6.5V10.5L12.5 12.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span>25 Bar Hydraulic Tested</span>
            </div>
            <div className="trust-sep" aria-hidden="true" />
            <div className="trust-item" role="listitem">
              <svg
                className="trust-icon"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M3 7h14M3 10h14M3 13h8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span>NFPA 10 &amp; 24 Compliant</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
