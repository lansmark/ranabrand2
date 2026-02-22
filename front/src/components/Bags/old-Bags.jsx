// src/components/Bags/Bags.jsx - REDESIGNED WITH LUXURY AESTHETICS
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { useProductsByCategory } from "../../hooks/useProducts";
import { useBrands } from "../../hooks/useBrands";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Bags = ({ title = "Bags Collection", autoplayDelay = 3500, gender = "women" }) => {
  const [activeCard, setActiveCard] = useState(null);
  const { products: bagsData, loading, error } = useProductsByCategory('bags', { gender });
  const uniqueBrands = useBrands(bagsData);

  if (loading) {
    return (
      <section className="bags py-24 bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 dark:from-gray-950 dark:via-purple-950 dark:to-gray-950">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12">{title}</h2>
          <div className="flex justify-center items-center h-96">
            <div className="relative">
              <div className="animate-spin rounded-full h-20 w-20 border-4 border-transparent border-t-rose-500 border-r-pink-400"></div>
              <div className="absolute inset-0 animate-pulse rounded-full h-20 w-20 border-2 border-pink-300 opacity-30"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error || bagsData.length === 0) {
    return (
      <section className="bags py-24 bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 dark:from-gray-950 dark:via-purple-950 dark:to-gray-950">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12">{title}</h2>
          <p className="text-gray-600 dark:text-gray-400">{error || "No bags available"}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bags py-24 bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 dark:from-gray-950 dark:via-purple-950 dark:to-gray-950 text-gray-900 dark:text-white transition-all duration-700 relative overflow-hidden">
      
      {/* Ambient Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-rose-300 to-pink-400 dark:from-rose-900/30 dark:to-pink-800/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-tl from-purple-300 to-violet-400 dark:from-purple-900/30 dark:to-violet-800/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Elegant Title Section */}
        <div className="text-center mb-20" data-aos="fade-down">
          <div className="inline-block">
            <p className="text-xs font-bold tracking-[0.4em] uppercase text-rose-600 dark:text-rose-400 mb-4 opacity-90">
              Luxury Collection
            </p>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 dark:from-rose-400 dark:via-pink-400 dark:to-purple-400 bg-clip-text text-transparent leading-tight tracking-tight">
              {title}
            </h2>
            <div className="flex items-center justify-center gap-2">
              <div className="h-[2px] w-20 bg-gradient-to-r from-transparent via-rose-500 to-pink-500 rounded-full"></div>
              <div className="w-2 h-2 rounded-full bg-rose-500"></div>
              <div className="h-[2px] w-20 bg-gradient-to-l from-transparent via-pink-500 to-purple-500 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Luxury Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
          {bagsData.map((bag, index) => {
            const routeName = bag.brand?.toLowerCase() || "unknown";
            const isActive = activeCard === bag.id;

            return (
              <div
                key={bag.id}
                data-aos="fade-up"
                data-aos-delay={index * 80}
                onMouseEnter={() => setActiveCard(bag.id)}
                onMouseLeave={() => setActiveCard(null)}
                className="group perspective"
              >
                {/* Luxury Card */}
                <div className={`relative bg-white/70 dark:bg-gray-900/70 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-2xl border border-white/40 dark:border-gray-800/40 transition-all duration-700 ${
                  isActive ? 'scale-105 shadow-rose-500/20 dark:shadow-rose-500/10' : 'hover:scale-102'
                }`}>
                  
                  {/* Luxury Border Accent */}
                  <div className="absolute inset-0 bg-gradient-to-br from-rose-500/20 via-transparent to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                  
                  {/* Image Section with Parallax Effect */}
                  <div className="relative h-96 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
                    <div className={`absolute inset-0 transition-transform duration-700 ${isActive ? 'scale-110' : 'scale-100'}`}>
                      <img
                        src={bag.image_front}
                        alt={bag.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* Gradient Overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    <div className={`absolute inset-0 bg-gradient-to-br from-rose-500/0 via-pink-500/0 to-purple-500/0 ${
                      isActive ? 'from-rose-500/30 via-pink-500/20 to-purple-500/30' : ''
                    } transition-all duration-700`}></div>

                    {/* Floating Brand Badge */}
                    <div className="absolute top-5 left-5 z-20">
                      <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md px-5 py-2.5 rounded-full shadow-2xl border border-rose-200/50 dark:border-rose-800/50 transform transition-all duration-300 hover:scale-110">
                        <span className="text-xs font-black bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent uppercase tracking-widest">
                          {bag.brand}
                        </span>
                      </div>
                    </div>

                    {/* Quick View Button */}
                    <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                      isActive ? 'opacity-100 visible backdrop-blur-sm bg-black/20' : 'opacity-0 invisible'
                    }`}>
                      <Link
                        to={`/${gender}/bags/${routeName}`}
                        className="transform transition-all duration-300 hover:scale-110 active:scale-95"
                      >
                        <div className="w-20 h-20 rounded-full bg-white dark:bg-gray-900 shadow-2xl flex items-center justify-center border-4 border-rose-500/50">
                          <svg className="w-8 h-8 text-rose-600 dark:text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </div>
                      </Link>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6 relative">
                    {/* Decorative Top Border */}
                    <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-rose-500 to-transparent"></div>
                    
                    <div className="space-y-4">
                      {/* Product Name */}
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white line-clamp-2 min-h-[3.5rem] group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors duration-300">
                        {bag.name}
                      </h3>

                      {/* Product Code with Icon */}
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-rose-500"></div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-mono tracking-wider">
                          {bag.code}
                        </p>
                      </div>

                      {/* Divider */}
                      <div className="h-[1px] bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700"></div>

                      {/* Price and CTA */}
                      <div className="flex items-end justify-between pt-2">
                        <div>
                          <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 dark:text-gray-500 mb-1">
                            Price
                          </p>
                          <p className="text-3xl font-black bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                            ${bag.price}
                          </p>
                        </div>
                        
                        <Link
                          to={`/${gender}/bags/${routeName}`}
                          className="group/btn relative px-6 py-3 bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white text-sm font-bold rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden"
                        >
                          <span className="relative z-10 flex items-center gap-2">
                            View
                            <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                            </svg>
                          </span>
                          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Decorative Corner Elements */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-rose-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Premium Brand Links */}
        <div className="mt-24" data-aos="fade-up">
          <div className="text-center mb-10">
            <p className="text-xs font-bold tracking-[0.4em] uppercase text-gray-600 dark:text-gray-400 mb-3">
              Explore Collections
            </p>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Shop by Brand
            </h3>
          </div>
          
          <div className="flex justify-center gap-5 flex-wrap">
            {uniqueBrands.map((brand, index) => (
              <Link
                key={brand}
                to={`/${gender}/bags/${brand}`}
                data-aos="zoom-in"
                data-aos-delay={index * 60}
                className="group relative"
              >
                <div className="px-10 py-5 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border-2 border-gray-200/50 dark:border-gray-800/50 hover:border-rose-500/50 dark:hover:border-rose-500/50 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden hover:scale-105 active:scale-95">
                  {/* Animated Background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-rose-500/0 via-pink-500/0 to-purple-500/0 group-hover:from-rose-500/10 group-hover:via-pink-500/10 group-hover:to-purple-500/10 transition-all duration-500"></div>
                  
                  {/* Brand Name */}
                  <span className="relative z-10 text-lg font-black text-gray-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 capitalize transition-colors duration-300 tracking-wide">
                    {brand}
                  </span>

                  {/* Decorative Underline */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-0 group-hover:w-3/4 h-[2px] bg-gradient-to-r from-rose-500 to-purple-500 transition-all duration-500 rounded-full"></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .perspective {
          perspective: 1000px;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </section>
  );
};

export default Bags;