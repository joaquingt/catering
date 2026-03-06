"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import GoldDivider from "@/components/GoldDivider";
import { TEAM_MEMBERS } from "@/lib/constants";

/* ─── Animated wrapper for scroll-triggered sections ─── */

function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── SVG Icons ─── */

function HeartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      className="h-10 w-10 text-gold"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
      />
    </svg>
  );
}

function DiamondIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      className="h-10 w-10 text-gold"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 3l-3 6 9 12 9-12-3-6H6z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 9h18" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21L9 9l3-6 3 6-3 12z"
      />
    </svg>
  );
}

function PaletteIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      className="h-10 w-10 text-gold"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 2C6.48 2 2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V20c0-1.1.9-2 2-2h.5c1.93 0 3.5-1.57 3.5-3.5 0-.88-.33-1.68-.86-2.3C16.34 11.14 22 9.83 22 7c0-2.76-4.48-5-10-5z"
      />
      <circle cx="7.5" cy="11" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="10" cy="7.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="14" cy="7.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="16.5" cy="11" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ─── Main Content ─── */

const stats = [
  { value: "30+", label: "Years of Excellence" },
  { value: "1,000+", label: "Events Catered" },
  { value: "4.8", label: "Average Rating" },
  { value: "15+", label: "Cuisine Styles" },
];

const values = [
  {
    icon: <HeartIcon />,
    title: "Passion",
    description:
      "Every dish is an expression of love. We pour our hearts into each event, treating your celebration as if it were our own.",
  },
  {
    icon: <DiamondIcon />,
    title: "Quality",
    description:
      "From the finest locally sourced ingredients to impeccable presentation, we never compromise on the details that matter.",
  },
  {
    icon: <PaletteIcon />,
    title: "Personalization",
    description:
      "No two events are alike. We craft bespoke menus and experiences tailored to your unique vision and story.",
  },
];

export default function AboutContent() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden">
        <Image
          src="/images/home-1.png"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-deeper/80 via-dark-deeper/50 to-dark-deeper/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.06)_0%,transparent_70%)]" />

        <div className="relative z-10 px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6 text-sm uppercase tracking-[0.3em] text-gold/80"
          >
            Three decades of passion, creativity, and culinary excellence
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="mx-auto max-w-4xl font-heading text-5xl font-light leading-tight text-cream md:text-7xl"
          >
            Our Story
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mx-auto mt-8 h-px w-24 origin-center bg-gold/40"
          />
        </div>
      </section>

      {/* ── Story Section ── */}
      <section className="py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading
              subtitle="Our Journey"
              title="A Legacy of Culinary Excellence"
            />
          </AnimatedSection>

          <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
            <AnimatedSection delay={0.15}>
              <div className="space-y-6 font-body text-base leading-relaxed text-cream/70">
                <p>
                  Founded by Donna with a vision to bring British-inspired
                  elegance to Los Angeles catering, Monrose Catering Too was born
                  from a deep love of food and the conviction that every
                  gathering deserves to be extraordinary.
                </p>
                <p>
                  Over 30 years, what began as intimate dinner parties has grown
                  into one of LA&rsquo;s most trusted full-service catering
                  companies. From Malibu weddings to corporate galas in Westlake
                  Village, the Monrose name has become synonymous with impeccable
                  taste and flawless execution.
                </p>
                <p>
                  The name itself &mdash; Monrose Catering <em>Too</em> &mdash;
                  reflects a commitment to always going the extra mile. It is
                  that &ldquo;too&rdquo; that transforms good into exceptional,
                  ordinary into unforgettable.
                </p>
                <p>
                  Every event is treated as a unique canvas for culinary
                  artistry. Whether crafting a seven-course plated dinner or an
                  interactive station experience, the team approaches each
                  celebration with the same creativity and care that started it
                  all three decades ago.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-gold/30">
                <Image
                  src="/images/about-story.png"
                  alt="The Monrose Catering Too story"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── Team Section ── */}
      <section className="bg-dark py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading
              subtitle="Our Team"
              title="The People Behind the Magic"
            />
          </AnimatedSection>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member, i) => (
              <AnimatedSection key={member.name} delay={i * 0.15}>
                <div className="border-t-2 border-gold/60 bg-dark-deeper p-8">
                  <h3 className="font-heading text-2xl font-light text-cream">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm uppercase tracking-[0.15em] text-gold">
                    {member.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-cream/60">
                    {member.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Chef / Farm-to-Table Section ── */}
      <section className="py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading
              subtitle="In the Kitchen"
              title="Farm-to-Table Philosophy"
            />
          </AnimatedSection>

          <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
            <AnimatedSection delay={0.15} className="order-2 md:order-1">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-gold/30">
                <Image
                  src="/images/about-chef.png"
                  alt="Chef Josh Ellsworth in the kitchen"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3} className="order-1 md:order-2">
              <div className="space-y-6 font-body text-base leading-relaxed text-cream/70">
                <p>
                  Chef Josh Ellsworth brings a modern farm-to-table philosophy
                  that has redefined what Monrose Catering Too offers. His
                  approach begins long before the kitchen &mdash; at the farms,
                  orchards, and local purveyors that supply the freshest seasonal
                  ingredients Southern California has to offer.
                </p>
                <p>
                  Every menu is built around what is at its peak. Spring menus
                  burst with tender greens and citrus, while autumn celebrations
                  feature roasted root vegetables and heritage grains. This
                  devotion to seasonality ensures that each dish carries maximum
                  flavor and vitality.
                </p>
                <p>
                  Chef Josh&rsquo;s innovative techniques &mdash; from
                  slow-smoking and sous-vide to house-cured charcuterie &mdash;
                  elevate classic comfort food into refined culinary experiences.
                  The result is food that is as visually stunning as it is
                  delicious.
                </p>
                <p>
                  It is this marriage of artisan craft and locally sourced
                  integrity that sets Monrose apart, transforming every plate
                  into a story of the land, the season, and the celebration it
                  was made for.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── Values Section ── */}
      <section className="bg-dark py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <SectionHeading
              subtitle="What Drives Us"
              title="Our Core Values"
            />
          </AnimatedSection>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 0.15}>
                <div className="text-center">
                  <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-gold/20 bg-dark-deeper">
                    {value.icon}
                  </div>
                  <h3 className="font-heading text-2xl font-light text-cream">
                    {value.title}
                  </h3>
                  <GoldDivider className="mx-auto mt-4 w-8" />
                  <p className="mt-4 text-sm leading-relaxed text-cream/60">
                    {value.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-dark-deeper py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <AnimatedSection>
            <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`text-center ${
                    i < stats.length - 1
                      ? "md:border-r md:border-gold/15"
                      : ""
                  }`}
                >
                  <p className="font-heading text-5xl font-light text-gold md:text-6xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-cream/50">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 md:py-32">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <AnimatedSection>
            <h2 className="font-heading text-4xl font-light text-cream md:text-5xl">
              Ready to Create Something Extraordinary?
            </h2>
            <GoldDivider className="mx-auto mt-6 w-10" />
            <p className="mt-6 text-base leading-relaxed text-cream/60">
              Let us bring your vision to life with a bespoke catering
              experience tailored to your celebration.
            </p>
            <div className="mt-10">
              <CTAButton href="/contact">
                Let&rsquo;s Create Your Event
              </CTAButton>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
