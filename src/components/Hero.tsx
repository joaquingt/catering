"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import CTAButton from "./CTAButton";

interface HeroProps {
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  imageSrc?: string;
  overlay?: boolean;
}

export default function Hero({
  title,
  subtitle,
  ctaText,
  ctaHref = "/contact",
  imageSrc,
  overlay = true,
}: HeroProps) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background */}
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
          quality={85}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-dark-deeper via-dark to-dark-deeper" />
      )}

      {/* Overlay */}
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-b from-dark-deeper/80 via-dark-deeper/40 to-dark-deeper/90" />
      )}

      {/* Decorative accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.06)_0%,transparent_70%)]" />

      {/* Content */}
      <div className="relative z-10 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {subtitle && (
            <p className="mb-6 text-sm uppercase tracking-[0.3em] text-gold/80">
              {subtitle}
            </p>
          )}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="mx-auto max-w-4xl font-heading text-5xl font-light leading-tight text-cream md:text-7xl"
        >
          {title}
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto mt-8 h-px w-24 origin-center bg-gold/40"
        />

        {ctaText && ctaHref && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-10"
          >
            <CTAButton href={ctaHref}>{ctaText}</CTAButton>
          </motion.div>
        )}
      </div>
    </section>
  );
}
