// src/components/Category/CategoryMen.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useProductsByCategory } from "../../hooks/useProducts";

const MEN_CATEGORIES = [
  {
    id: "watches",
    label: "Watches",
    subtitle: "Precision Instruments",
    description: "Movements that measure more than time — they measure ambition. Emporio Armani to Cavalli.",
    link: "/men/watches",
    accentColor: "#8fa8c8",
    stat: "6 Brands",
  },
  {
    id: "clothes",
    label: "Clothes",
    subtitle: "Considered Dressing",
    description: "The right suit changes everything. Dolce & Gabbana to Valentino — dressed with intention.",
    link: "/men/clothes",
    accentColor: "#9aaa94",
    stat: "4 Houses",
  },
  {
    id: "bags",
    label: "Bags",
    subtitle: "Carry the Day",
    description: "Form follows function follows luxury. Every piece crafted to outlast trends and seasons.",
    link: "/men/bags",
    accentColor: "#b8956a",
    stat: "4 Labels",
  },
  {
    id: "perfumes",
    label: "Perfumes",
    subtitle: "Olfactory Identity",
    description: "The scent you wear is the first and last thing people remember. Choose it deliberately.",
    link: "/men/perfumes",
    accentColor: "#a89080",
    stat: "4 Houses",
  },
];

// Individual row that fetches its own image
const CategoryRow = ({ cat, index, hovered, onEnter, onLeave }) => {
  const { products } = useProductsByCategory(cat.id, { gender: "men" });
  const image = products?.[0]?.image_front || null;
  const brand = products?.[0]?.brand || "";
  const isHov = hovered === cat.id;

  return (
    <Link
      to={cat.link}
      className={`catm-row ${isHov ? "catm-row--hov" : ""}`}
      onMouseEnter={() => onEnter(cat.id)}
      onMouseLeave={onLeave}
      style={{ "--row-accent": cat.accentColor }}
    >
      <div className="catm-row-idx">
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>

      {/* Product image instead of SVG icon */}
      <div className="catm-row-icon">
        {image ? (
          <div className="catm-row-img-wrap">
            <img src={image} alt={cat.label} className="catm-row-img" />
          </div>
        ) : (
          <div className="catm-row-img-placeholder" />
        )}
      </div>

      <div className="catm-row-title">
        <p className="catm-row-sub">{cat.subtitle}</p>
        <h3 className="catm-row-label">{cat.label}</h3>
      </div>

      <div className="catm-row-desc">
        <p>{cat.description}</p>
      </div>

      <div className="catm-row-brands">
        {brand && <span className="catm-row-brand">{brand}</span>}
      </div>

      <div className="catm-row-right">
        <span className="catm-row-stat">{cat.stat}</span>
        <div className="catm-row-arrow">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>

      <div className="catm-row-bg" />
    </Link>
  );
};

const CategoryMen = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="catm-section">
      <div className="catm-noise" />
      <div className="catm-inner">

        {/* HEADER */}
        <div className="catm-header">
          <div className="catm-header-left">
            <p className="catm-eyebrow">
              <span className="catm-eyebrow-mark">—</span>
              Men's Edit
            </p>
            <h2 className="catm-title">
              His<br /><em>Collections</em>
            </h2>
            <p className="catm-subdesc">
              Designed for the man who understands the difference between fashion and style.
            </p>
          </div>
          <div className="catm-header-right">
            <div className="catm-header-stats">
              <div className="catm-hstat">
                <span className="catm-hstat-num">4</span>
                <span className="catm-hstat-label">Categories</span>
              </div>
              <div className="catm-hstat">
                <span className="catm-hstat-num">18+</span>
                <span className="catm-hstat-label">Top Brands</span>
              </div>
              <div className="catm-hstat">
                <span className="catm-hstat-num">500+</span>
                <span className="catm-hstat-label">Items</span>
              </div>
            </div>
            <Link to="/men" className="catm-all-link">
              <span>Explore Men's</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>

        {/* LIST */}
        <div className="catm-list">
          {MEN_CATEGORIES.map((cat, i) => (
            <CategoryRow
              key={cat.id}
              cat={cat}
              index={i}
              hovered={hovered}
              onEnter={setHovered}
              onLeave={() => setHovered(null)}
            />
          ))}
        </div>

        {/* BANNER */}
        <div className="catm-banner">
          <div className="catm-banner-left">
            <p className="catm-banner-label">The Men's Index</p>
            <p className="catm-banner-text">Every item authenticated, every brand verified. Luxury with integrity.</p>
          </div>
          <Link to="/men" className="catm-banner-cta">
            Browse All Men's Collections
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoryMen;