import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Image1 from "../../assets/category/watch-add-3.png";
import Image2 from "../../assets/category/bags-2.png";
import Image3 from "../../assets/category/clothes.png";
import Image4 from "../../assets/category/perfumes-6.png";

const CategoryWomen = () => {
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
      subtitle: "Elegance",
      description: "Timeless Beauty",
      image: Image1,
      path: "/women/watches",
      gradient: "from-rose-600 via-pink-600 to-fuchsia-600",
      accentColor: "rose",
    },
    {
      id: 2,
      title: "BAGS",
      subtitle: "Luxury",
      description: "Statement Pieces",
      image: Image2,
      path: "/women/bags",
      gradient: "from-amber-500 via-orange-500 to-red-500",
      accentColor: "amber",
    },
    {
      id: 3,
      title: "CLOTHES",
      subtitle: "Fashion",
      description: "Elegant Style",
      image: Image3,
      path: "/women/clothes",
      gradient: "from-pink-600 via-rose-600 to-red-600",
      accentColor: "pink",
    },
    {
      id: 4,
      title: "PERFUMES",
      subtitle: "Fragrance",
      description: "Divine Scent",
      image: Image4,
      path: "/women/perfumes",
      gradient: "from-purple-600 via-violet-600 to-fuchsia-600",
      accentColor: "purple",
    },
  ];

  return (
    <section className="relative py-24 bg-black overflow-hidden">
      
      {/* Elegant flowing grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 animate-grid-drift" style={{
          backgroundImage: 'linear-gradient(rgba(236, 72, 153, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(236, 72, 153, 0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      {/* Soft scan lines */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 animate-scan-elegant" style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(236, 72, 153, 0.4) 3px, rgba(236, 72, 153, 0.4) 5px)'
        }}></div>
      </div>

      {/* Cursor glow - pink theme */}
      <div 
        className="fixed w-[500px] h-[500px] rounded-full pointer-events-none transition-all duration-300 ease-out z-50 mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, rgba(219, 39, 119, 0.08) 50%, transparent 70%)',
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      ></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Elegant Title Section */}
        <div className="text-center mb-20">
          <div className="inline-block relative animate-elegant-entry">
            {/* Soft pulsing glow */}
            <div className="absolute -inset-8 bg-gradient-to-r from-pink-500/20 via-rose-500/20 to-fuchsia-500/20 blur-3xl animate-glow-gentle"></div>
            
            <div className="relative">
              <div className="text-xs font-bold tracking-[0.5em] uppercase text-pink-400 mb-4 opacity-90 animate-sparkle">
                Women's Collection
              </div>
              
              <h2 className="text-6xl md:text-7xl font-black tracking-tighter mb-6">
                <span className="bg-gradient-to-r from-rose-400 via-pink-400 to-fuchsia-400 bg-clip-text text-transparent animate-shimmer-elegant" style={{ backgroundSize: '200% auto' }}>
                  DISCOVER YOUR
                </span>
                <br />
                <span className="bg-gradient-to-r from-pink-400 via-rose-400 to-red-400 bg-clip-text text-transparent animate-shimmer-elegant" style={{ backgroundSize: '200% auto', animationDelay: '0.5s' }}>
                  STYLE
                </span>
              </h2>
              
              {/* Elegant flowing underline */}
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="h-px w-24 bg-gradient-to-r from-transparent via-pink-400 to-rose-400 animate-flow-line"></div>
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-pink-400 animate-pulse-soft"></div>
                  <div className="absolute inset-0 w-2 h-2 rounded-full bg-rose-400 animate-ping"></div>
                </div>
                <div className="h-px w-24 bg-gradient-to-l from-transparent via-rose-400 to-fuchsia-400 animate-flow-line" style={{ animationDelay: '0.3s' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Elegant Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <div
              key={category.id}
              className="group perspective-1500"
              onMouseEnter={() => setHoveredCard(category.id)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                animation: `float-up-stagger 1.2s ease-out ${index * 0.2}s both`
              }}
            >
              <div
                onClick={() => navigate(category.path)}
                className={`relative h-[450px] rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ${
                  hoveredCard === category.id ? 'scale-105 shadow-2xl shadow-pink-500/20' : 'scale-100'
                }`}
                style={{
                  transform: hoveredCard === category.id 
                    ? 'rotateY(-5deg) rotateX(5deg)' 
                    : 'rotateY(0) rotateX(0)',
                  transformStyle: 'preserve-3d',
                  transition: 'all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
              >
                
                {/* Elegant glowing border */}
                <div className={`absolute -inset-[2px] bg-gradient-to-r ${category.gradient} rounded-3xl blur-lg opacity-0 group-hover:opacity-75 transition-opacity duration-700 animate-pulse-border`}></div>
                
                {/* Card background with elegant gradient */}
                <div className={`relative h-full bg-gradient-to-br ${category.gradient} rounded-3xl border border-white/10 overflow-hidden backdrop-blur-xl`}>
                  
                  {/* Soft shine overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  
                  {/* Flowing light beam */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}>
                    <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/20 via-white/5 to-transparent animate-light-flow"></div>
                  </div>

                  {/* Elegant floating sparkles on hover */}
                  {hoveredCard === category.id && (
                    <div className="absolute inset-0 pointer-events-none">
                      {[...Array(15)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute rounded-full bg-white/80 animate-sparkle-rise"
                          style={{
                            width: `${2 + Math.random() * 3}px`,
                            height: `${2 + Math.random() * 3}px`,
                            left: `${10 + i * 6}%`,
                            bottom: `${15 + (i % 4) * 8}%`,
                            animationDelay: `${i * 0.12}s`,
                            animationDuration: `${2.5 + Math.random() * 1.5}s`
                          }}
                        ></div>
                      ))}
                    </div>
                  )}

                  {/* Elegant Badge */}
                  <div className="absolute top-6 right-6 z-20 animate-badge-entrance">
                    <div className="px-5 py-2 bg-white/15 backdrop-blur-md border border-white/40 rounded-full shadow-xl">
                      <span className="text-xs font-black tracking-[0.2em] text-white uppercase">
                        WOMEN
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative h-full p-8 flex flex-col justify-between z-10">
                    
                    {/* Top content with staggered entrance */}
                    <div className="space-y-3">
                      <div className="text-xs font-bold tracking-[0.3em] uppercase text-white/80 animate-text-entrance">
                        {category.subtitle}
                      </div>
                      
                      <h3 className="text-5xl font-black tracking-tighter text-white animate-text-entrance" style={{ animationDelay: '0.1s' }}>
                        {category.title}
                      </h3>
                      
                      <div className="text-sm font-medium text-white/90 animate-text-entrance" style={{ animationDelay: '0.2s' }}>
                        {category.description}
                      </div>
                      
                      {/* Flowing animated line */}
                      <div className={`h-1 bg-white/30 rounded-full transition-all duration-700 ${
                        hoveredCard === category.id ? 'w-36' : 'w-20'
                      }`}></div>
                    </div>

                    {/* Elegant bottom button */}
                    <button 
                      className="relative group/btn w-full py-4 bg-white/15 hover:bg-white/25 backdrop-blur-md border-2 border-white/30 hover:border-white/50 rounded-2xl transition-all duration-500 overflow-hidden shadow-lg hover:shadow-2xl"
                    >
                      {/* Elegant shine sweep */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                      
                      <span className="relative text-sm font-black tracking-[0.2em] text-white uppercase flex items-center justify-center gap-3">
                        EXPLORE NOW
                        <svg className="w-5 h-5 transform group-hover/btn:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </button>
                  </div>

                  {/* Product Image with elegant entrance */}
                  <img
                    src={category.image}
                    alt={category.title}
                    className={`absolute bottom-0 right-0 w-64 h-64 object-contain drop-shadow-2xl transition-all duration-700 ${
                      hoveredCard === category.id 
                        ? 'scale-110 -rotate-3 drop-shadow-[0_0_50px_rgba(236,72,153,0.7)]' 
                        : 'scale-100 rotate-0'
                    }`}
                  />

                  {/* Elegant corner decorations */}
                  <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-white/30 rounded-tl-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                  <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-white/30 rounded-br-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>

                  {/* Floating heart decoration on hover */}
                  {hoveredCard === category.id && (
                    <div className="absolute top-8 left-8 text-white/20 text-6xl font-light animate-heart-float">
                      ♡
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes grid-drift {
          0% { transform: translate(0, 0); }
          100% { transform: translate(60px, 60px); }
        }

        @keyframes scan-elegant {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }

        @keyframes light-flow {
          0% { transform: translateY(-150%); }
          100% { transform: translateY(450%); }
        }

        @keyframes glow-gentle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }

        @keyframes pulse-border {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        @keyframes float-up-stagger {
          from { opacity: 0; transform: translateY(80px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes sparkle-rise {
          0% { transform: translateY(0) scale(0); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 0.8; }
          100% { transform: translateY(-100px) scale(1); opacity: 0; }
        }

        @keyframes elegant-entry {
          from { opacity: 0; transform: translateY(-40px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes sparkle {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 1; }
        }

        @keyframes badge-entrance {
          from { opacity: 0; transform: scale(0.7) rotate(-10deg); }
          to { opacity: 1; transform: scale(1) rotate(0deg); }
        }

        @keyframes text-entrance {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes shimmer-elegant {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes flow-line {
          0% { width: 0; opacity: 0; }
          50% { opacity: 1; }
          100% { width: 6rem; opacity: 1; }
        }

        @keyframes pulse-soft {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }

        @keyframes heart-float {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.2; }
          50% { transform: translateY(-20px) scale(1.1); opacity: 0.4; }
        }

        .perspective-1500 {
          perspective: 1500px;
        }

        .animate-grid-drift {
          animation: grid-drift 40s linear infinite;
        }

        .animate-scan-elegant {
          animation: scan-elegant 15s linear infinite;
        }

        .animate-light-flow {
          animation: light-flow 3s ease-out infinite;
        }

        .animate-glow-gentle {
          animation: glow-gentle 4s ease-in-out infinite;
        }

        .animate-pulse-border {
          animation: pulse-border 3s ease-in-out infinite;
        }

        .animate-sparkle-rise {
          animation: sparkle-rise ease-out infinite;
        }

        .animate-elegant-entry {
          animation: elegant-entry 1.2s ease-out both;
        }

        .animate-sparkle {
          animation: sparkle 2s ease-in-out infinite;
        }

        .animate-badge-entrance {
          animation: badge-entrance 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.4s both;
        }

        .animate-text-entrance {
          animation: text-entrance 1s ease-out both;
        }

        .animate-shimmer-elegant {
          animation: shimmer-elegant 5s ease-in-out infinite;
        }

        .animate-flow-line {
          animation: flow-line 1.5s ease-out 0.6s both;
        }

        .animate-pulse-soft {
          animation: pulse-soft 2s ease-in-out infinite;
        }

        .animate-heart-float {
          animation: heart-float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default CategoryWomen;