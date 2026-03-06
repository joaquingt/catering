import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import GoldDivider from "@/components/GoldDivider";
import { TESTIMONIALS, BUSINESS_INFO } from "@/lib/constants";
import AnimatedTestimonials from "./AnimatedTestimonials";

export const metadata = {
  title: "Testimonials | Monrose Catering Too",
  description:
    "Read what our clients say about their experience with Monrose Catering Too. 4.8/5 rating from 38+ reviews. Trusted by Los Angeles for over 30 years.",
};

function GoldStars({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;

  return (
    <div
      className="flex gap-1.5 text-gold"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: fullStars }).map((_, i) => (
        <svg key={`full-${i}`} className="h-6 w-6 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      {hasHalf && (
        <svg className="h-6 w-6" viewBox="0 0 20 20">
          <defs>
            <linearGradient id="summary-half-star">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <path
            fill="url(#summary-half-star)"
            stroke="currentColor"
            strokeWidth="0.5"
            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
          />
        </svg>
      )}
    </div>
  );
}

export default function TestimonialsPage() {
  const featuredTestimonial = TESTIMONIALS[0];

  return (
    <div className="bg-dark-deeper">
      {/* ─── Page Header ─── */}
      <section className="relative py-20 pt-32 overflow-hidden">
        <Image
          src="/images/home-9.jpg"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-dark-deeper/85" />
        <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
          <SectionHeading
            subtitle="Client Stories"
            title="What Our Guests Say"
            centered
            light
          />
          <p className="mt-8 font-body text-base leading-relaxed text-cream/70">
            With a {BUSINESS_INFO.rating} out of 5 rating and{" "}
            {BUSINESS_INFO.totalReviews}+ glowing reviews, we&apos;re honored by
            the trust our clients place in us. Here&apos;s what they have to say.
          </p>
        </div>
      </section>

      {/* ─── Featured Quote ─── */}
      <section className="bg-dark py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="relative border-l-2 border-gold/30 pl-10 md:pl-16">
            {/* Decorative quote mark */}
            <span className="absolute -left-1 top-0 -translate-x-1/2 font-heading text-7xl leading-none text-gold/25 md:text-8xl">
              &ldquo;
            </span>

            <blockquote>
              <p className="font-heading text-2xl leading-relaxed text-cream/90 italic md:text-3xl">
                {featuredTestimonial.quote}
              </p>
            </blockquote>

            <GoldDivider className="my-8 w-16" />

            <footer>
              <p className="font-heading text-xl text-cream">
                {featuredTestimonial.author}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold/60">
                {featuredTestimonial.eventType}
              </p>
            </footer>
          </div>
        </div>
      </section>

      {/* ─── Rating Summary Bar ─── */}
      <section className="border-y border-gold/10 bg-dark-deeper py-12">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-6 text-center">
          <div className="flex items-center gap-4">
            <span className="font-heading text-4xl font-light text-cream">
              {BUSINESS_INFO.rating}
            </span>
            <div className="flex flex-col items-start gap-1">
              <GoldStars rating={BUSINESS_INFO.rating} />
              <span className="text-xs text-cream/40">out of 5</span>
            </div>
          </div>
          <p className="text-sm text-cream/50">
            Based on {BUSINESS_INFO.totalReviews}+ reviews from WeddingWire and
            Yelp
          </p>
        </div>
      </section>

      {/* ─── All Reviews Grid (client component for animations) ─── */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6">
          <AnimatedTestimonials testimonials={TESTIMONIALS} />
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section className="bg-dark py-24">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <SectionHeading
            subtitle="Get in Touch"
            title="Ready to Start Planning?"
            centered
            light
          />
          <p className="mt-8 font-body text-base leading-relaxed text-cream/70">
            Join our family of satisfied clients and let us make your next event
            unforgettable.
          </p>
          <div className="mt-10">
            <CTAButton href="/contact" variant="outline">
              Plan Your Event
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}
