"use client";

import React, { forwardRef, useEffect, useState } from "react";
import DepthCarousel from "./DepthCarousel";

interface TestimonialsSectionProps {
  visible: boolean;
}

export interface TestimonialCardData {
  id: string;
  theme: "tc-red" | "tc-cream" | "tc-dark";
  tag: string;
  quote: string;
  name: string;
  role: string;
  metric: string;
}

const TESTIMONIALS: TestimonialCardData[] = [
  {
    id: "central-steel",
    theme: "tc-red",
    tag: "Clean Agent Suppression",
    quote:
      "“When an electrical flash struck substation 4, the Suryaraj clean agent system knocked the ignition out in 4 seconds flat with zero inventory downtime.”",
    name: "R. K. Sharma",
    role: "VP Plant Operations · Central Steel Corp",
    metric: "4s",
  },
  {
    id: "indore-logistics",
    theme: "tc-cream",
    tag: "TAC & Municipal NOC",
    quote:
      "“The hydraulic modeling and ring hydrant grid commissioned by Suryaraj passed municipal and TAC insurance inspections on the very first submission.”",
    name: "Ananya Mehta",
    role: "Chief Safety Officer · Indore Logistics Hub",
    metric: "100%",
  },
  {
    id: "apex-automotive",
    theme: "tc-dark",
    tag: "Hydrant & Riser Network",
    quote:
      "“Over 12 years across five manufacturing sites, Suryaraj landing valves and riser stations have shown zero weeping, zero pressure drop, and absolute reliability.”",
    name: "Vikram Singhania",
    role: "Head of Infrastructure · Apex Automotive",
    metric: "12 Yrs",
  },
  {
    id: "western-refineries",
    theme: "tc-red",
    tag: "Petrochemical Deluge",
    quote:
      "“Their 1,200 GPM monitor arrays held steady static pressure across all perimeter manifolds during our peak refinery turnaround audit.”",
    name: "Rajeshwar Nair",
    role: "Chief Fire Marshal · Western Refineries Ltd",
    metric: "25 Bar",
  },
  {
    id: "deccan-pharma",
    theme: "tc-cream",
    tag: "Automated Ring Main",
    quote:
      "“Every pressure gauge, deluge valve, and BS 336 coupling arrived factory proof-certified, cutting our cleanroom commissioning timeline in half.”",
    name: "Priya Deshmukh",
    role: "Director EHS · Deccan Pharma Park",
    metric: "< 6s",
  },
  {
    id: "punjab-power",
    theme: "tc-dark",
    tag: "Zero-Leakage Valves",
    quote:
      "“High-vibration turbine halls punish ordinary fittings. Suryaraj forged gunmetal valves have maintained zero gasket weep across seven monsoon cycles.”",
    name: "Harpreet Gill",
    role: "Plant Engineering Lead · Punjab Power Grid",
    metric: "0%",
  },
];

const THEME_STYLES: Record<
  TestimonialCardData["theme"],
  {
    surface: string;
    metric: string;
    badge: string;
    quote: string;
    divider: string;
    name: string;
    role: string;
    index: string;
  }
> = {
  "tc-red": {
    surface: "bg-[#C8001A] border border-white/15",
    metric: "text-white/90",
    badge: "bg-black/20 text-white/95 border border-white/20",
    quote: "text-white",
    divider: "border-white/20",
    name: "text-white",
    role: "text-white/80",
    index: "text-white/60",
  },
  "tc-cream": {
    surface: "bg-[#F5F3EE] border border-[#131920]/10",
    metric: "text-[#C8001A]",
    badge: "bg-[#C8001A]/10 text-[#C8001A] border border-[#C8001A]/20",
    quote: "text-[#131920]",
    divider: "border-[#131920]/12",
    name: "text-[#131920]",
    role: "text-[#131920]/70",
    index: "text-[#131920]/45",
  },
  "tc-dark": {
    surface: "bg-[#1b232c] border border-white/12",
    metric: "text-[#FF5C5C]",
    badge: "bg-white/6 text-[#9EACB9] border border-white/12",
    quote: "text-white",
    divider: "border-white/10",
    name: "text-white",
    role: "text-[#9EACB9]",
    index: "text-white/45",
  },
};

const TestimonialsSection = forwardRef<HTMLElement, TestimonialsSectionProps>(({ visible }, ref) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewport, setViewport] = useState<"mobile" | "tablet" | "desktop">("desktop");
  const cls = (base: string) => `${base}${visible ? " visible" : ""}`;

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) setViewport("mobile");
      else if (w < 1024) setViewport("tablet");
      else setViewport("desktop");
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const carouselSizing =
    viewport === "mobile"
      ? { cardWidth: 290, cardHeight: 330, spread: 42, depth: 150, tilt: 14, visibleCards: 2, showControls: false }
      : viewport === "tablet"
        ? { cardWidth: 360, cardHeight: 350, spread: 80, depth: 165, tilt: 16, visibleCards: 2, showControls: true }
        : { cardWidth: 400, cardHeight: 360, spread: 110, depth: 175, tilt: 18, visibleCards: 3, showControls: true };

  return (
    <section ref={ref} className="testimonials-section" id="testimonials" aria-labelledby="testimonials-title">
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className={cls("section-label")}>Industrial Case Studies</div>
            <h2 id="testimonials-title" className={cls("section-title-dark")}>
              Field-Proven Across <em>Indian Heavy Industry.</em>
            </h2>
          </div>

          <p className="shrink-0 whitespace-nowrap font-[var(--font-sans)] text-[13px] tracking-[0.04em] text-[#9EACB9]">
            {viewport === "mobile" ? "Swipe or tap a card" : "Drag, scroll, or click a card"} ·{" "}
            <span className="font-[var(--font-heading)] font-bold text-white">
              {String(activeIndex + 1).padStart(2, "0")} / {String(TESTIMONIALS.length).padStart(2, "0")}
            </span>
          </p>
        </div>

        <div className="mt-10 h-[400px] w-full sm:mt-12 sm:h-[460px]">
          <DepthCarousel<TestimonialCardData>
            items={TESTIMONIALS}
            cardWidth={carouselSizing.cardWidth}
            cardHeight={carouselSizing.cardHeight}
            radius={22}
            tint="#131920"
            depth={carouselSizing.depth}
            spread={carouselSizing.spread}
            tilt={carouselSizing.tilt}
            tiltDirection="right"
            perspective={1400}
            visibleCards={carouselSizing.visibleCards}
            falloff={0.18}
            blur={3}
            loop={true}
            showControls={carouselSizing.showControls}
            showIndicators={true}
            onChange={(idx) => setActiveIndex(idx)}
            renderItem={(t, idx) => {
              const s = THEME_STYLES[t.theme];
              return (
                <figure
                  className={`flex h-full w-full flex-col justify-between p-6 sm:p-8 ${s.surface}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 sm:gap-3">
                      <div
                        className={`shrink-0 whitespace-nowrap font-[var(--font-heading)] text-[28px] font-extrabold leading-none tracking-[-0.04em] sm:text-[36px] ${s.metric}`}
                      >
                        {t.metric}
                      </div>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-right font-[var(--font-heading)] text-[9px] font-bold uppercase tracking-[0.08em] sm:px-3 sm:text-[10px] sm:tracking-[0.1em] ${s.badge}`}
                      >
                        {t.tag}
                      </span>
                    </div>

                    <blockquote
                      className={`mt-4 font-[var(--font-serif)] text-[16px] leading-[1.45] tracking-[-0.01em] sm:mt-5 sm:text-[18.5px] ${s.quote}`}
                    >
                      {t.quote}
                    </blockquote>
                  </div>

                  <figcaption className={`flex items-end justify-between gap-3 border-t pt-4 ${s.divider}`}>
                    <div className="flex flex-col gap-0.5">
                      <span className={`font-[var(--font-heading)] text-[13.5px] font-bold tracking-[0.02em] ${s.name}`}>
                        {t.name}
                      </span>
                      <span className={`font-[var(--font-sans)] text-[12px] ${s.role}`}>{t.role}</span>
                    </div>
                    <span className={`font-[var(--font-heading)] text-[11px] font-bold tracking-[0.12em] ${s.index}`}>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </figcaption>
                </figure>
              );
            }}
          />
        </div>
      </div>
    </section>
  );
});

TestimonialsSection.displayName = "TestimonialsSection";
export default TestimonialsSection;
