import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IoMdSearch, IoMdClose } from "react-icons/io";
import { FaCaretDown, FaCartShopping } from "react-icons/fa6";
import DarkMode from "./DarkMode";

// Navigation data
const MenuLinks = [
  { id: 1, name: "Home", link: "/" },
];

const ContactLink = { id: 2, name: "Contact", link: "/contact" };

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
    const handleMouseMove = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const isActive = (link) => currentPath === link;
  const isDropdownActive = (prefix) => currentPath.startsWith(prefix);

  return (
    <>
      {/* FUTURISTIC NAVBAR */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled ? 'bg-black/95' : 'bg-black/80'
      } backdrop-blur-2xl border-b border-cyan-500/20`}>
        
        {/* Holographic top border */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50 animate-pulse"></div>
        
        {/* Animated grid background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(cyan 1px, transparent 1px), linear-gradient(90deg, cyan 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            animation: 'gridMove 20s linear infinite'
          }}></div>
        </div>

        {/* Cursor follower glow */}
        <div 
          className="absolute w-96 h-96 rounded-full pointer-events-none transition-all duration-300 ease-out"
          style={{
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, transparent 70%)',
            left: `${cursorPos.x}px`,
            top: `${cursorPos.y}px`,
            transform: 'translate(-50%, -50%)',
          }}
        ></div>

        <div className="container mx-auto px-6 py-4 relative">
          <div className="flex items-center justify-between">
            
            {/* LEFT: LOGO */}
            <Link to="/" className="relative group z-20">
              <div className="relative">
                {/* Holographic glow */}
                <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-lg opacity-0 group-hover:opacity-75 blur-xl transition-all duration-500"></div>
                
                <div className="relative">
                  <h1 className="text-3xl font-black tracking-tighter">
                    <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                      RanaBrand 
                    </span>
                  </h1>
                  <div className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-cyan-400 via-transparent to-purple-400"></div>
                </div>
              </div>
            </Link>

            {/* CENTER: NAVIGATION */}
            <div className="hidden lg:flex items-center gap-2 absolute left-1/2 -translate-x-1/2">
              <NavLink to="/" label="HOME" active={isActive("/")} />
              
              <div className="h-8 w-px bg-cyan-500/20 mx-2"></div>
              
              <MegaDropdown 
                label="WOMEN" 
                links={WomenLinks}
                active={isDropdownActive("/women")}
                color="pink"
              />
              
              <MegaDropdown 
                label="MEN" 
                links={MenLinks}
                active={isDropdownActive("/men")}
                color="cyan"
              />
              
              <div className="h-8 w-px bg-cyan-500/20 mx-2"></div>
              
              <NavLink to="/contact" label="CONTACT" active={isActive("/contact")} />
            </div>

            {/* RIGHT: ACTIONS */}
            <div className="flex items-center gap-4 z-20">
              {/* Search */}
              <button className="hidden lg:block relative group">
                <div className="absolute -inset-2 bg-cyan-500/0 group-hover:bg-cyan-500/20 rounded-lg blur transition-all duration-300"></div>
                <div className="relative p-2 border border-cyan-500/30 rounded-lg group-hover:border-cyan-400 transition-all duration-300">
                  <IoMdSearch className="text-cyan-400 text-xl" />
                </div>
              </button>

              {/* Cart */}
              <button 
                onClick={() => navigate('/cart')}
                className="relative group"
              >
                <div className="absolute -inset-2 bg-cyan-500/0 group-hover:bg-cyan-500/20 rounded-lg blur transition-all duration-300"></div>
                <div className="relative p-2 border border-cyan-500/30 rounded-lg group-hover:border-cyan-400 transition-all duration-300">
                  <FaCartShopping className="text-cyan-400 text-xl" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-xs font-bold text-black animate-pulse">
                      {cartCount}
                    </span>
                  )}
                </div>
              </button>

              {/* Dark Mode */}
              <div className="relative group">
                <div className="absolute -inset-2 bg-cyan-500/0 group-hover:bg-cyan-500/20 rounded-lg blur transition-all duration-300"></div>
                <div className="relative p-2 border border-cyan-500/30 rounded-lg group-hover:border-cyan-400 transition-all duration-300">
                  <DarkMode />
                </div>
              </div>

              {/* Mobile Menu */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden relative group"
              >
                <div className="absolute -inset-2 bg-cyan-500/0 group-hover:bg-cyan-500/20 rounded-lg blur transition-all duration-300"></div>
                <div className="relative p-2 border border-cyan-500/30 rounded-lg group-hover:border-cyan-400 transition-all duration-300">
                  <div className="w-6 h-5 flex flex-col justify-between">
                    <span className={`h-0.5 bg-cyan-400 transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                    <span className={`h-0.5 bg-cyan-400 transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
                    <span className={`h-0.5 bg-cyan-400 transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Holographic bottom border */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-50"></div>
      </nav>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/98 backdrop-blur-2xl">
          <div className="pt-24 px-6 h-full overflow-y-auto">
            <div className="space-y-4">
              <MobileLink to="/" label="HOME" onClick={() => setMobileMenuOpen(false)} />
              <MobileLink to="/contact" label="CONTACT" onClick={() => setMobileMenuOpen(false)} />
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translateY(0); }
          100% { transform: translateY(50px); }
        }
      `}</style>
    </>
  );
};

// NavLink Component
const NavLink = ({ to, label, active }) => (
  <Link to={to} className="relative group px-4 py-2">
    <div className="absolute -inset-2 bg-cyan-500/0 group-hover:bg-cyan-500/10 rounded transition-all duration-300"></div>
    <span className={`relative text-sm font-bold tracking-widest transition-all duration-300 ${
      active ? 'text-cyan-400' : 'text-gray-400 group-hover:text-cyan-400'
    }`}>
      {label}
    </span>
    {active && (
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-cyan-400 to-blue-400"></div>
    )}
  </Link>
);

// Mega Dropdown
const MegaDropdown = ({ label, links, active, color }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const colorClass = color === 'pink' 
    ? 'from-pink-500 via-purple-500 to-blue-500' 
    : 'from-cyan-500 via-blue-500 to-purple-500';

  return (
    <div 
      className="relative group"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="relative px-4 py-2 group/btn">
        <div className="absolute -inset-2 bg-cyan-500/0 group-hover/btn:bg-cyan-500/10 rounded transition-all duration-300"></div>
        <div className="relative flex items-center gap-2">
          <span className={`text-sm font-bold tracking-widest transition-all duration-300 ${
            active ? 'text-cyan-400' : 'text-gray-400 group-hover/btn:text-cyan-400'
          }`}>
            {label}
          </span>
          <FaCaretDown className={`text-xs transition-transform duration-300 ${isOpen ? 'rotate-180' : ''} ${
            active ? 'text-cyan-400' : 'text-gray-400 group-hover/btn:text-cyan-400'
          }`} />
        </div>
      </button>

      {/* Mega Menu */}
      <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 transition-all duration-300 ${
        isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-4'
      }`}>
        <div className="relative w-[600px] bg-black/95 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl p-6 shadow-2xl">
          {/* Holographic border */}
          <div className={`absolute -inset-px bg-gradient-to-r ${colorClass} opacity-50 rounded-2xl -z-10 blur`}></div>
          
          <div className="grid grid-cols-2 gap-6">
            {Object.entries(links).map(([category, items]) => (
              <div key={category}>
                <h3 className="text-xs font-black tracking-widest text-cyan-400 mb-3 uppercase">{category}</h3>
                <div className="space-y-2">
                  {items.map((item) => (
                    <Link
                      key={item.id}
                      to={item.link}
                      className="block text-sm text-gray-400 hover:text-cyan-400 transition-colors duration-200 hover:translate-x-1 transform"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Mobile Link
const MobileLink = ({ to, label, onClick }) => (
  <Link to={to} onClick={onClick} className="block relative group">
    <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/20 group-hover:to-blue-500/20 rounded transition-all duration-300"></div>
    <div className="relative border border-cyan-500/30 group-hover:border-cyan-400 rounded-lg p-4 transition-all duration-300">
      <span className="text-lg font-bold tracking-widest text-cyan-400">{label}</span>
    </div>
  </Link>
);

export default NavBar;