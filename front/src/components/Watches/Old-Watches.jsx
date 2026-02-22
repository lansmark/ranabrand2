// src/components/Watches/Watches.jsx - REDESIGNED WITH MODERN AESTHETICS
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectCoverflow } from "swiper/modules";
import { useProductsByCategory } from "../../hooks/useProducts";
import { useBrands } from "../../hooks/useBrands";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

const Watches = ({ title = "Watch Collection", autoplayDelay = 3500, gender = "women" }) => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const { products: watchesData, loading, error } = useProductsByCategory('watches', { gender });
  const uniqueWatchBrands = useBrands(watchesData);

  if (loading) {
    return (
      <section className="watches py-24 bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 dark:from-gray-950 dark:via-slate-900 dark:to-gray-950">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-gray-900 via-slate-700 to-gray-900 dark:from-white dark:via-gray-200 dark:to-white bg-clip-text text-transparent">
            {title}
          </h2>
          <div className="flex justify-center items-center h-96">
            <div className="relative">
              <div className="animate-spin rounded-full h-20 w-20 border-4 border-transparent border-t-amber-500 border-r-amber-400"></div>
              <div className="absolute inset-0 animate-ping rounded-full h-20 w-20 border-2 border-amber-300 opacity-20"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="watches py-24 bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 dark:from-gray-950 dark:via-slate-900 dark:to-gray-950">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12">{title}</h2>
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-8 max-w-md mx-auto">
            <p className="text-red-600 dark:text-red-400 font-medium">Error loading watches: {error}</p>
          </div>
        </div>
      </section>
    );
  }

  if (watchesData.length === 0) {
    return (
      <section className="watches py-24 bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 dark:from-gray-950 dark:via-slate-900 dark:to-gray-950">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12">{title}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg">No watches available</p>
        </div>
      </section>
    );
  }

  return (
    <section className="watches py-24 bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 dark:from-gray-950 dark:via-slate-900 dark:to-gray-950 text-gray-900 dark:text-white transition-all duration-700 overflow-hidden relative">
      
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-amber-200/30 to-orange-300/20 dark:from-amber-600/10 dark:to-orange-500/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-blue-200/30 to-indigo-300/20 dark:from-blue-600/10 dark:to-indigo-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Title Section with Enhanced Typography */}
        <div className="text-center mb-16" data-aos="fade-down">
          <div className="inline-block">
            <p className="text-sm font-semibold tracking-[0.3em] uppercase text-amber-600 dark:text-amber-400 mb-3 opacity-80">
              Timeless Elegance
            </p>
            <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-slate-700 to-gray-900 dark:from-white dark:via-gray-200 dark:to-white bg-clip-text text-transparent leading-tight">
              {title}
            </h2>
            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-amber-500 to-transparent rounded-full"></div>
          </div>
        </div>

        {/* Premium Swiper Slider */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          slidesPerView="auto"
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2,
            slideShadows: false,
          }}
          spaceBetween={30}
          navigation={{
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
          }}
          pagination={{ 
            clickable: true,
            dynamicBullets: true,
          }}
          autoplay={{ delay: autoplayDelay, disableOnInteraction: false }}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 20 },
            640: { slidesPerView: 2, spaceBetween: 25 },
            1024: { slidesPerView: 3, spaceBetween: 30 },
            1280: { slidesPerView: 4, spaceBetween: 35 },
          }}
          className="pb-16 premium-swiper"
        >
          {watchesData.map((watch, index) => {
            const routeName = watch.brand?.toLowerCase() || "unknown";

            return (
              <SwiperSlide key={watch.id} className="!h-auto">
                <div
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  onMouseEnter={() => setHoveredCard(watch.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className="group relative h-full"
                >
                  {/* Glassmorphic Card Container */}
                  <div className="relative h-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/20 dark:border-gray-700/30">
                    
                    {/* Gradient Overlay on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 via-orange-500/0 to-pink-500/0 group-hover:from-amber-500/10 group-hover:via-orange-500/10 group-hover:to-pink-500/10 transition-all duration-500 z-10 pointer-events-none"></div>
                    
                    {/* Shine Effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20">
                      <div className="absolute -inset-full top-0 block h-full w-1/2 transform -skew-x-12 bg-gradient-to-r from-transparent to-white/20 group-hover:animate-shine"></div>
                    </div>

                    {/* Image Container */}
                    <div className="relative h-80 overflow-hidden bg-gradient-to-br from-slate-100 to-gray-100 dark:from-gray-900 dark:to-slate-800">
                      <img
                        src={watch.image_front}
                        alt={watch.name}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                      
                      {/* Floating Badge */}
                      <div className="absolute top-4 right-4 z-30">
                        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-white/40 dark:border-gray-700/40">
                          <span className="text-xs font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent uppercase tracking-wider">
                            {watch.brand}
                          </span>
                        </div>
                      </div>

                      {/* Bottom Gradient Fade */}
                      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    </div>

                    {/* Content Section */}
                    <div className="relative p-6 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
                      {/* Product Name */}
                      <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white line-clamp-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors duration-300">
                        {watch.name}
                      </h3>
                      
                      {/* Product Code */}
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 font-mono tracking-wide">
                        {watch.code}
                      </p>

                      {/* Price and CTA Section */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
                        <div>
                          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Price</p>
                          <p className="text-2xl font-bold bg-gradient-to-r from-amber-600 via-orange-600 to-amber-600 bg-clip-text text-transparent">
                            ${watch.price}
                          </p>
                        </div>
                        
                        <Link
                          to={`/${gender}/watches/${routeName}`}
                          className="group/btn relative px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-bold rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
                        >
                          <span className="relative z-10">Explore</span>
                          <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-pink-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                        </Link>
                      </div>
                    </div>

                    {/* Hover Reveal Details */}
                    <div className={`absolute inset-0 bg-gradient-to-br from-gray-900/95 via-slate-900/95 to-gray-900/95 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 transition-all duration-500 ${
                      hoveredCard === watch.id ? 'opacity-100 visible' : 'opacity-0 invisible'
                    }`}>
                      <div className="transform transition-all duration-500" style={{
                        transform: hoveredCard === watch.id ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.9)'
                      }}>
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </div>
                        <h4 className="text-2xl font-bold text-white mb-2">{watch.name}</h4>
                        <p className="text-amber-400 text-sm mb-4 font-mono">{watch.code}</p>
                        <div className="inline-block bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-2 mb-6">
                          <p className="text-3xl font-bold text-white">${watch.price}</p>
                        </div>
                        <Link
                          to={`/${gender}/watches/${routeName}`}
                          className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 text-sm font-bold rounded-full hover:bg-amber-400 hover:text-white transition-all duration-300 shadow-2xl hover:scale-105 active:scale-95"
                        >
                          <span>View Collection</span>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Custom Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <button className="swiper-button-prev-custom w-14 h-14 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl shadow-xl hover:shadow-2xl flex items-center justify-center text-gray-900 dark:text-white border border-gray-200/50 dark:border-gray-700/50 hover:scale-110 active:scale-95 transition-all duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button className="swiper-button-next-custom w-14 h-14 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl shadow-xl hover:shadow-2xl flex items-center justify-center text-gray-900 dark:text-white border border-gray-200/50 dark:border-gray-700/50 hover:scale-110 active:scale-95 transition-all duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Premium Brand Links Section */}
        <div className="mt-20" data-aos="fade-up" data-aos-delay="200">
          <div className="text-center mb-8">
            <p className="text-sm font-semibold tracking-[0.3em] uppercase text-gray-600 dark:text-gray-400">
              Browse by Brand
            </p>
          </div>
          <div className="flex justify-center gap-4 flex-wrap">
            {uniqueWatchBrands.map((brand, index) => (
              <Link
                key={brand}
                to={`/${gender}/watches/${brand}`}
                data-aos="zoom-in"
                data-aos-delay={index * 50}
                className="group relative px-8 py-4 bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 hover:border-amber-500/50 dark:hover:border-amber-500/50 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 to-orange-500/0 group-hover:from-amber-500/10 group-hover:to-orange-500/10 transition-all duration-300"></div>
                <span className="relative z-10 text-base font-bold text-gray-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 capitalize transition-colors duration-300">
                  {brand}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes shine {
          100% {
            left: 125%;
          }
        }
        .group:hover .animate-shine {
          animation: shine 0.75s;
        }
        
        .premium-swiper .swiper-pagination-bullet {
          background: linear-gradient(135deg, #f59e0b 0%, #ea580c 100%);
          opacity: 0.5;
          width: 12px;
          height: 12px;
          transition: all 0.3s ease;
        }
        
        .premium-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          transform: scale(1.3);
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default Watches;