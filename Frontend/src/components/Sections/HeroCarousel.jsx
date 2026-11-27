// src/components/Sections/HeroCarousel.jsx

import { useState, useEffect } from "react";
import banner1 from "../../Assest/Banner1.png";
import banner2 from "../../Assest/Banner2.png";
import banner3 from "../../Assest/Banner3.png";

const slides = [
  {
    id: 1,
    imageUrl: banner1,
    alt: "ISO Certification Online India",
    caption: "Apply for ISO Certification Online",
    subCaption: "ISO 9001 • 14001 • 45001 • 22000 • 27001 & more",
  },
  {
    id: 2,
    imageUrl: banner2,
    alt: "ISO Certificate Process in Simple Steps",
    caption: "Get Your ISO Certificate in Simple Steps",
    subCaption: "Documentation • Audit Support • Certificate Issuance",
  },
  {
    id: 3,
    imageUrl: banner3,
    alt: "ISO Certification Consultancy India",
    caption: "100% Online Process",
    subCaption: "Expert Assistance • PAN India Service",
  },
];

const NOTICE_TEXT =
  "This is a private consultancy portal for ISO Certification. Portal fees are consultancy charges only. • Certification body / audit fees extra as applicable.";

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 pt-6 md:pt-8">
      <div className="relative mx-auto w-full max-w-screen-2xl h-64 sm:h-80 md:h-[420px] lg:h-[500px] overflow-hidden rounded-2xl shadow-xl ring-1 ring-slate-900/10 bg-brand-900">

        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentIndex
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105"
            }`}
          >
            {/* Background Image - Optimized for all sizes */}
            <img
              src={slide.imageUrl}
              alt={slide.alt}
              className="absolute inset-0 w-full h-full object-cover"
              loading={index === 0 ? "eager" : "lazy"}
            />

            {/* Teal overlay for better text visibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-900/50 to-brand-900/15" />

            {/* Content */}
            <div className="absolute inset-0 flex items-end z-10">
              <div className="px-5 sm:px-8 md:px-12 pb-24 md:pb-20 max-w-3xl">
                <span className="block mb-3 h-1 w-12 rounded-full bg-accent-400"></span>
                <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight drop-shadow-lg leading-tight">
                  {slide.caption}
                </h2>

                {slide.subCaption && (
                  <p className="mt-3 text-slate-200 text-sm sm:text-base md:text-lg font-medium tracking-wide">
                    {slide.subCaption}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Bottom Marquee Notice */}
        <div className="absolute bottom-0 left-0 right-0 z-20 bg-brand-950/85 backdrop-blur-sm border-t border-white/10 text-white">
          <div className="flex items-center gap-3 px-4 sm:px-6 py-2.5">
            <span className="shrink-0 rounded bg-accent-500 px-2 py-0.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-brand-950">
              Important
            </span>
            <div className="marquee-container relative flex-1 overflow-hidden">
              <div className="marquee inline-flex whitespace-nowrap text-xs sm:text-sm font-medium tracking-wide">
                <span className="mx-12">{NOTICE_TEXT}</span>
                <span className="mx-12">{NOTICE_TEXT}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-14 inset-x-0 md:inset-x-auto md:right-10 z-30 flex justify-center gap-2.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? "w-8 bg-accent-400"
                  : "w-2 bg-white/60 hover:bg-white"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}