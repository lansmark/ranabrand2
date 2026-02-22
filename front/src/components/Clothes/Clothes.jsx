// src/components/Clothes/Clothes.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useProductsByCategory } from "../../hooks/useProducts";
import { useBrands } from "../../hooks/useBrands";

const Clothes = ({ title = "Clothes Collection", gender = "women" }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const { products: clothesDataRaw, loading, error } = useProductsByCategory("clothes", { gender });

  const seenBrands = new Set();
  const clothesData = (clothesDataRaw || []).filter(p => {
    const key = p.brand?.toLowerCase();
    if (seenBrands.has(key)) return false;
    seenBrands.add(key);
    return true;
  });
  const uniqueBrands = useBrands(clothesData);

  if (loading) return (
    <section className="clothes-section">
      <div className="cl-loading">
        <span className="cl-loading-dot" />
        <span className="cl-loading-dot cl-loading-dot--2" />
        <span className="cl-loading-dot cl-loading-dot--3" />
      </div>
    </section>
  );

  if (error || !clothesData.length) return (
    <section className="clothes-section">
      <p className="cl-empty">No clothes available</p>
    </section>
  );

  const featured = clothesData[activeIdx] || clothesData[0];
  const featuredRoute = featured?.brand?.toLowerCase() || "unknown";

  return (
    <section className="clothes-section">
      <div className="cl-noise" />
      <div className="cl-inner">

        {/* HEADER */}
        <header className="cl-header">
          <div className="cl-header-left">
            <div className="cl-header-eyebrow">
              <span className="cl-bar" />
              <span className="cl-eyebrow-text">Category 02 — Fashion</span>
            </div>
            <h2 className="cl-title">{title}</h2>
          </div>
          <div className="cl-header-right">
            <p className="cl-desc">
              Curated ready-to-wear for the discerning individual. Premium fabrics, uncompromising fit.
            </p>
            <Link to={`/${gender}/clothes`} className="cl-header-cta">
              Full Collection
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </header>

        {/* SHOWCASE */}
        <div className="cl-showcase">
          <div className="cl-featured">
            <div className="cl-featured-img-wrap">
              <img src={featured?.image_front} alt={featured?.name} className="cl-featured-img" />
              <div className="cl-featured-overlay">
                <span className="cl-featured-brand">{featured?.brand}</span>
              </div>
              <div className="cl-featured-badge"><span>Featured</span></div>
            </div>
            <div className="cl-featured-info">
              <div>
                <p className="cl-featured-name">{featured?.name}</p>
                <p className="cl-featured-code">{featured?.code}</p>
              </div>
              <div className="cl-featured-bottom">
                <p className="cl-featured-price">${featured?.price}</p>
                <Link to={`/${gender}/clothes/${featuredRoute}`} className="cl-featured-btn">Shop Now</Link>
              </div>
            </div>
          </div>

          <div className="cl-stack">
            <div className="cl-stack-scroll">
              {clothesData.map((item, i) => {
                const routeName = item.brand?.toLowerCase() || "unknown";
                return (
                  <div
                    key={item.id}
                    className={`cl-thumb ${activeIdx === i ? "cl-thumb--active" : ""}`}
                    onClick={() => setActiveIdx(i)}
                  >
                    <div className="cl-thumb-img-wrap">
                      <img src={item.image_front} alt={item.name} className="cl-thumb-img" />
                    </div>
                    <div className="cl-thumb-info">
                      <p className="cl-thumb-brand">{item.brand}</p>
                      <p className="cl-thumb-name">{item.name}</p>
                      <p className="cl-thumb-price">${item.price}</p>
                    </div>
                    <Link to={`/${gender}/clothes/${routeName}`} className="cl-thumb-arrow">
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
        <div className="cl-brands">
          {uniqueBrands.map(brand => (
            <Link key={brand} to={`/${gender}/clothes/${brand}`} className="cl-brand-pill">{brand}</Link>
          ))}
        </div>
      </div>

      {/* TICKER */}
      <div className="cl-ticker-wrap">
        <div className="cl-ticker">
          {[...uniqueBrands, ...uniqueBrands, ...uniqueBrands].map((brand, i) => (
            <Link key={`${brand}-${i}`} to={`/${gender}/clothes/${brand}`} className="cl-ticker-item">
              <span>{brand}</span>
              <span className="cl-ticker-sep">✦</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clothes;