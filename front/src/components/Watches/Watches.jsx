// src/components/Watches/Watches.jsx
import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { useProductsByCategory } from "../../hooks/useProducts";
import { useBrands } from "../../hooks/useBrands";

const Watches = ({ title = "Watch Collection", gender = "women" }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const { products: watchesDataRaw, loading, error } = useProductsByCategory("watches", { gender });

  const seenBrands = new Set();
  const watchesData = (watchesDataRaw || []).filter(p => {
    const key = p.brand?.toLowerCase();
    if (seenBrands.has(key)) return false;
    seenBrands.add(key);
    return true;
  });
  const uniqueWatchBrands = useBrands(watchesData);

  if (loading) return (
    <section className="watches-section">
      <div className="ws-loading">
        <span className="ws-loading-dot" />
        <span className="ws-loading-dot ws-loading-dot--2" />
        <span className="ws-loading-dot ws-loading-dot--3" />
      </div>
    </section>
  );

  if (error || !watchesData.length) return (
    <section className="watches-section">
      <p className="ws-empty">No watches available</p>
    </section>
  );

  const featured = watchesData[activeIdx] || watchesData[0];
  const featuredRoute = featured?.brand?.toLowerCase() || "unknown";

  return (
    <section className="watches-section">
      <div className="ws-noise" />
      <div className="ws-inner">

        {/* HEADER */}
        <header className="ws-header">
          <div className="ws-header-left">
            <p className="ws-eyebrow">Category 01</p>
            <h2 className="ws-title">{title}</h2>
          </div>
          <div className="ws-header-right">
            <p className="ws-desc">
              Each timepiece is a statement of precision, craftsmanship, and enduring style — built for those who command attention.
            </p>
            <Link to={`/${gender}/watches/emporio-armani`} className="ws-header-cta">
              View All Watches
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </header>

        {/* SHOWCASE */}
        <div className="ws-showcase">
          {/* Featured */}
          <div className="ws-featured">
            <div className="ws-featured-img-wrap">
              <img src={featured?.image_front} alt={featured?.name} className="ws-featured-img" />
              <div className="ws-featured-overlay">
                <span className="ws-featured-brand">{featured?.brand}</span>
              </div>
              <div className="ws-featured-badge"><span>Featured</span></div>
            </div>
            <div className="ws-featured-info">
              <div>
                <p className="ws-featured-name">{featured?.name}</p>
                <p className="ws-featured-code">{featured?.code}</p>
              </div>
              <div className="ws-featured-bottom">
                <p className="ws-featured-price">${featured?.price}</p>
                <Link to={`/${gender}/watches/${featuredRoute}`} className="ws-featured-btn">Shop Now</Link>
              </div>
            </div>
          </div>

          {/* Thumbnail Stack */}
          <div className="ws-stack">
            <div className="ws-stack-scroll">
              {watchesData.map((watch, i) => {
                const routeName = watch.brand?.toLowerCase() || "unknown";
                return (
                  <div
                    key={watch.id}
                    className={`ws-thumb ${activeIdx === i ? "ws-thumb--active" : ""}`}
                    onClick={() => setActiveIdx(i)}
                  >
                    <div className="ws-thumb-img-wrap">
                      <img src={watch.image_front} alt={watch.name} className="ws-thumb-img" />
                    </div>
                    <div className="ws-thumb-info">
                      <p className="ws-thumb-brand">{watch.brand}</p>
                      <p className="ws-thumb-name">{watch.name}</p>
                      <p className="ws-thumb-price">${watch.price}</p>
                    </div>
                    <Link to={`/${gender}/watches/${routeName}`} className="ws-thumb-arrow">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* BRAND PILLS */}
        <div className="ws-brands">
          {uniqueWatchBrands.map(brand => (
            <Link key={brand} to={`/${gender}/watches/${brand}`} className="ws-brand-pill">{brand}</Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Watches;