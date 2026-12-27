import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Compass } from "lucide-react";
import { HeroSlide } from "../types";

interface HeroSliderProps {
  slides: HeroSlide[];
}

export default function HeroSlider({ slides }: HeroSliderProps) {
  const [current, setCurrent] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides]);

  const selectNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const selectPrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  if (!slides || slides.length === 0) {
    return (
      <div className="h-[75vh] bg-stone-900 flex items-center justify-center text-stone-400">
        No background reels loaded.
      </div>
    );
  }

  return (
    <section id="hero" className="relative h-[85vh] sm:h-[80vh] md:h-[82vh] lg:h-[88vh] overflow-hidden bg-stone-950">
      
      {/* Background Slides */}
      {slides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-out transform ${
            idx === current ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
          }`}
        >
          {/* Main Backdrop Image */}
          <img
            src={slide.imageUrl}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />

          {/* Luxury Cinematic Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-transparent to-stone-950/20"></div>

          {/* Sacred Golden Section Lines */}
          <div className="absolute left-6 right-6 top-6 bottom-6 border border-[#D4AF37]/15 pointer-events-none rounded"></div>
          <div className="absolute left-8 right-8 top-8 bottom-8 border border-[#D4AF37]/5 pointer-events-none rounded"></div>

          {/* Centralized Text Content */}
          <div className="absolute inset-x-0 bottom-16 sm:bottom-24 z-10 max-w-5xl mx-auto px-6 sm:px-12 text-center">
            {/* Traditional Ribbon Accent */}
            <div className="flex items-center justify-center gap-2 mb-3.5 animate-pulse">
              <span className="h-px w-8 bg-[#D4AF37]"></span>
              <Compass className="h-4 w-4 text-[#D4AF37]" />
              <span className="h-px w-8 bg-[#D4AF37]"></span>
            </div>

            {/* Slide Subtitle */}
            <h3 className="text-xs sm:text-sm font-sans font-semibold text-[#D4AF37] uppercase tracking-[0.35em] mb-4">
              {slide.subtitle}
            </h3>

            {/* Slide Title */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black text-stone-50 leading-tight tracking-wider uppercase drop-shadow-lg font-[Cinzel] max-w-4xl mx-auto">
              {slide.title}
            </h1>

            {/* Sacred Architecture Slogan */}
            <p className="text-[10px] sm:text-xs text-stone-300 font-sans tracking-widest mt-4 uppercase border-t border-[#D4AF37]/20 pt-4 max-w-md mx-auto">
              Shilpa Shastra Guidelines &bull; 1000 Year Structural Lifespan
            </p>
          </div>
        </div>
      ))}

      {/* Slide Navigation Left/Right Arrows */}
      {slides.length > 1 && (
        <>
          <button
            onClick={selectPrev}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-2.5 rounded-full border border-stone-100/30 text-stone-100 hover:text-[#D4AF37] bg-stone-900/40 hover:bg-stone-900/80 hover:border-[#D4AF37] transition-all duration-300 z-20"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={selectNext}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-2.5 rounded-full border border-stone-100/30 text-stone-100 hover:text-[#D4AF37] bg-stone-900/40 hover:bg-stone-900/80 hover:border-[#D4AF37] transition-all duration-300 z-20"
            aria-label="Next Slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      {/* Progress Dots Indicators */}
      {slides.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                idx === current ? "w-6 bg-[#D4AF37]" : "w-1.5 bg-stone-500"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}

    </section>
  );
}
