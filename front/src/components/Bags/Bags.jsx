// src/components/Bags/Bags.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useProductsByCategory } from "../../hooks/useProducts";
import { useBrands } from "../../hooks/useBrands";

const Bags = ({ title = "Bags Collection", gender = "women" }) => {
  const [hovered, setHovered] = useState(null);
  const { products: bagsDataRaw, loading, error } = useProductsByCategory("bags", { gender });

  const seenBrands = new Set();
  const bagsData = (bagsDataRaw || []).filter(p => {
    const key = p.brand?.toLowerCase();
    if (seenBrands.has(key)) return false;
    seenBrands.add(key);
    return true;
  });
  const uniqueBrands = useBrands(bagsData);

  if (loading) return (
    <section className="bags-section">
      <div className="bg-loading">
        <svg className="bg-spinner" viewBox="0 0 50 50">
          <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="80 20" />
        </svg>
      </div>
    </section>
  );

  if (error || !bagsDataRaw.length) return (
    <section className="bags-section">
      <p className="bg-empty">No bags available</p>
    </section>
  );

  const [hero, ...rest] = bagsData;
  const heroRoute = hero?.brand?.toLowerCase() || "unknown";

  return (
    <section className="bags-section">
      <div className="bg-noise" />
      <div className="bg-inner">

        {/* HEADER */}
        <div className="bg-split-header">
          <div className="bg-split-left">
            <p className="bg-eyebrow">
              <span className="bg-eyebrow-num">03</span>
              <span className="bg-eyebrow-slash">/</span>
              <span>Accessories</span>
            </p>
            <h2 className="bg-title">{title}</h2>
          </div>
          <div className="bg-split-right">
            <div className="bg-stat">
              <span className="bg-stat-num">{bagsData.length}</span>
              <span className="bg-stat-label">Pieces</span>
            </div>
            <div className="bg-stat">
              <span className="bg-stat-num">{uniqueBrands.length}</span>
              <span className="bg-stat-label">Brands</span>
            </div>
            <Link to={`/${gender}/bags`} className="bg-cta">
              Shop Collection
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>

        {/* LAYOUT */}
        <div className="bg-layout">
          {/* Hero Bag */}
          <Link to={`/${gender}/bags/${heroRoute}`} className="bg-hero">
            <div className="bg-hero-img-wrap">
              <img src={hero?.image_front} alt={hero?.name} className="bg-hero-img" />
              <div className="bg-hero-backdrop" />
              <div className="bg-hero-content">
                <p className="bg-hero-brand">{hero?.brand}</p>
                <h3 className="bg-hero-name">{hero?.name}</h3>
                <div className="bg-hero-bottom">
                  <span className="bg-hero-price">${hero?.price}</span>
                  <span className="bg-hero-btn">View Piece</span>
                </div>
              </div>
              <div className="bg-hero-label">New Arrival</div>
            </div>
          </Link>

          {/* Right Grid */}
          <div className="bg-right-grid">
            {rest.map(bag => {
              const routeName = bag.brand?.toLowerCase() || "unknown";
              const isH = hovered === bag.id;
              return (
                <div
                  key={bag.id}
                  className="bg-card"
                  onMouseEnter={() => setHovered(bag.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div className="bg-card-img-wrap">
                    <img src={bag.image_front} alt={bag.name} className="bg-card-img" />
                    <div className={`bg-card-hover-label ${isH ? "visible" : ""}`}>
                      <Link to={`/${gender}/bags/${routeName}`} className="bg-card-hover-btn">Shop →</Link>
                    </div>
                  </div>
                  <div className="bg-card-body">
                    <div className="bg-card-top">
                      <p className="bg-card-brand">{bag.brand}</p>
                      <p className="bg-card-price">${bag.price}</p>
                    </div>
                    <p className="bg-card-name">{bag.name}</p>
                  </div>
                  <div className={`bg-card-line ${isH ? "active" : ""}`} />
                </div>
              );
            })}
          </div>
        </div>

        {/* BRANDS */}
        <div className="bg-brands">
          <p className="bg-brands-label">Browse by Brand</p>
          <div className="bg-brands-grid">
            {uniqueBrands.map(brand => (
              <Link key={brand} to={`/${gender}/bags/${brand}`} className="bg-brand-card">
                <span className="bg-brand-name">{brand}</span>
                <svg className="bg-brand-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bags;