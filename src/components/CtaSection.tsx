import React, { forwardRef } from "react";

interface CtaSectionProps {
  visible: boolean;
}

const CtaSection = forwardRef<HTMLElement, CtaSectionProps>(({ visible }, ref) => {
  const cls = (base: string) => `${base}${visible ? " visible" : ""}`;

  return (
    <section ref={ref} className="cta-section" id="contact" aria-labelledby="contact-title">
      <div className="cta-glow" aria-hidden="true" />
      <div style={{ position: "relative", zIndex: 2 }}>
        <div className={cls("cta-eyebrow")}>Industrial Safety Audits &amp; Supply</div>
        <h2 id="contact-title" className={cls("cta-headline")}>
          Equip Your Facility with <em>Code-Compliant Fire Defense.</em>
        </h2>
        <p className={cls("cta-sub")}>
          Request an engineering inspection, hydraulic calculation review, or a customized
          bill of materials for your industrial plant or commercial project.
        </p>

        <div className={cls("cta-buttons")}>
          <a href="mailto:info@suryaraj.com" className="btn-primary">
            Request Engineering Assessment
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="tel:+919800000000" className="btn-ghost">
            Call Engineering Helpdesk
          </a>
        </div>
      </div>
    </section>
  );
});

CtaSection.displayName = "CtaSection";
export default CtaSection;
