"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import CTAButton from "./CTAButton";
import { HERO_SLIDES } from "@/lib/constants";

const INTERVAL_MS = 5500;

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const nextIndex = (current + 1) % HERO_SLIDES.length;
  const slide = HERO_SLIDES[current];

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  /* Auto-advance */
  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, INTERVAL_MS);
    return resetTimer;
  }, [paused]);

  const handleDotClick = (index: number) => {
    setCurrent(index);
    resetTimer();
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured catering events"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-dark-deeper"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      {/* ── Background images (crossfade) ── */}
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.imageSrc}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slide.imageSrc}
            alt={slide.imageAlt}
            fill
            priority={current === 0}
            className="object-cover"
            sizes="100vw"
            quality={85}
          />
        </motion.div>
      </AnimatePresence>

      {/* Preload next slide */}
      <div className="pointer-events-none absolute h-0 w-0 overflow-hidden" aria-hidden="true">
        <Image
          src={HERO_SLIDES[nextIndex].imageSrc}
          alt=""
          fill
          sizes="100vw"
          quality={85}
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-deeper/80 via-dark-deeper/40 to-dark-deeper/90" />

      {/* Decorative accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.06)_0%,transparent_70%)]" />

      {/* ── Text content (wait mode for sequential swap) ── */}
      <div className="relative z-10 px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p className="mb-6 text-sm uppercase tracking-[0.3em] text-gold/80">
              {slide.subtitle}
            </p>
            <h1 className="mx-auto max-w-4xl font-heading text-5xl font-light leading-tight text-cream md:text-7xl">
              {slide.headline}
            </h1>
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto mt-8 h-px w-24 origin-center bg-gold/40"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-10"
        >
          <CTAButton href="/contact">Plan Your Event</CTAButton>
        </motion.div>
      </div>

      {/* ── Dot indicators ── */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => handleDotClick(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === current ? "true" : undefined}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? "h-2 w-6 bg-gold"
                : "h-2 w-2 bg-cream/30 hover:bg-cream/50"
            }`}
          />
        ))}
      </div>

      {/* Screen reader live region */}
      <div aria-live="polite" className="sr-only">
        Slide {current + 1} of {HERO_SLIDES.length}: {slide.headline}
      </div>
    </section>
  );
}
