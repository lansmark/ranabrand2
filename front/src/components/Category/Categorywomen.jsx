// src/components/Category/CategoryWomen.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useProductsByCategory } from "../../hooks/useProducts";

const WOMEN_CATEGORIES = [
  {
    id: "watches",
    label: "Watches",
    subtitle: "Timeless Precision",
    description: "Swiss-crafted movements. Iconic dials. Worn by women who command the room.",
    link: "/women/watches",
    accentColor: "#c9a96e",
    stat: "6 Brands",
  },
  {
    id: "clothes",
    label: "Clothes",
    subtitle: "Curated Ready-to-Wear",
    description: "From Dolce & Gabbana to Armani — fashion that speaks before you do.",
    link: "/women/clothes",
    accentColor: "#a8b5a0",
    stat: "4 Houses",
  },
  {
    id: "bags",
    label: "Bags",
    subtitle: "Carry Forward",
    description: "Each bag is a considered object — structured, purposeful, and entirely covetable.",
    link: "/women/bags",
    accentColor: "#c4a882",
    stat: "4 Labels",
  },
  {
    id: "perfumes",
    label: "Perfumes",
    subtitle: "Signature Scents",
    description: "Dior, Chanel, Armani — fragrance houses that have defined eras of beauty.",
    link: "/women/perfumes",
    accentColor: "#b8a0c8",
    stat: "4 Houses",
  },
];

// Individual card that fetches its own image
const CategoryCard = ({ cat, index, hovered, onEnter, onLeave }) => {
  const { products } = useProductsByCategory(cat.id, { gender: "women" });
  const image = products?.[0]?.image_front || null;
  const brand = products?.[0]?.brand || "";
  const isHov = hovered === cat.id;

  return (
    <Link
      to={cat.link}
      className={`catw-card ${isHov ? "catw-card--hov" : ""}`}
      onMouseEnter={() => onEnter(cat.id)}
      onMouseLeave={onLeave}
      style={{ "--cat-accent": cat.accentColor }}
    >
      {/* Background image */}
      {image && (
        <div className="catw-card-img-wrap">
          <img src={image} alt={cat.label} className="catw-card-img" />
          <div className="catw-card-img-overlay" />
        </div>
      )}

      <div className="catw-card-top">
        <span className="catw-card-num">{String(index + 1).padStart(2, "0")}</span>
        <span className="catw-card-stat">{cat.stat}</span>
      </div>

      <div className="catw-card-body">
        {brand && <p className="catw-card-brand-tag">{brand}</p>}
        <p className="catw-card-subtitle">{cat.subtitle}</p>
        <h3 className="catw-card-label">{cat.label}</h3>
        <p className="catw-card-desc">{cat.description}</p>
      </div>

      <div className="catw-card-cta">
        <span className="catw-card-cta-text">Explore</span>
        <svg className="catw-card-cta-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>

      <div className="catw-card-line" />
      <div className="catw-card-bg-letter">{cat.label[0]}</div>
    </Link>
  );
};

const CategoryWomen = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="catw-section">
      <div className="catw-noise" />
      <div className="catw-inner">

        {/* HEADER */}
        <div className="catw-header">
          <div className="catw-header-left">
            <div className="catw-chapter">
              <span className="catw-chapter-dot" />
              <span className="catw-chapter-text">Women's Edit</span>
            </div>
            <h2 className="catw-title">
              Her<br /><em>Collections</em>
            </h2>
          </div>
          <div className="catw-header-right">
            <p className="catw-desc">
              Four categories. Infinite ways to be remarkable. Discover the full women's edit from the world's most coveted fashion houses.
            </p>
            <Link to="/women" className="catw-all-link">All Women's →</Link>
          </div>
        </div>

        {/* GRID */}
        <div className="catw-grid">
          {WOMEN_CATEGORIES.map((cat, i) => (
            <CategoryCard
              key={cat.id}
              cat={cat}
              index={i}
              hovered={hovered}
              onEnter={setHovered}
              onLeave={() => setHovered(null)}
            />
          ))}
        </div>

        {/* STRIP */}
        <div className="catw-strip">
          <p className="catw-strip-text">Women's Collection 2026</p>
          <div className="catw-strip-divider" />
          <p className="catw-strip-text">Luxury · Authenticity · Craft</p>
          <div className="catw-strip-divider" />
          <Link to="/women" className="catw-strip-link">See Everything →</Link>
        </div>
      </div>
    </section>
  );
};

export default CategoryWomen;