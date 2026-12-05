import React, { forwardRef } from "react";

interface StatsSectionProps {
  visible: boolean;
}

const StatsSection = forwardRef<HTMLElement, StatsSectionProps>(({ visible }, ref) => {
  const cls = (base: string) => `${base}${visible ? " visible" : ""}`;

  return (
    <section ref={ref} className="stats-section" id="about" aria-labelledby="about-title">
      <div className="stats-container">
        {/* Left Stats Grid */}
        <div className="stats-left">
          <div>
            <div className={cls("section-label-light")}>Performance Track Record</div>
            <h2 id="about-title" className={cls("section-title-light")}>
              Over 25 Years of <em>Industrial Fire Protection.</em>
            </h2>
          </div>

          <div className="stats-grid">
            <div className={cls("stat-cell")}>
              <div className="stat-num">
                1,200<span className="stat-unit">+</span>
              </div>
              <div className="stat-desc">Heavy Industrial Sites Commissioned</div>
            </div>
            <div className={cls("stat-cell")} style={{ transitionDelay: "0.1s" }}>
              <div className="stat-num">
                99.98<span className="stat-unit">%</span>
              </div>
              <div className="stat-desc">Zero-Leakage Valve Record</div>
            </div>
            <div className={cls("stat-cell")} style={{ transitionDelay: "0.2s" }}>
              <div className="stat-num">
                25<span className="stat-unit">+</span>
              </div>
              <div className="stat-desc">Years of Hydraulic Engineering</div>
            </div>
            <div className={cls("stat-cell")} style={{ transitionDelay: "0.3s" }}>
              <div className="stat-num">
                24<span className="stat-unit">/7</span>
              </div>
              <div className="stat-desc">On-Call Field Service Response</div>
            </div>
          </div>
        </div>

        {/* Right Editorial Story */}
        <div className={cls("stats-right")}>
          <img
            src="/images/safety_engineer.jpg"
            alt="Suryaraj certified fire safety inspection engineer performing pressure test on industrial valve assembly"
            className="about-img"
          />
          <p className="about-body">
            Industrial fire defense permits no second chance. Suryaraj manufactures heavy-duty hydrant networks,
            landing valve assemblies, and certified portable suppression systems across India. Every fitting
            undergoes 25 Bar hydraulic proof testing to protect manufacturing plants, chemical storage, and
            critical commercial infrastructure.
          </p>
          <div>
            <a href="#contact" className="btn-primary">
              Schedule an On-Site Audit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
});

StatsSection.displayName = "StatsSection";
export default StatsSection;
