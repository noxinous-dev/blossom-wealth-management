"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/lib/constants";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[current];

  return (
    <section className="relative bg-charcoal text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/80 to-charcoal" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
        <div key={current} className="animate-fade-in max-w-3xl">
          <p className="text-xs sm:text-sm font-sans uppercase tracking-[0.2em] text-primary mb-4">
            Blossom Wealth Management
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-8">
            {slide.tagline}
          </h1>
          <Link
            href={slide.href}
            className="inline-block bg-primary hover:bg-primary-dark text-white font-sans text-sm uppercase tracking-wider px-8 py-3 transition-colors"
          >
            {slide.cta}
          </Link>
        </div>

        <div className="absolute bottom-8 right-4 sm:right-8 flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setCurrent(
                (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
              )
            }
            className="p-2 rounded-full border border-white/30 hover:bg-white/10 transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === current ? "bg-primary" : "bg-white/40"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length)}
            className="p-2 rounded-full border border-white/30 hover:bg-white/10 transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
