import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Image1 from "../../assets/category/watch-add-3.png";
import Image2 from "../../assets/category/bags-2.png";
import Image3 from "../../assets/category/clothes.png";
import Image4 from "../../assets/category/perfumes-6.png";

const CategoryMen = () => {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const categories = [
    {
      id: 1,
      title: "WATCHES",
      subtitle: "Precision",
      description: "Timeless Elegance",
      image: Image1,
      path: "/men/watches",
      gradient: "from-cyan-600 via-blue-600 to-indigo-600",
      accentColor: "cyan",
    },
    {
      id: 2,
      title: "BAGS",
      subtitle: "Utility",
      description: "Essential Style",
      image: Image2,
      path: "/men/bags",
      gradient: "from-slate-600 via-gray-600 to-zinc-600",
      accentColor: "slate",
    },
    {
      id: 3,
      title: "CLOTHES",
      subtitle: "Fashion",
      description: "Modern Aesthetic",
      image: Image3,
      path: "/men/clothes",
      gradient: "from-blue-600 via-indigo-600 to-purple-600",
      accentColor: "blue",
    },
    {
      id: 4,
      title: "PERFUMES",
      subtitle: "Essence",
      description: "Signature Scent",
      image: Image4,
      path: "/men/perfumes",
      gradient: "from-teal-600 via-cyan-600 to-sky-600",
      accentColor: "teal",
    },
  ];

  return (
    <section className="relative py-24 bg-black overflow-hidden">
      
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 animate-grid-flow" style={{
          backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }}></div>
      </div>

      {/* Scan lines */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 animate-scan-vertical" style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(6, 182, 212, 0.5) 4px, rgba(6, 182, 212, 0.5) 6px)'
        }}></div>
      </div>

      {/* Cursor glow */}
      <div 
        className="fixed w-96 h-96 rounded-full pointer-events-none transition-all duration-300 ease-out z-50 mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, transparent 70%)',
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      ></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Title Section */}
        <div className="text-center mb-20">
          <div className="inline-block relative animate-fade-in-down">
            {/* Pulsing glow */}
            <div className="absolute -inset-6 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-3xl animate-pulse-slow"></div>
            
            <div className="relative">
              <div className="text-xs font-bold tracking-[0.5em] uppercase text-cyan-400 mb-4 opacity-80 animate-fade-in">
                Men's Collection
              </div>
              
              <h2 className="text-6xl md:text-7xl font-black tracking-tighter mb-6">
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent animate-gradient-x" style={{ backgroundSize: '200% auto' }}>
                  CHOOSE YOUR
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent animate-gradient-x" style={{ backgroundSize: '200% auto', animationDelay: '0.5s' }}>
                  CATEGORY
                </span>
              </h2>
              
              {/* Animated underline */}
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="h-px w-24 bg-gradient-to-r from-transparent via-cyan-400 to-blue-400 animate-expand-width"></div>
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></div>
                  <div className="absolute inset-0 w-2 h-2 rounded-full bg-blue-400"></div>
                </div>
                <div className="h-px w-24 bg-gradient-to-l from-transparent via-blue-400 to-indigo-400 animate-expand-width"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <div
              key={category.id}
              className="group perspective-1000"
              onMouseEnter={() => setHoveredCard(category.id)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                animation: `slide-up-stagger 1s ease-out ${index * 0.2}s both`
              }}
            >
              <div
                onClick={() => navigate(category.path)}
                className={`relative h-[450px] rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ${
                  hoveredCard === category.id ? 'scale-105 shadow-2xl shadow-cyan-500/20' : 'scale-100'
                }`}
                style={{
                  transform: hoveredCard === category.id 
                    ? 'rotateY(5deg) rotateX(-5deg)' 
                    : 'rotateY(0) rotateX(0)',
                  transformStyle: 'preserve-3d',
                  transition: 'all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
              >
                
                {/* Holographic border glow */}
                <div className={`absolute -inset-[2px] bg-gradient-to-r ${category.gradient} rounded-3xl blur-lg opacity-0 group-hover:opacity-75 transition-opacity duration-700 animate-rotate-border`}></div>
                
                {/* Card background */}
                <div className={`relative h-full bg-gradient-to-br ${category.gradient} rounded-3xl border border-white/10 overflow-hidden backdrop-blur-xl`}>
                  
                  {/* Holographic shine overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  
                  {/* Animated scan beam */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}>
                    <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/20 via-white/5 to-transparent animate-scan-beam"></div>
                  </div>

                  {/* Floating particles on hover */}
                  {hoveredCard === category.id && (
                    <div className="absolute inset-0 pointer-events-none">
                      {[...Array(12)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-1 h-1 bg-white/60 rounded-full animate-particle-float"
                          style={{
                            left: `${15 + i * 7}%`,
                            bottom: `${20 + (i % 3) * 10}%`,
                            animationDelay: `${i * 0.1}s`,
                            animationDuration: `${2 + Math.random()}s`
                          }}
                        ></div>
                      ))}
                    </div>
                  )}

                  {/* Badge */}
                  <div className="absolute top-6 right-6 z-20 animate-fade-in-scale">
                    <div className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/30 rounded-full shadow-lg">
                      <span className="text-xs font-black tracking-[0.2em] text-white uppercase">
                        MEN
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative h-full p-8 flex flex-col justify-between z-10">
                    
                    {/* Top content */}
                    <div className="space-y-3">
                      <div className="text-xs font-bold tracking-[0.3em] uppercase text-white/70 animate-slide-in-left">
                        {category.subtitle}
                      </div>
                      
                      <h3 className="text-5xl font-black tracking-tighter text-white animate-slide-in-left" style={{ animationDelay: '0.1s' }}>
                        {category.title}
                      </h3>
                      
                      <div className="text-sm font-medium text-white/80 animate-slide-in-left" style={{ animationDelay: '0.2s' }}>
                        {category.description}
                      </div>
                      
                      {/* Animated line */}
                      <div className={`h-1 bg-white/30 rounded-full transition-all duration-700 ${
                        hoveredCard === category.id ? 'w-32' : 'w-16'
                      }`}></div>
                    </div>

                    {/* Bottom button */}
                    <button 
                      className="relative group/btn w-full py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border-2 border-white/20 hover:border-white/40 rounded-2xl transition-all duration-500 overflow-hidden shadow-lg hover:shadow-2xl"
                    >
                      {/* Shine effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
                      
                      <span className="relative text-sm font-black tracking-[0.2em] text-white uppercase flex items-center justify-center gap-3">
                        EXPLORE NOW
                        <svg className="w-5 h-5 transform group-hover/btn:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </button>
                  </div>

                  {/* Product Image */}
                  <img
                    src={category.image}
                    alt={category.title}
                    className={`absolute bottom-0 right-0 w-64 h-64 object-contain drop-shadow-2xl transition-all duration-700 ${
                      hoveredCard === category.id 
                        ? 'scale-110 rotate-3 drop-shadow-[0_0_40px_rgba(6,182,212,0.6)]' 
                        : 'scale-100 rotate-0'
                    }`}
                  />

                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-white/20 rounded-tl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-white/20 rounded-br-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes grid-flow {
          0% { transform: translateY(0); }
          100% { transform: translateY(80px); }
        }

        @keyframes scan-vertical {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }

        @keyframes scan-beam {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(400%); }
        }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        @keyframes rotate-border {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes slide-up-stagger {
          from { opacity: 0; transform: translateY(60px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes particle-float {
          0% { transform: translateY(0) scale(0); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translateY(-80px) scale(1); opacity: 0; }
        }

        @keyframes fade-in-down {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes fade-in-scale {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }

        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes expand-width {
          from { width: 0; }
          to { width: 6rem; }
        }

        .perspective-1000 {
          perspective: 1500px;
        }

        .animate-grid-flow {
          animation: grid-flow 30s linear infinite;
        }

        .animate-scan-vertical {
          animation: scan-vertical 12s linear infinite;
        }

        .animate-scan-beam {
          animation: scan-beam 2.5s ease-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }

        .animate-rotate-border {
          animation: rotate-border 6s linear infinite;
        }

        .animate-particle-float {
          animation: particle-float ease-out infinite;
        }

        .animate-fade-in-down {
          animation: fade-in-down 1s ease-out both;
        }

        .animate-fade-in {
          animation: fade-in 1.2s ease-out 0.3s both;
        }

        .animate-fade-in-scale {
          animation: fade-in-scale 0.6s ease-out 0.3s both;
        }

        .animate-slide-in-left {
          animation: slide-in-left 0.8s ease-out both;
        }

        .animate-gradient-x {
          animation: gradient-x 4s ease-in-out infinite;
        }

        .animate-expand-width {
          animation: expand-width 1.5s ease-out 0.5s both;
        }
      `}</style>
    </section>
  );
};

export default CategoryMen;