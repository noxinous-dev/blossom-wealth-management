"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/lib/constants";

const SLIDE_INTERVAL_MS = 6000;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = (index: number) => {
    setCurrent((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goPrev = () => {
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const restartTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
  };

  const handlePrev = () => {
    goPrev();
    restartTimer();
  };

  const handleNext = () => {
    goNext();
    restartTimer();
  };

  const handleDot = (index: number) => {
    goTo(index);
    restartTimer();
  };

  useEffect(() => {
    restartTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const slide = HERO_SLIDES[current];

  return (
    <section className="relative isolate bg-charcoal text-white overflow-hidden">
      {/* Background — behind everything, never interactive */}
      <div className="absolute inset-0 -z-10 pointer-events-none select-none">
        {HERO_SLIDES.map((s, i) => (
          <div
            key={s.image}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={s.image}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover object-center pointer-events-none"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal/75 via-charcoal/45 to-charcoal/20" />
          </div>
        ))}
      </div>

      {/* Foreground: flex column keeps controls in normal document flow */}
      <div className="relative z-10 flex min-h-[480px] md:min-h-[560px] lg:min-h-[640px] flex-col justify-between mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div key={current} className="animate-fade-in max-w-3xl pt-4">
          <p className="text-xs sm:text-sm font-sans uppercase tracking-[0.2em] text-primary mb-4">
            Blossom Wealth Management
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-8 drop-shadow-sm">
            {slide.tagline}
          </h1>
          <Link
            href={slide.href}
            className="inline-block bg-primary hover:bg-primary-dark text-white font-sans text-sm uppercase tracking-wider px-8 py-3 transition-colors"
          >
            {slide.cta}
          </Link>
        </div>

        <div className="flex items-center justify-end gap-2 pt-8 pb-2">
          <button
            type="button"
            onClick={handlePrev}
            className="relative z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-charcoal/50 hover:bg-white/20 transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5 pointer-events-none" />
          </button>
          <div className="flex items-center gap-2 px-1">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleDot(i)}
                className="relative z-30 flex h-11 w-11 items-center justify-center"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === current ? "true" : undefined}
              >
                <span
                  className={`block h-2.5 w-2.5 rounded-full transition-colors pointer-events-none ${
                    i === current ? "bg-primary scale-125" : "bg-white/50"
                  }`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="relative z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-charcoal/50 hover:bg-white/20 transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5 pointer-events-none" />
          </button>
        </div>
      </div>
    </section>
  );
}
