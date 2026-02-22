// src/components/NavBar/NavBar.jsx
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IoMdSearch } from "react-icons/io";
import { FaCaretDown, FaCartShopping } from "react-icons/fa6";
import DarkMode from "./DarkMode";

const WomenLinks = {
  watches: [
    { id: 1, name: "Emporio Armani", link: "/women/watches/emporio-armani" },
    { id: 2, name: "Armani Exchange", link: "/women/watches/armani-exchange" },
    { id: 3, name: "Guess", link: "/women/watches/guess" },
    { id: 4, name: "Boss", link: "/women/watches/boss" },
    { id: 5, name: "MK", link: "/women/watches/mk" },
    { id: 6, name: "Cavalli", link: "/women/watches/cavalli" },
  ],
  clothes: [
    { id: 1, name: "Dolce & Gabbana", link: "/women/clothes/dolce-gabbana" },
    { id: 2, name: "Michael Kors", link: "/women/clothes/mk" },
    { id: 3, name: "Valentino", link: "/women/clothes/valentino" },
    { id: 4, name: "Armani", link: "/women/clothes/armani" },
  ],
  bags: [
    { id: 1, name: "Armani", link: "/women/bags/armani" },
    { id: 2, name: "Emporio Armani", link: "/women/bags/emporio-armani" },
    { id: 3, name: "Guess", link: "/women/bags/guess" },
    { id: 4, name: "Michael Kors", link: "/women/bags/mk" },
  ],
  perfumes: [
    { id: 1, name: "Dior", link: "/women/perfumes/dior" },
    { id: 2, name: "Chanel", link: "/women/perfumes/chanel" },
    { id: 3, name: "Armani", link: "/women/perfumes/armani" },
    { id: 4, name: "Oud", link: "/women/perfumes/oud" },
  ],
};

const MenLinks = {
  watches: [
    { id: 1, name: "Emporio Armani", link: "/men/watches/emporio-armani" },
    { id: 2, name: "Armani Exchange", link: "/men/watches/armani-exchange" },
    { id: 3, name: "Guess", link: "/men/watches/guess" },
    { id: 4, name: "Boss", link: "/men/watches/boss" },
    { id: 5, name: "MK", link: "/men/watches/mk" },
    { id: 6, name: "Cavalli", link: "/men/watches/cavalli" },
  ],
  clothes: [
    { id: 1, name: "Dolce & Gabbana", link: "/men/clothes/dolce-gabbana" },
    { id: 2, name: "Michael Kors", link: "/men/clothes/mk" },
    { id: 3, name: "Valentino", link: "/men/clothes/valentino" },
    { id: 4, name: "Armani", link: "/men/clothes/armani" },
  ],
  bags: [
    { id: 1, name: "Armani", link: "/men/bags/armani" },
    { id: 2, name: "Emporio Armani", link: "/men/bags/emporio-armani" },
    { id: 3, name: "Guess", link: "/men/bags/guess" },
    { id: 4, name: "Michael Kors", link: "/men/bags/mk" },
  ],
  perfumes: [
    { id: 1, name: "Dior", link: "/men/perfumes/dior" },
    { id: 2, name: "Chanel", link: "/men/perfumes/chanel" },
    { id: 3, name: "Armani", link: "/men/perfumes/armani" },
    { id: 4, name: "Oud", link: "/men/perfumes/oud" },
  ],
};

const NavBar = ({ cartCount }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track cursor only on non-touch devices
  useEffect(() => {
    const isTouchDevice = window.matchMedia("(hover: none)").matches;
    if (isTouchDevice) return;
    const handleMouseMove = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.classList.toggle("menu-open", mobileMenuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [mobileMenuOpen]);

  const isActive = (link) => currentPath === link;
  const isDropdownActive = (prefix) => currentPath.startsWith(prefix);

  return (
    <>
      <nav className={`nb-root ${scrolled ? "nb-root--scrolled" : ""}`}>
        {/* Holographic top border */}
        <div className="nb-top-border" />

        {/* Animated grid background */}
        <div className="nb-grid-bg" />

        {/* Cursor follower glow — hidden on touch via CSS */}
        <div
          className="nb-cursor-glow"
          style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
        />

        <div className="nb-container">
          <div className="nb-inner">

            {/* LOGO */}
            <Link to="/" className="nb-logo">
              <div className="nb-logo-glow" />
              <div className="nb-logo-content">
                <h1 className="nb-logo-text">RanaBrand</h1>
                <div className="nb-logo-line" />
              </div>
            </Link>

            {/* CENTER NAV */}
            <div className="nb-nav">
              <NavLink to="/" label="HOME" active={isActive("/")} />
              <div className="nb-divider" />
              <MegaDropdown label="WOMEN" links={WomenLinks} active={isDropdownActive("/women")} color="pink" />
              <MegaDropdown label="MEN" links={MenLinks} active={isDropdownActive("/men")} color="cyan" />
              <div className="nb-divider" />
              <NavLink to="/contact" label="CONTACT" active={isActive("/contact")} />
            </div>

            {/* ACTIONS */}
            <div className="nb-actions">
              <button className="nb-action-btn nb-search">
                <IoMdSearch className="nb-action-icon" />
              </button>

              <button className="nb-action-btn nb-cart" onClick={() => navigate("/cart")}>
                <FaCartShopping className="nb-action-icon" />
                {cartCount > 0 && (
                  <span className="nb-cart-badge">{cartCount}</span>
                )}
              </button>

              <div className="nb-action-btn nb-darkmode">
                <DarkMode />
              </div>

              {/* Hamburger */}
              <button
                className="nb-hamburger"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                <span className={`nb-bar ${mobileMenuOpen ? "nb-bar--1-open" : ""}`} />
                <span className={`nb-bar ${mobileMenuOpen ? "nb-bar--2-open" : ""}`} />
                <span className={`nb-bar ${mobileMenuOpen ? "nb-bar--3-open" : ""}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom border */}
        <div className="nb-bottom-border" />
      </nav>

      {/* MOBILE MENU */}
      <div className={`nb-mobile-menu ${mobileMenuOpen ? "nb-mobile-menu--open" : ""}`}>
        <div className="nb-mobile-inner">
          <MobileSection label="Navigate" />
          <MobileLink to="/" label="Home" onClick={() => setMobileMenuOpen(false)} />
          <MobileLink to="/contact" label="Contact" onClick={() => setMobileMenuOpen(false)} />

          <MobileSection label="Women's" />
          {Object.entries(WomenLinks).map(([cat, items]) => (
            <div key={cat} className="nb-mobile-cat">
              <p className="nb-mobile-cat-label">{cat}</p>
              {items.map(item => (
                <MobileLink key={item.id} to={item.link} label={item.name} onClick={() => setMobileMenuOpen(false)} sub />
              ))}
            </div>
          ))}

          <MobileSection label="Men's" />
          {Object.entries(MenLinks).map(([cat, items]) => (
            <div key={cat} className="nb-mobile-cat">
              <p className="nb-mobile-cat-label">{cat}</p>
              {items.map(item => (
                <MobileLink key={item.id} to={item.link} label={item.name} onClick={() => setMobileMenuOpen(false)} sub />
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

const NavLink = ({ to, label, active }) => (
  <Link to={to} className={`nb-link ${active ? "nb-link--active" : ""}`}>
    <span className="nb-link-text">{label}</span>
    {active && <div className="nb-link-bar" />}
  </Link>
);

const MegaDropdown = ({ label, links, active, color }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div
      className="nb-dropdown"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className={`nb-link nb-dropdown-btn ${active ? "nb-link--active" : ""}`}>
        <span className="nb-link-text">{label}</span>
        <FaCaretDown className={`nb-caret ${isOpen ? "nb-caret--open" : ""}`} />
      </button>

      <div className={`nb-mega ${isOpen ? "nb-mega--open" : ""} nb-mega--${color}`}>
        <div className="nb-mega-border" />
        <div className="nb-mega-grid">
          {Object.entries(links).map(([category, items]) => (
            <div key={category} className="nb-mega-col">
              <h3 className="nb-mega-heading">{category}</h3>
              {items.map(item => (
                <Link key={item.id} to={item.link} className="nb-mega-link">
                  {item.name}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const MobileSection = ({ label }) => (
  <p className="nb-mobile-section">{label}</p>
);

const MobileLink = ({ to, label, onClick, sub }) => (
  <Link to={to} onClick={onClick} className={`nb-mobile-link ${sub ? "nb-mobile-link--sub" : ""}`}>
    {label}
  </Link>
);

export default NavBar;