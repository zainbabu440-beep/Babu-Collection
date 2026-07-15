/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, Sparkles } from 'lucide-react';
import { Banner } from '../types';

interface HeroSliderProps {
  banners: Banner[];
  onExploreCategory: (category: string) => void;
}

export default function HeroSlider({ banners, onExploreCategory }: HeroSliderProps) {
  const activeBanners = banners.filter((b) => b.isActive);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (activeBanners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % activeBanners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [activeBanners.length]);

  if (activeBanners.length === 0) {
    return (
      <div className="w-full h-80 sm:h-96 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center border border-gray-200 dark:border-gray-800">
        <p className="text-gray-400 font-medium text-sm">No active banners to display</p>
      </div>
    );
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % activeBanners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + activeBanners.length) % activeBanners.length);
  };

  return (
    <div className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-gray-100 dark:bg-slate-950 border border-gray-100 dark:border-gray-900 group" id="hero-slider-carousel">
      {/* Slides Container */}
      <div className="relative h-[340px] sm:h-[450px] md:h-[500px] w-full">
        {activeBanners.map((banner, index) => {
          const isSelected = index === currentSlide;
          return (
            <div
              key={banner.id}
              className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${
                isSelected ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 pointer-events-none z-0'
              }`}
            >
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/60 to-transparent z-10" />
              
              {/* Image */}
              <img
                src={banner.imageUrl}
                alt={banner.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center select-none"
              />

              {/* Text content card */}
              <div className="absolute inset-y-0 left-0 flex items-center z-20 px-6 sm:px-12 md:px-16 lg:px-20 max-w-2xl">
                <div className="space-y-4 sm:space-y-6 text-white">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primary/20 border border-brand-primary/30 backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5 text-brand-secondary animate-pulse" />
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-brand-secondary">
                      Babu Collection Exclusive
                    </span>
                  </div>

                  {/* Title */}
                  <h1 className="font-display font-black text-3xl sm:text-5xl md:text-6xl leading-tight tracking-tight drop-shadow-sm text-white">
                    {banner.title}
                  </h1>

                  {/* Subtitle */}
                  <p className="text-gray-100 font-sans text-xs sm:text-sm md:text-base leading-relaxed line-clamp-3">
                    {banner.subtitle}
                  </p>

                  {/* Button CTA */}
                  <div className="pt-4">
                    <button
                      onClick={() => onExploreCategory(banner.link)}
                      className="px-8 py-3 rounded-full bg-brand-secondary text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-brand-secondary/20 hover:shadow-xl hover:shadow-brand-secondary/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 group/btn cursor-pointer"
                    >
                      <span>Shop Collection</span>
                      <ChevronRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Decorative shapes from Vibrant Palette Theme */}
              <div className="absolute right-0 bottom-0 w-1/2 h-full hidden md:flex justify-end items-end pointer-events-none overflow-hidden z-10">
                <div className="w-80 h-80 bg-white/10 rounded-full translate-x-20 translate-y-20 blur-3xl" />
                <div className="absolute right-20 bottom-10 w-48 h-64 bg-white/15 rounded-3xl border-4 border-white/20 backdrop-blur-sm transform rotate-6 transition-all duration-500 hover:rotate-12" />
                <div className="absolute right-36 bottom-16 w-48 h-64 bg-white/5 rounded-3xl border-4 border-white/10 backdrop-blur-sm transform -rotate-3 transition-all duration-500 hover:-rotate-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Slide Navigation Buttons */}
      {activeBanners.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm cursor-pointer"
            aria-label="Previous Slide"
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm cursor-pointer"
            aria-label="Next Slide"
          >
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {activeBanners.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {activeBanners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'bg-brand-primary w-6' : 'bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
