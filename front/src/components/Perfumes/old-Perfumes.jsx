// src/components/Perfumes/Perfumes.jsx - REDESIGNED WITH ELEGANT AESTHETICS
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { useProductsByCategory } from "../../hooks/useProducts";
import { useBrands } from "../../hooks/useBrands";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Perfumes = ({ title = "Perfumes Collection", autoplayDelay = 3500, gender = "women" }) => {
  const [hoveredId, setHoveredId] = useState(null);
  const { products: perfumesData, loading, error } = useProductsByCategory('perfumes', { gender });
  const uniqueBrands = useBrands(perfumesData);

  if (loading) {
    return (
      <section className="perfumes py-24 bg-gradient-to-br from-purple-50 via-indigo-50 to-violet-50 dark:from-gray-950 dark:via-indigo-950 dark:to-purple-950">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12">{title}</h2>
          <div className="flex justify-center items-center h-96">
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 rounded-full border-4 border-purple-200 dark:border-purple-900"></div>
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-purple-600 animate-spin"></div>
              <div className="absolute inset-2 rounded-full border-4 border-transparent border-t-indigo-500 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error || perfumesData.length === 0) {
    return (
      <section className="perfumes py-24 bg-gradient-to-br from-purple-50 via-indigo-50 to-violet-50 dark:from-gray-950 dark:via-indigo-950 dark:to-purple-950">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12">{title}</h2>
          <p className="text-gray-600 dark:text-gray-400">{error || "No perfumes available"}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="perfumes py-24 bg-gradient-to-br from-purple-50 via-indigo-50 to-violet-50 dark:from-gray-950 dark:via-indigo-950 dark:to-purple-950 text-gray-900 dark:text-white transition-all duration-700 relative overflow-hidden">
      
      {/* Ethereal Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-purple-400/20 to-indigo-500/20 dark:from-purple-600/10 dark:to-indigo-700/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-violet-400/20 to-purple-500/20 dark:from-violet-600/10 dark:to-purple-700/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-indigo-400/10 to-transparent dark:from-indigo-600/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Sophisticated Title Section */}
        <div className="text-center mb-20" data-aos="fade-down">
          <div className="inline-block relative">
            {/* Decorative Elements */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2">
              <svg className="w-16 h-16 text-purple-400/30 dark:text-purple-600/30" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
            </div>
            
            <p className="text-xs font-bold tracking-[0.5em] uppercase text-purple-600 dark:text-purple-400 mb-5 opacity-80">
              Signature Scents
            </p>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-purple-600 via-indigo-600 to-violet-600 dark:from-purple-400 dark:via-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
                {title}
              </span>
            </h2>
            
            {/* Elegant Divider */}
            <div className="flex items-center justify-center gap-3 mt-6">
              <div className="w-1 h-1 rounded-full bg-purple-500 animate-pulse"></div>
              <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-purple-500 to-indigo-500"></div>
              <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
              <div className="h-[1px] w-24 bg-gradient-to-l from-transparent via-indigo-500 to-violet-500"></div>
              <div className="w-1 h-1 rounded-full bg-violet-500 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            </div>
          </div>
        </div>

        {/* Elegant Swiper */}
        <div className="max-w-7xl mx-auto">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={1}
            spaceBetween={30}
            navigation={{
              nextEl: '.perfume-next',
              prevEl: '.perfume-prev',
            }}
            pagination={{ 
              clickable: true,
              dynamicBullets: true,
            }}
            autoplay={{ delay: autoplayDelay, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 25 },
              1024: { slidesPerView: 3, spaceBetween: 30 },
              1280: { slidesPerView: 4, spaceBetween: 35 },
            }}
            className="pb-16 elegant-swiper"
          >
            {perfumesData.map((perfume, index) => {
              const routeName = perfume.brand?.toLowerCase() || "unknown";
              const isHovered = hoveredId === perfume.id;

              return (
                <SwiperSlide key={perfume.id}>
                  <div
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                    onMouseEnter={() => setHoveredId(perfume.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="group h-full"
                  >
                    {/* Elegant Card Container */}
                    <div className="relative h-full bg-white/60 dark:bg-gray-900/60 backdrop-blur-2xl rounded-[2rem] overflow-hidden shadow-2xl hover:shadow-purple-500/20 dark:hover:shadow-purple-500/10 transition-all duration-700 border border-white/50 dark:border-gray-800/50">
                      
                      {/* Shimmer Effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/5 to-white/0 group-hover:via-white/10 transition-all duration-700 pointer-events-none"></div>

                      {/* Image Container */}
                      <div className="relative h-96 overflow-hidden bg-gradient-to-br from-purple-100/50 to-indigo-100/50 dark:from-purple-900/20 dark:to-indigo-900/20">
                        <div className={`absolute inset-0 transition-all duration-700 ${isHovered ? 'scale-105 rotate-2' : 'scale-100 rotate-0'}`}>
                          <img
                            src={perfume.image_front}
                            alt={perfume.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Gradient Vignette */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                        <div className={`absolute inset-0 bg-gradient-to-br from-purple-600/0 via-indigo-600/0 to-violet-600/0 ${
                          isHovered ? 'from-purple-600/20 via-indigo-600/10 to-violet-600/20' : ''
                        } transition-all duration-700`}></div>

                        {/* Floating Brand Tag */}
                        <div className="absolute top-6 right-6 z-20">
                          <div className="group/tag bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-6 py-3 rounded-full shadow-2xl border border-purple-200/50 dark:border-purple-800/50 hover:scale-110 transition-all duration-300">
                            <span className="text-xs font-black bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent uppercase tracking-[0.15em]">
                              {perfume.brand}
                            </span>
                          </div>
                        </div>

                        {/* Hover Icon */}
                        <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                          isHovered ? 'opacity-100 backdrop-blur-sm bg-black/30' : 'opacity-0'
                        }`}>
                          <div className="w-16 h-16 rounded-full bg-white dark:bg-gray-900 shadow-2xl flex items-center justify-center border-2 border-purple-400 dark:border-purple-600 transform transition-all duration-300 hover:scale-110">
                            <svg className="w-7 h-7 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                          </div>
                        </div>
                      </div>

                      {/* Content Section */}
                      <div className="p-7 relative">
                        {/* Subtle Top Border */}
                        <div className="absolute top-0 left-7 right-7 h-[1px] bg-gradient-to-r from-transparent via-purple-300 dark:via-purple-700 to-transparent"></div>

                        {/* Product Name */}
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 min-h-[3.5rem] group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">
                          {perfume.name}
                        </h3>

                        {/* Product Code */}
                        <div className="flex items-center gap-2 mb-5">
                          <svg className="w-3 h-3 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6z" />
                          </svg>
                          <p className="text-sm text-gray-500 dark:text-gray-400 font-mono tracking-wider">
                            {perfume.code}
                          </p>
                        </div>

                        {/* Elegant Separator */}
                        <div className="h-[1px] bg-gradient-to-r from-gray-200 via-purple-200 to-gray-200 dark:from-gray-700 dark:via-purple-800 dark:to-gray-700 mb-5"></div>

                        {/* Price and Action */}
                        <div className="flex items-end justify-between">
                          <div className="space-y-1">
                            <p className="text-[9px] font-bold tracking-[0.25em] uppercase text-gray-400 dark:text-gray-500">
                              From
                            </p>
                            <p className="text-3xl font-black bg-gradient-to-r from-purple-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                              ${perfume.price}
                            </p>
                          </div>
                          
                          <Link
                            to={`/${gender}/perfumes/${routeName}`}
                            className="group/btn relative px-7 py-3.5 bg-gradient-to-r from-purple-500 via-indigo-500 to-violet-500 text-white text-sm font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden"
                          >
                            <span className="relative z-10 flex items-center gap-2">
                              Explore
                              <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                              </svg>
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                          </Link>
                        </div>
                      </div>

                      {/* Corner Decoration */}
                      <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-purple-500/5 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Custom Navigation */}
          <div className="flex justify-center gap-5 mt-12">
            <button className="perfume-prev group w-16 h-16 rounded-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-2xl hover:shadow-purple-500/20 flex items-center justify-center border-2 border-purple-200/50 dark:border-purple-800/50 hover:border-purple-500 dark:hover:border-purple-500 hover:scale-110 active:scale-95 transition-all duration-300">
              <svg className="w-6 h-6 text-purple-600 dark:text-purple-400 transform group-hover:-translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="perfume-next group w-16 h-16 rounded-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-2xl hover:shadow-purple-500/20 flex items-center justify-center border-2 border-purple-200/50 dark:border-purple-800/50 hover:border-purple-500 dark:hover:border-purple-500 hover:scale-110 active:scale-95 transition-all duration-300">
              <svg className="w-6 h-6 text-purple-600 dark:text-purple-400 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Sophisticated Brand Links */}
        <div className="mt-24" data-aos="fade-up" data-aos-delay="200">
          <div className="text-center mb-12">
            <div className="inline-block relative">
              <p className="text-xs font-bold tracking-[0.5em] uppercase text-purple-600 dark:text-purple-400 mb-3">
                Discover More
              </p>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Featured Brands
              </h3>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-16 h-[2px] bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"></div>
            </div>
          </div>

          <div className="flex justify-center gap-6 flex-wrap max-w-5xl mx-auto">
            {uniqueBrands.map((brand, index) => (
              <Link
                key={brand}
                to={`/${gender}/perfumes/${brand}`}
                data-aos="zoom-in"
                data-aos-delay={index * 70}
                className="group relative"
              >
                <div className="relative px-10 py-5 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-2xl border-2 border-purple-200/40 dark:border-purple-800/40 hover:border-purple-500 dark:hover:border-purple-500 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden hover:scale-105 active:scale-95">
                  {/* Animated Gradient Background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-indigo-500/0 to-violet-500/0 group-hover:from-purple-500/10 group-hover:via-indigo-500/10 group-hover:to-violet-500/10 transition-all duration-500"></div>
                  
                  {/* Brand Name */}
                  <span className="relative z-10 text-lg font-black text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 capitalize transition-colors duration-300 tracking-wide">
                    {brand}
                  </span>

                  {/* Underline Animation */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-0 group-hover:w-2/3 h-[2px] bg-gradient-to-r from-purple-500 via-indigo-500 to-violet-500 transition-all duration-500 rounded-full"></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .elegant-swiper .swiper-pagination-bullet {
          background: linear-gradient(135deg, #9333ea 0%, #6366f1 50%, #8b5cf6 100%);
          opacity: 0.4;
          width: 10px;
          height: 10px;
          transition: all 0.3s ease;
        }
        
        .elegant-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          transform: scale(1.5);
          box-shadow: 0 0 20px rgba(147, 51, 234, 0.5);
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </section>
  );
};

export default Perfumes;