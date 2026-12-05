import React from "react";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          {/* Brand Info */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M12 3C12 3 15 7 15 10C15 11.66 14.3 13.16 13.17 14.17C13.72 13.19 14 12.1 14 11C14 8.5 12 6 12 6C12 6 10 8.5 10 11C10 12.1 10.28 13.19 10.83 14.17C9.7 13.16 9 11.66 9 10C9 7 12 3 12 3Z" fill="white"/>
                  <path d="M12 14C10.9 14 10 14.9 10 16C10 17.66 11 19 12 21C13 19 14 17.66 14 16C14 14.9 13.1 14 12 14Z" fill="white"/>
                </svg>
              </div>
              <span className="footer-logo-name">Suryaraj Fire Safety</span>
            </div>
            <p className="footer-tagline">
              Manufacturing industrial-grade hydrant stations, landing valves, and advanced fire suppression hardware since 1998.
            </p>
          </div>

          {/* Solutions Column */}
          <div>
            <div className="footer-col-title">Systems</div>
            <ul className="footer-links">
              <li><a href="#products">Hydrant Ring Mains</a></li>
              <li><a href="#products">Landing Valves BS 336</a></li>
              <li><a href="#products">Portable Extinguishers</a></li>
              <li><a href="#products">Deluge Water Monitors</a></li>
              <li><a href="#products">Clean Agent Suppression</a></li>
            </ul>
          </div>

          {/* Standards Column */}
          <div>
            <div className="footer-col-title">Standards</div>
            <ul className="footer-links">
              <li><a href="#solutions">BIS IS 908 Hydrants</a></li>
              <li><a href="#solutions">IS 15683 Extinguishers</a></li>
              <li><a href="#solutions">NBC 2016 Part 4</a></li>
              <li><a href="#solutions">NFPA 10, 14 &amp; 24</a></li>
              <li><a href="#solutions">ISO 9001:2015</a></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <div className="footer-col-title">Company</div>
            <ul className="footer-links">
              <li><a href="#about">About Suryaraj</a></li>
              <li><a href="#testimonials">Client Case Studies</a></li>
              <li><a href="#contact">Statutory Audits</a></li>
              <li><a href="#contact">Emergency Maintenance</a></li>
              <li><a href="#contact">Contact &amp; Works</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} Suryaraj Hydrant &amp; Fire Defense Works. All rights reserved. Indore, MP, India.
          </p>
          <div className="footer-cert-badges">
            <span className="footer-badge">BIS ISI Approved</span>
            <span className="footer-badge">NFPA Member</span>
            <span className="footer-badge">Make in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
