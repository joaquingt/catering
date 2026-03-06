import HeroCarousel from "@/components/HeroCarousel";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import GoldDivider from "@/components/GoldDivider";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import AnimatedSection from "@/components/AnimatedSection";
import { TESTIMONIALS } from "@/lib/constants";

/* ─────────────────────────────── SVG Icons ─────────────────────────────── */

const WeddingIcon = (
  <svg
    aria-hidden="true"
    width="40"
    height="40"
    viewBox="0 0 40 40"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="14" cy="20" r="8" />
    <circle cx="26" cy="20" r="8" />
  </svg>
);

const CorporateIcon = (
  <svg
    aria-hidden="true"
    width="40"
    height="40"
    viewBox="0 0 40 40"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="8" y="14" width="24" height="20" rx="1" />
    <rect x="14" y="8" width="12" height="6" rx="1" />
    <line x1="20" y1="20" x2="20" y2="28" />
    <line x1="14" y1="20" x2="14" y2="28" />
    <line x1="26" y1="20" x2="26" y2="28" />
  </svg>
);

const CelebrationIcon = (
  <svg
    aria-hidden="true"
    width="40"
    height="40"
    viewBox="0 0 40 40"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 34h8" />
    <path d="M20 34V18" />
    <path d="M12 18h16l-3-12h-10l-3 12z" />
    <circle cx="20" cy="4" r="1.5" fill="currentColor" />
  </svg>
);

/* ──────────────────────────── Service Data ──────────────────────────── */

const SERVICES = [
  {
    title: "Weddings",
    description:
      "From intimate ceremonies to grand receptions, we create bespoke menus and flawless service that honor the beauty of your celebration.",
    icon: WeddingIcon,
  },
  {
    title: "Corporate Events",
    description:
      "Impress clients and inspire teams with sophisticated catering tailored to your brand's image and your event's unique requirements.",
    icon: CorporateIcon,
  },
  {
    title: "Private Celebrations",
    description:
      "Birthdays, anniversaries, milestones -- every personal occasion deserves extraordinary food and effortless hospitality.",
    icon: CelebrationIcon,
  },
];

/* ═══════════════════════════════ PAGE ═══════════════════════════════ */

export default function Home() {
  const featuredTestimonials = TESTIMONIALS.slice(0, 3);

  return (
    <>
      {/* ── Hero Carousel ── */}
      <HeroCarousel />

      {/* ── Intro ── */}
      <AnimatedSection className="bg-dark-deeper py-20 md:py-32">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <SectionHeading
            subtitle="Welcome"
            title="30+ Years of Culinary Excellence"
          />

          <div className="mt-10 space-y-6 font-body text-base leading-relaxed text-cream/70">
            <p>
              For over three decades,{" "}
              <span className="text-cream">Monrose Catering Too</span> has been
              the cornerstone of premium full-service catering across Los
              Angeles, Malibu, and Westlake Village. What began as a passion
              project rooted in{" "}
              <span className="text-cream">British-inspired elegance</span> has
              grown into one of Southern California&rsquo;s most trusted
              culinary teams.
            </p>
            <p>
              Our{" "}
              <span className="text-cream">farm-to-table philosophy</span>{" "}
              guides every menu we design -- sourcing the finest seasonal
              ingredients and transforming them into dishes that are as visually
              stunning as they are unforgettable. Every event is a blank canvas,
              and we treat it with the artistry it deserves.
            </p>
            <p>
              Whether you envision a lavish wedding reception, a polished
              corporate gala, or an intimate dinner under the stars, our team
              delivers meticulous attention to detail and warm, gracious service
              that makes every gathering feel effortless.
            </p>
          </div>
        </div>
      </AnimatedSection>

      <GoldDivider className="mx-auto w-24" />

      {/* ── Services Preview ── */}
      <AnimatedSection className="bg-dark-deeper py-20 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            subtitle="What We Offer"
            title="Our Services"
          />

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            ))}
          </div>

          <div className="mt-14 text-center">
            <CTAButton href="/services">Explore All Services</CTAButton>
          </div>
        </div>
      </AnimatedSection>

      <GoldDivider className="mx-auto w-24" />

      {/* ── Testimonials ── */}
      <AnimatedSection className="bg-dark-deeper py-20 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            subtitle="Client Stories"
            title="Words from Our Guests"
          />

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {featuredTestimonials.map((t) => (
              <TestimonialCard
                key={t.author}
                quote={t.quote}
                author={t.author}
                eventType={t.eventType}
                rating={t.rating}
              />
            ))}
          </div>

          <div className="mt-14 text-center">
            <CTAButton href="/testimonials">Read More Reviews</CTAButton>
          </div>
        </div>
      </AnimatedSection>

      <GoldDivider className="mx-auto w-24" />

      {/* ── Final CTA ── */}
      <AnimatedSection className="bg-dark py-20 md:py-32">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-heading text-4xl font-light leading-tight text-cream md:text-5xl">
            Let&rsquo;s Create Something Memorable
          </h2>
          <GoldDivider className="mx-auto mt-6 w-10" />
          <p className="mt-8 font-body text-base leading-relaxed text-cream/70">
            From intimate gatherings to grand celebrations, we&rsquo;re here to
            bring your vision to life.
          </p>
          <div className="mt-10">
            <CTAButton href="/contact" variant="filled">
              Start Planning
            </CTAButton>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
