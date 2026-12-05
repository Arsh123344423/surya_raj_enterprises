import React from "react";
import Image from "next/image";

export interface ProductItem {
  id: string;
  category: string;
  name: string;
  desc: string;
  img: string;
  imgWidth: number;
  imgHeight: number;
}

const DEFAULT_PRODUCTS: readonly ProductItem[] = [
  {
    id: "extinguishers",
    category: "Portable Chemical Defense",
    name: "ABC Dry Powder & Clean Agent Extinguishers",
    desc: "Deep-drawn seamless steel bodies with squeeze-grip valves, internal protective coatings, EPDM discharge hoses, and monoammonium phosphate agents certified to IS 15683.",
    img: "/images/fire_extinguisher_cutout.png",
    imgWidth: 451,
    imgHeight: 968,
  },
  {
    id: "hydrant-standpost",
    category: "Heavy Hydrant Hardware",
    name: "Dual Outlet Hydrant Standpost & Landing Valve",
    desc: "Heavy ductile iron body with 63mm female instantaneous couplings (BS 336), 100mm flanged inlet, and forged brass blank caps rated to 25 Bar hydraulic proof.",
    img: "/images/hydrant_valve.jpg",
    imgWidth: 800,
    imgHeight: 800,
  },
  {
    id: "deluge-monitors",
    category: "High-Volume Deluge",
    name: "Water Deluge Nozzle & Monitor Stations",
    desc: "High-capacity master stream monitors and rapid-opening deluge valve arrays engineered for petrochemical bulk terminals and flammable material yards.",
    img: "/images/water_deluge.jpg",
    imgWidth: 800,
    imgHeight: 533,
  },
];

interface ProductsSectionProps {
  products?: readonly ProductItem[];
}

export default function ProductsSection({ products = DEFAULT_PRODUCTS }: ProductsSectionProps) {
  return (
    <section className="products-section" id="products" aria-labelledby="products-title">
      <div className="products-header">
        <div>
          <div className="section-label">Defense Hardware Catalog</div>
          <h2 className="section-title-dark" id="products-title">
            Certified Assemblies. <em>Factory Tested to 25 Bar.</em>
          </h2>
        </div>
        <a href="#contact" className="btn-ghost" aria-label="Request Technical Hardware Specification Sheets">
          Download Spec Sheets
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false">
            <path
              d="M7 2v8M3 6l4 4 4-4M2 12h10"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>

      <div className="products-grid">
        {products.map((prod) => (
          <article key={prod.id} className="product-card">
            <div className="product-img-wrap">
              <Image
                src={prod.img}
                alt={prod.name}
                width={prod.imgWidth}
                height={prod.imgHeight}
                className="product-img"
                style={{ width: "auto", height: "80%", objectFit: "contain" }}
                loading="lazy"
              />
            </div>
            <div className="product-info">
              <span className="product-category">{prod.category}</span>
              <h3 className="product-name">{prod.name}</h3>
              <p className="product-desc">{prod.desc}</p>
              <a
                href="#contact"
                className="product-link"
                aria-label={`View technical specifications and order codes for ${prod.name}`}
              >
                <span>View Specifications</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false">
                  <path
                    d="M2 7h10M8 3l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
