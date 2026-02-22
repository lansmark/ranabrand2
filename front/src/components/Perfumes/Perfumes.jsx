// src/components/Perfumes/Perfumes.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useProductsByCategory } from "../../hooks/useProducts";
import { useBrands } from "../../hooks/useBrands";

const Perfumes = ({ title = "Perfumes Collection", gender = "women" }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const { products: perfumesDataRaw, loading, error } = useProductsByCategory("perfumes", { gender });

  const seenBrands = new Set();
  const perfumesData = (perfumesDataRaw || []).filter(p => {
    const key = p.brand?.toLowerCase();
    if (seenBrands.has(key)) return false;
    seenBrands.add(key);
    return true;
  });
  const uniqueBrands = useBrands(perfumesData);

  if (loading) return (
    <section className="perfumes-section">
      <div className="pf-loading">
        <span className="pf-loading-dot" />
        <span className="pf-loading-dot pf-loading-dot--2" />
        <span className="pf-loading-dot pf-loading-dot--3" />
      </div>
    </section>
  );

  if (error || !perfumesData.length) return (
    <section className="perfumes-section">
      <p className="pf-empty">No perfumes available</p>
    </section>
  );

  const featured = perfumesData[activeIdx] || perfumesData[0];
  const featuredRoute = featured?.brand?.toLowerCase() || "unknown";

  return (
    <section className="perfumes-section">
      <div className="pf-noise" />
      <div className="pf-inner">

        {/* HEADER */}
        <header className="pf-header">
          <div className="pf-header-left">
            <p className="pf-eyebrow">Category 04 — Fragrance</p>
            <h2 className="pf-title">{title}</h2>
          </div>
          <div className="pf-header-right">
            <p className="pf-desc">
              Dior, Chanel, Armani — fragrance houses that have defined eras of beauty. Wear the one that speaks before you do.
            </p>
            <Link to={`/${gender}/perfumes`} className="pf-header-cta">
              View All Perfumes
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </header>

        {/* SHOWCASE */}
        <div className="pf-showcase">
          <div className="pf-featured">
            <div className="pf-featured-img-wrap">
              <img src={featured?.image_front} alt={featured?.name} className="pf-featured-img" />
              <div className="pf-featured-overlay">
                <span className="pf-featured-brand">{featured?.brand}</span>
              </div>
              <div className="pf-featured-badge"><span>Featured</span></div>
            </div>
            <div className="pf-featured-info">
              <div>
                <p className="pf-featured-name">{featured?.name}</p>
                <p className="pf-featured-code">{featured?.code}</p>
              </div>
              <div className="pf-featured-bottom">
                <p className="pf-featured-price">${featured?.price}</p>
                <Link to={`/${gender}/perfumes/${featuredRoute}`} className="pf-featured-btn">Shop Now</Link>
              </div>
            </div>
          </div>

          <div className="pf-stack">
            <div className="pf-stack-scroll">
              {perfumesData.map((perfume, i) => {
                const routeName = perfume.brand?.toLowerCase() || "unknown";
                return (
                  <div
                    key={perfume.id}
                    className={`pf-thumb ${activeIdx === i ? "pf-thumb--active" : ""}`}
                    onClick={() => setActiveIdx(i)}
                  >
                    <div className="pf-thumb-img-wrap">
                      <img src={perfume.image_front} alt={perfume.name} className="pf-thumb-img" />
                    </div>
                    <div className="pf-thumb-info">
                      <p className="pf-thumb-brand">{perfume.brand}</p>
                      <p className="pf-thumb-name">{perfume.name}</p>
                      <p className="pf-thumb-price">${perfume.price}</p>
                    </div>
                    <Link to={`/${gender}/perfumes/${routeName}`} className="pf-thumb-arrow">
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
        <div className="pf-brands">
          {uniqueBrands.map(brand => (
            <Link key={brand} to={`/${gender}/perfumes/${brand}`} className="pf-brand-pill">{brand}</Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Perfumes;