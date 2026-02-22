import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const Hero = ({ handleOrderPopup }) => {
  const navigate = useNavigate();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePos({ x: e.clientX, y: e.clientY });
      setRotation({ x: y * 20, y: x * 20 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Animated gradient mesh
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let time = 0;

    const animate = () => {
      time += 0.005;
      
      const gradient1 = ctx.createRadialGradient(
        canvas.width * (0.5 + Math.sin(time) * 0.3),
        canvas.height * (0.5 + Math.cos(time) * 0.3),
        0,
        canvas.width * (0.5 + Math.sin(time) * 0.3),
        canvas.height * (0.5 + Math.cos(time) * 0.3),
        canvas.width * 0.6
      );
      gradient1.addColorStop(0, 'rgba(6, 182, 212, 0.3)');
      gradient1.addColorStop(1, 'rgba(0, 0, 0, 0)');

      const gradient2 = ctx.createRadialGradient(
        canvas.width * (0.5 + Math.cos(time * 1.3) * 0.3),
        canvas.height * (0.5 + Math.sin(time * 1.3) * 0.3),
        0,
        canvas.width * (0.5 + Math.cos(time * 1.3) * 0.3),
        canvas.height * (0.5 + Math.sin(time * 1.3) * 0.3),
        canvas.width * 0.6
      );
      gradient2.addColorStop(0, 'rgba(147, 51, 234, 0.3)');
      gradient2.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="relative w-full h-screen min-h-[700px] bg-black overflow-hidden">
      
      {/* Animated gradient mesh */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 animate-grid-scroll" style={{
          backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.5) 1px, transparent 1px)',
          backgroundSize: '100px 100px'
        }}></div>
      </div>

      {/* Scan lines */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute inset-0 animate-scan" style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(6, 182, 212, 0.5) 2px, rgba(6, 182, 212, 0.5) 4px)'
        }}></div>
      </div>

      {/* Cursor glow */}
      <div 
        className="fixed w-96 h-96 rounded-full pointer-events-none transition-all duration-300 ease-out z-50 mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.4) 0%, rgba(147, 51, 234, 0.2) 50%, transparent 70%)',
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      ></div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-6 h-full flex items-center justify-between">
        
        {/* LEFT: Text */}
        <div className="w-1/2 space-y-8">
          
          {/* Badge */}
          <div className="inline-block animate-slide-in-left">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full blur-lg opacity-75 group-hover:opacity-100 animate-glow-pulse"></div>
              <div className="relative px-6 py-2 bg-black rounded-full border border-cyan-500/50">
                <span className="text-xs font-bold tracking-[0.3em] uppercase bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  NEXT-GEN LUXURY
                </span>
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="space-y-4">
            <h1 className="text-8xl font-black leading-none tracking-tighter animate-slide-up-1">
              <span className="relative inline-block">
                <span className="absolute -inset-4 bg-gradient-to-r from-cyan-500/30 to-purple-500/30 blur-3xl animate-glow-pulse"></span>
                <span className="relative bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-gradient-shift" style={{ backgroundSize: '200% auto' }}>
                  FUTURE
                </span>
              </span>
            </h1>
            
            <h2 className="text-7xl font-black leading-none tracking-tighter animate-slide-up-2">
              <span className="text-white">OF</span>
              {" "}
              <span className="relative inline-block">
                <span className="absolute -inset-4 bg-gradient-to-r from-purple-500/30 to-pink-500/30 blur-3xl animate-glow-pulse" style={{ animationDelay: '0.5s' }}></span>
                <span className="relative bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
                  FASHION
                </span>
              </span>
            </h2>
          </div>

          {/* Description */}
          <p className="text-xl text-gray-400 max-w-md leading-relaxed font-light animate-fade-up">
            Experience luxury redefined through{" "}
            <span className="text-cyan-400 font-semibold relative">
              holographic design
              <span className="absolute -inset-1 bg-cyan-400/20 blur-lg animate-glow-pulse"></span>
            </span>,{" "}
            <span className="text-purple-400 font-semibold relative">
              immersive technology
              <span className="absolute -inset-1 bg-purple-400/20 blur-lg animate-glow-pulse" style={{ animationDelay: '0.3s' }}></span>
            </span>, and{" "}
            <span className="text-pink-400 font-semibold relative">
              timeless elegance
              <span className="absolute -inset-1 bg-pink-400/20 blur-lg animate-glow-pulse" style={{ animationDelay: '0.6s' }}></span>
            </span>.
          </p>

          {/* CTAs */}
          <div className="flex gap-4 pt-4 animate-slide-up-3">
            <button
              onClick={handleOrderPopup}
              className="group relative px-8 py-4 overflow-hidden rounded-xl transform hover:scale-110 active:scale-95 transition-all duration-300"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-xl blur-lg opacity-75 group-hover:opacity-100 animate-glow-pulse"></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-xl blur opacity-75 animate-gradient-rotate"></div>
              <div className="relative bg-black border-2 border-cyan-500/50 rounded-xl px-8 py-4 group-hover:border-cyan-400 transition-all duration-300">
                <span className="text-sm font-bold tracking-widest bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent uppercase flex items-center gap-2">
                  EXPLORE COLLECTION
                  <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </button>

            <button
              onClick={() => navigate('/women/watches/emporio-armani')}
              className="group relative px-8 py-4 border-2 border-gray-700 hover:border-cyan-500/50 rounded-xl transition-all duration-300 overflow-hidden transform hover:scale-110 active:scale-95"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/10 group-hover:to-purple-500/10 transition-all duration-500"></div>
              <span className="relative text-sm font-bold tracking-widest text-gray-400 group-hover:text-cyan-400 uppercase transition-colors duration-300 flex items-center gap-2">
                VIEW CATALOG
                <svg className="w-4 h-4 transform group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-12 pt-8 border-t border-gray-800 animate-slide-up-4">
            <StatCounter value="1000+" label="Products" delay="0s" />
            <StatCounter value="50+" label="Brands" delay="0.1s" />
            <StatCounter value="100%" label="Authentic" delay="0.2s" />
          </div>
        </div>

        {/* RIGHT: 3D Product */}
        <div className="w-1/2 flex items-center justify-center animate-float-in">
          <div className="relative w-[600px] h-[600px]">
            
            {/* Holographic ring */}
            <div className="absolute inset-0 animate-spin-slow">
              <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20"></div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-400 blur-sm"></div>
            </div>

            {/* Product card */}
            <div 
              className="absolute inset-0 flex items-center justify-center"
              style={{
                transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                transformStyle: 'preserve-3d',
                transition: 'transform 0.3s ease-out'
              }}
            >
              <div className="relative w-96 h-96 rounded-3xl" style={{ transformStyle: 'preserve-3d' }}>
                
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-3xl blur opacity-75 animate-glow-pulse"></div>
                
                <div className="relative w-full h-full bg-gradient-to-br from-gray-900 to-black rounded-3xl border border-cyan-500/30 overflow-hidden">
                  
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                  
                  <div className="relative z-10 h-full p-8 flex flex-col justify-between">
                    <div className="space-y-4">
                      <ProductCategory icon="⌚" label="WATCHES" onClick={() => navigate('/women/watches/emporio-armani')} />
                      <ProductCategory icon="👔" label="CLOTHES" onClick={() => navigate('/women/clothes/dolce-gabbana')} />
                      <ProductCategory icon="👜" label="BAGS" onClick={() => navigate('/women/bags/armani')} />
                      <ProductCategory icon="💎" label="PERFUMES" onClick={() => navigate('/women/perfumes/dior')} />
                    </div>
                    
                    <div className="text-center">
                      <div className="text-xs text-cyan-400 font-bold tracking-[0.3em] uppercase">
                        PREMIUM COLLECTION
                      </div>
                    </div>
                  </div>

                  {/* Particles */}
                  {[...Array(15)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-1 bg-cyan-400/50 rounded-full animate-particle-float"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 2}s`,
                        animationDuration: `${3 + Math.random() * 4}s`
                      }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>

            {/* Orbiting elements */}
            <div className="absolute inset-0 animate-orbit">
              <div className="absolute top-1/4 left-0 w-3 h-3 bg-cyan-400 rounded-full blur-sm"></div>
            </div>
            <div className="absolute inset-0 animate-orbit-reverse">
              <div className="absolute bottom-1/4 right-0 w-3 h-3 bg-purple-400 rounded-full blur-sm"></div>
            </div>

            {/* Floating text */}
            <div className="absolute -top-20 -left-20 text-6xl font-black text-cyan-500/10 animate-float" style={{ animationDelay: '0.5s' }}>
              2026
            </div>
            <div className="absolute -bottom-20 -right-20 text-6xl font-black text-purple-500/10 animate-float" style={{ animationDelay: '1s' }}>
              LUXURY
            </div>
          </div>
        </div>
      </div>

      {/* Scroll */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-slow">
        <div className="text-xs text-cyan-400 font-bold tracking-[0.3em] uppercase">SCROLL</div>
        <div className="w-6 h-10 border-2 border-cyan-500/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-cyan-400 rounded-full animate-scroll-dot"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes slide-up-1 {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slide-up-2 {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slide-up-3 {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slide-up-4 {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes float-in {
          from { opacity: 0; transform: translateY(50px) scale(0.9); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes gradient-rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes glow-pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        @keyframes grid-scroll {
          0% { transform: translateY(0); }
          100% { transform: translateY(100px); }
        }

        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes orbit-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes particle-float {
          0%, 100% { transform: translate(0, 0); opacity: 0; }
          50% { transform: translate(20px, -20px); opacity: 1; }
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translate(-50%, 0); }
          50% { transform: translate(-50%, -10px); }
        }

        @keyframes scroll-dot {
          0% { transform: translateY(0); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(16px); opacity: 0; }
        }

        @keyframes stat-scale {
          from { transform: scale(0); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .animate-slide-in-left {
          animation: slide-in-left 1.2s ease-out 0.3s both;
        }

        .animate-slide-up-1 {
          animation: slide-up-1 1.2s ease-out 0.6s both;
        }

        .animate-slide-up-2 {
          animation: slide-up-2 1.2s ease-out 0.9s both;
        }

        .animate-slide-up-3 {
          animation: slide-up-3 1.2s ease-out 1.4s both;
        }

        .animate-slide-up-4 {
          animation: slide-up-4 1.2s ease-out 1.7s both;
        }

        .animate-fade-up {
          animation: fade-up 1.2s ease-out 1.1s both;
        }

        .animate-float-in {
          animation: float-in 1.4s ease-out 0.7s both;
        }

        .animate-gradient-shift {
          animation: gradient-shift 4s ease-in-out infinite;
        }

        .animate-gradient-rotate {
          animation: gradient-rotate 6s linear infinite;
        }

        .animate-glow-pulse {
          animation: glow-pulse 3s ease-in-out infinite;
        }

        .animate-grid-scroll {
          animation: grid-scroll 20s linear infinite;
        }

        .animate-scan {
          animation: scan 8s linear infinite;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .animate-orbit {
          animation: orbit 8s linear infinite;
        }

        .animate-orbit-reverse {
          animation: orbit-reverse 10s linear infinite;
        }

        .animate-particle-float {
          animation: particle-float ease-in-out infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }

        .animate-scroll-dot {
          animation: scroll-dot 2s ease-in-out infinite;
        }

        .animate-stat-scale {
          animation: stat-scale 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) both;
        }
      `}</style>
    </section>
  );
};

// Product Category Component
const ProductCategory = ({ icon, label, onClick }) => (
  <button
    onClick={onClick}
    className="group relative w-full text-left p-4 rounded-xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 overflow-hidden"
  >
    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/10 group-hover:to-purple-500/10 transition-all duration-300"></div>
    <div className="relative flex items-center gap-4">
      <span className="text-3xl">{icon}</span>
      <div>
        <div className="text-sm font-bold tracking-widest text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300">
          {label}
        </div>
        <div className="text-xs text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
          Explore Collection →
        </div>
      </div>
    </div>
  </button>
);

// Stat Counter Component
const StatCounter = ({ value, label, delay }) => (
  <div 
    className="group cursor-default animate-stat-scale"
    style={{ animationDelay: delay }}
  >
    <div className="relative overflow-hidden">
      <div className="text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-1 transform group-hover:scale-125 transition-transform duration-300">
        {value}
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
    </div>
    <div className="text-xs text-gray-500 uppercase tracking-widest">{label}</div>
  </div>
);

export default Hero;