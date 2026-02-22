// src/components/Hero/Hero.jsx
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const CATEGORIES = [
  {
    id: "watches",
    label: "Watches",
    tag: "Timeless Precision",
    stat: "48 Pieces",
    link: "/women/watches/emporio-armani",
    accent: "#c9a96e",
    image: "/assets/hero/watches-hero.jpg",
    imageFallback: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
    imageAlt: "Luxury watch collection",
  },
  {
    id: "clothes",
    label: "Clothes",
    tag: "Ready-to-Wear",
    stat: "120 Styles",
    link: "/women/clothes/dolce-gabbana",
    accent: "#a8b5a0",
    image: "/assets/hero/clothes-hero.jpg",
    imageFallback: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    imageAlt: "Luxury clothes collection",
  },
  {
    id: "bags",
    label: "Bags",
    tag: "Carry Forward",
    stat: "64 Pieces",
    link: "/women/bags/armani",
    accent: "#c4a882",
    image: "/assets/hero/bags-hero.jpg",
    imageFallback: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
    imageAlt: "Luxury bags collection",
  },
  {
    id: "perfumes",
    label: "Perfumes",
    tag: "Signature Scents",
    stat: "32 Fragrances",
    link: "/women/perfumes/dior",
    accent: "#b8a0c8",
    image: "/assets/hero/perfumes-hero.jpg",
    imageFallback: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800&q=80",
    imageAlt: "Luxury perfume collection",
  },
];

const Hero = ({ handleOrderPopup }) => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [tick, setTick] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setActiveCategory(prev => (prev + 1) % CATEGORIES.length);
        setTick(t => t + 1);
        setAnimating(false);
      }, 400);
    }, 4000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleCategoryClick = (i) => {
    if (i === activeCategory) return;
    clearInterval(intervalRef.current);
    setAnimating(true);
    setTimeout(() => {
      setActiveCategory(i);
      setTick(t => t + 1);
      setAnimating(false);
    }, 300);
  };

  const cat = CATEGORIES[activeCategory];

  return (
    <section className="hero-root">
      <div className="hero-grain" />
      <div className="hero-grid" />

      {/* ── LEFT ── */}
      <div className="hero-left">
        <div className="hero-issue">
          <span className="hero-issue-line" />
          <span className="hero-issue-text">SS 2026 — Issue No. 01</span>
        </div>

        <div className={`hero-hl-wrap ${animating ? "hero-hl--out" : "hero-hl--in"}`}>
          <p className="hero-eyebrow" style={{ color: cat.accent }}>{cat.tag}</p>
          <h1 className="hero-headline">
            <span className="hero-hl-a">The Art</span>
            <span className="hero-hl-b">of Being</span>
            <span className="hero-hl-c" style={{ WebkitTextStrokeColor: cat.accent }}>{cat.label}</span>
          </h1>
        </div>

        <p className="hero-body">
          Curated luxury for the discerning few. Each piece selected for its craft, provenance, and enduring power to define a moment.
        </p>

        <div className="hero-actions">
          <button
            onClick={() => navigate(cat.link)}
            className="hero-btn-primary"
            style={{ "--btn-accent": cat.accent }}
          >
            <span>Explore {cat.label}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          <button onClick={handleOrderPopup} className="hero-btn-ghost">Order Enquiry</button>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-num">1,000+</span>
            <span className="hero-stat-lbl">Products</span>
          </div>
          <div className="hero-stat-sep" />
          <div className="hero-stat">
            <span className="hero-stat-num">50+</span>
            <span className="hero-stat-lbl">Brands</span>
          </div>
          <div className="hero-stat-sep" />
          <div className="hero-stat">
            <span className="hero-stat-num">100%</span>
            <span className="hero-stat-lbl">Authentic</span>
          </div>
        </div>
      </div>

      {/* ── CENTER TABS ── */}
      <div className="hero-center">
        <div className="hero-tabs">
          {CATEGORIES.map((c, i) => (
            <button
              key={c.id}
              className={`hero-tab ${activeCategory === i ? "hero-tab--on" : ""}`}
              onClick={() => handleCategoryClick(i)}
              style={activeCategory === i ? { "--ta": c.accent } : {}}
            >
              <span className="hero-tab-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="hero-tab-name">{c.label}</span>
              <span className="hero-tab-sub">{c.tag}</span>
              {activeCategory === i && <span className="hero-tab-bar" style={{ background: c.accent }} />}
            </button>
          ))}
        </div>
        <div className="hero-prog">
          <div className="hero-prog-track">
            <div key={tick} className="hero-prog-fill" style={{ "--pc": cat.accent }} />
          </div>
          <span className="hero-prog-lbl">
            {String(activeCategory + 1).padStart(2, "0")} / {String(CATEGORIES.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* ── RIGHT IMAGE CARD ── */}
      <div className="hero-right">
        <div className={`hero-card ${animating ? "hero-card--out" : "hero-card--in"}`}>
          <div className="hero-card-glow" style={{ "--ca": cat.accent }} />
          <div className="hero-card-img-wrap">
            <img
              key={cat.id}
              src={cat.image}
              alt={cat.imageAlt}
              className="hero-card-img"
              onError={e => { e.currentTarget.src = cat.imageFallback; }}
            />
            <div className="hero-card-grad" />
          </div>
          <div className="hero-card-top">
            <span className="hero-card-brand" style={{ color: cat.accent, borderColor: cat.accent }}>RanaBrand</span>
            <span className="hero-card-season">SS 2026</span>
          </div>
          <div className="hero-card-btm">
            <div>
              <p className="hero-card-cat" style={{ color: cat.accent }}>{cat.label}</p>
              <p className="hero-card-tag">{cat.tag}</p>
            </div>
            <div className="hero-card-meta">
              <span className="hero-card-stat">{cat.stat}</span>
              <button
                onClick={() => navigate(cat.link)}
                className="hero-card-btn"
                style={{ "--cb": cat.accent }}
              >View →</button>
            </div>
          </div>
          <div className="hero-card-num" style={{ color: cat.accent }}>
            {String(activeCategory + 1).padStart(2, "0")}
          </div>
          <div className="hero-card-line" style={{ background: cat.accent }} />
        </div>
        <div className="hero-vtext">RanaBrand 2026</div>
      </div>

      {/* ── MOBILE TABS ── */}
      <div className="hero-mobile-tabs">
        {CATEGORIES.map((c, i) => (
          <button
            key={c.id}
            className={`hero-mtab ${activeCategory === i ? "hero-mtab--on" : ""}`}
            onClick={() => handleCategoryClick(i)}
            style={activeCategory === i ? { borderColor: c.accent, color: c.accent } : {}}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* ── SCROLL ── */}
      <div className="hero-scroll">
        <div className="hero-scroll-track"><div className="hero-scroll-dot" /></div>
        <span className="hero-scroll-lbl">Scroll</span>
      </div>
    </section>
  );
};

export default Hero;