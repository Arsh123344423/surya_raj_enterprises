import React from "react";
import Image from "next/image";

export default function BentoSection() {
  return (
    <section className="bento-section" id="solutions" aria-labelledby="solutions-title">
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="section-label-light">Technical Specification Sheet</div>
        <h2 className="section-title-light" id="solutions-title">
          Engineered for <em>critical facilities &amp; high-volume networks.</em>
        </h2>

        <div className="bento-grid">
          {/* Card A: Rapid Deluge Response */}
          <article className="bento-card bento-card-a">
            <div className="bento-inner">
              <span className="bento-tag">Dynamic Response</span>
              <h3 className="bento-title">High-Flow Water Deluge Infrastructure</h3>
              <p className="bento-desc">
                From petrochemical terminals to continuous assembly plants and automated warehousing,
                Suryaraj integrated wet risers and deluge arrays maintain immediate static head pressure
                to knock out structural flashovers in seconds.
              </p>
              <div className="bento-stat-row">
                <div className="bento-stat">
                  <span className="bento-stat-num">1,200+</span>
                  <span className="bento-stat-label">GPM Deluge Capacity</span>
                </div>
                <div className="bento-stat">
                  <span className="bento-stat-num">1.6 MPa</span>
                  <span className="bento-stat-label">Rated Working Head</span>
                </div>
                <div className="bento-stat">
                  <span className="bento-stat-num">&lt; 6s</span>
                  <span className="bento-stat-label">Full Discharge Activation</span>
                </div>
              </div>
            </div>
          </article>

          {/* Card B: Smart Pressure Diagnostics */}
          <article className="bento-card bento-card-b">
            <div className="bento-inner">
              <span className="bento-tag">Diagnostic Telemetry</span>
              <h3 className="bento-title">Automated Pressure Monitoring</h3>
              <p className="bento-desc">
                Dual dial pressure sensors monitor ring header line pressures to detect micro-leaks,
                backflow anomalies, and pump cycling issues before inspections.
              </p>
              <div style={{ position: "relative", width: "100%", height: 150, marginTop: "auto" }}>
                <Image
                  src="/images/safety_valves.jpg"
                  alt="Industrial safety valves and pressure gauges for fire water network"
                  fill
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="bento-img"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
          </article>

          {/* Card C: Statutory Assurances */}
          <article className="bento-card bento-card-c" id="certifications">
            <div className="bento-inner">
              <span className="bento-tag">Conformity Audits</span>
              <h3 className="bento-title">Statutory Assurances</h3>
              <p className="bento-desc">
                Every casting, forged spindle, and discharge nozzle ships with full factory test sheets
                and third-party metallurgical certificates.
              </p>
              <div className="bento-cert-row">
                <span className="cert-chip">BIS IS 908</span>
                <span className="cert-chip">IS 15683</span>
                <span className="cert-chip">NFPA 10 &amp; 24</span>
                <span className="cert-chip">TAC Compliant</span>
              </div>
            </div>
          </article>

          {/* Card D: Forged Gunmetal Landing Valves */}
          <article className="bento-card bento-card-d">
            <div className="bento-inner">
              <span className="bento-tag">Metallurgy</span>
              <h3 className="bento-title">Gunmetal Landing Valves</h3>
              <p className="bento-desc">
                Constructed from heavy leaded tin bronze (Grade LTB-2) with stainless steel stems,
                designed for decades of zero weeping and corrosion resistance.
              </p>
              <div style={{ position: "relative", width: "100%", height: 150, marginTop: "auto" }}>
                <Image
                  src="/images/hydrant_valve.jpg"
                  alt="Suryaraj heavy forged gunmetal fire landing valve"
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="bento-img"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
          </article>

          {/* Card E: Turnkey Commissioning */}
          <article className="bento-card bento-card-e">
            <div className="bento-inner">
              <span className="bento-tag">Field Engineering</span>
              <h3 className="bento-title">Turnkey System Delivery</h3>
              <p className="bento-desc">
                Hydraulic network calculation, ring main isometric modeling, wet riser testing,
                and statutory fire brigade NOC documentation handled seamlessly.
              </p>
              <div className="bento-stat-row">
                <div className="bento-stat">
                  <span className="bento-stat-num">450+</span>
                  <span className="bento-stat-label">Industrial Projects</span>
                </div>
                <div className="bento-stat">
                  <span className="bento-stat-num">100%</span>
                  <span className="bento-stat-label">First-Time NOC Clearance</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
