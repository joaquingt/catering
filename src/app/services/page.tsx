import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import GoldDivider from "@/components/GoldDivider";
import {
  EVENT_TYPES,
  SERVICE_STYLES,
  CUISINE_TYPES,
  DIETARY_OPTIONS,
  ADDITIONAL_SERVICES,
} from "@/lib/constants";
import { HeroContent, FadeInCard } from "./ServicesAnimations";

export const metadata = {
  title: "Services & Menus | Monrose Catering Too",
  description:
    "Explore our full range of catering services from elegant plated dinners to interactive food stations. Weddings, corporate events, and private celebrations across Los Angeles.",
};

const BAR_SERVICES = [
  {
    name: "Full Bar Service",
    description: "Premium spirits, craft cocktails, and professional bartenders",
  },
  {
    name: "Signature Cocktails",
    description: "Custom-crafted cocktails designed for your event theme",
  },
  {
    name: "Champagne Toast",
    description: "Curated sparkling selections for celebratory moments",
  },
  {
    name: "Wine Pairings",
    description: "Expert sommelier-selected wines matched to each course",
  },
  {
    name: "Non-Alcoholic Craft Beverages",
    description: "Artisanal mocktails, fresh juices, and specialty drinks",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden">
        <Image
          src="/images/home-3.jpg"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-deeper/80 via-dark-deeper/50 to-dark-deeper/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.06)_0%,transparent_70%)]" />

        <div className="relative z-10 px-6 text-center">
          <HeroContent>
            <p className="mb-6 text-sm uppercase tracking-[0.3em] text-gold/80">
              Customizable catering where your choices are limited only by your
              imagination
            </p>
            <h1 className="mx-auto max-w-4xl font-heading text-5xl font-light leading-tight text-cream md:text-7xl">
              Services & Menus
            </h1>
            <div className="mx-auto mt-8 h-px w-24 bg-gold/40" />
          </HeroContent>
        </div>
      </section>

      {/* ── Event Types ── */}
      <section className="bg-dark-deeper px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            subtitle="Events We Cater"
            title="Every Occasion, Elevated"
          />

          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {EVENT_TYPES.map((event) => (
              <FadeInCard key={event}>
                <div className="group border-l-2 border-gold/30 bg-dark px-5 py-4 transition-all duration-300 hover:border-gold hover:shadow-[0_0_20px_rgba(201,169,110,0.08)]">
                  <p className="font-heading text-lg font-light text-cream/90 transition-colors duration-300 group-hover:text-cream">
                    {event}
                  </p>
                </div>
              </FadeInCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Service Styles ── */}
      <section className="bg-dark px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            subtitle="How We Serve"
            title="Service Styles"
          />

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_STYLES.map((style) => (
              <FadeInCard key={style.name}>
                <div className="group flex h-full flex-col border border-gold/20 bg-dark-deeper p-8 transition-all duration-300 hover:border-gold/50 hover:shadow-[0_0_30px_rgba(201,169,110,0.06)]">
                  <h3 className="font-heading text-2xl font-light text-cream">
                    {style.name}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-cream/60">
                    {style.description}
                  </p>
                  <div className="mt-6 border-t border-gold/10 pt-4">
                    <span className="text-xs uppercase tracking-widest text-cream/40">
                      Starting at
                    </span>
                    <p className="mt-1 font-heading text-2xl font-light text-gold">
                      {style.startingPrice}
                      {style.startingPrice !== "Custom" && (
                        <span className="ml-1 text-sm text-cream/40">/person</span>
                      )}
                    </p>
                  </div>
                </div>
              </FadeInCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cuisine Grid ── */}
      <section className="bg-dark-deeper px-6 py-24 md:py-32">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            subtitle="Global Flavors"
            title="Our Cuisine Selection"
          />

          <div className="mt-16 flex flex-wrap justify-center gap-3">
            {CUISINE_TYPES.map((cuisine) => (
              <FadeInCard key={cuisine}>
                <span className="inline-block border border-gold/25 bg-dark px-5 py-2.5 text-sm tracking-wide text-cream/80 transition-all duration-300 hover:border-gold/60 hover:text-cream">
                  {cuisine}
                </span>
              </FadeInCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bar & Beverage Services ── */}
      <section className="bg-dark px-6 py-24 md:py-32">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            subtitle="Raise a Glass"
            title="Bar & Beverage Services"
          />

          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BAR_SERVICES.map((service) => (
              <FadeInCard key={service.name}>
                <div className="group flex items-start gap-4 border border-gold/15 bg-dark-deeper p-6 transition-all duration-300 hover:border-gold/40">
                  {/* Wine glass icon */}
                  <div className="mt-0.5 shrink-0 text-gold/70 transition-colors duration-300 group-hover:text-gold">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M8 2h8l-2 9a4 4 0 0 1-4 0L8 2z" />
                      <path d="M12 11v8" />
                      <path d="M8 19h8" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-light text-cream">
                      {service.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-cream/50">
                      {service.description}
                    </p>
                  </div>
                </div>
              </FadeInCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Dietary Accommodations ── */}
      <section className="bg-dark-deeper px-6 py-24 md:py-32">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            subtitle="For Every Guest"
            title="Dietary Accommodations"
          />

          <div className="mt-16 flex flex-wrap justify-center gap-3">
            {DIETARY_OPTIONS.map((option) => (
              <FadeInCard key={option}>
                <span className="inline-flex items-center gap-2 border border-gold/25 bg-dark px-5 py-2.5 text-sm tracking-wide text-cream/80 transition-all duration-300 hover:border-gold/60 hover:text-cream">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold/60" />
                  {option}
                </span>
              </FadeInCard>
            ))}
          </div>

          <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-relaxed text-cream/50">
            We believe every guest deserves an exceptional dining experience. Our
            chefs expertly accommodate all dietary needs without compromising
            flavor.
          </p>
        </div>
      </section>

      {/* ── Additional Services ── */}
      <section className="bg-dark px-6 py-24 md:py-32">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            subtitle="Beyond the Menu"
            title="Additional Services"
          />

          <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ADDITIONAL_SERVICES.map((service) => (
              <FadeInCard key={service}>
                <div className="flex items-center gap-3 px-2 py-3">
                  {/* Gold checkmark */}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 text-gold"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-sm text-cream/80">{service}</span>
                </div>
              </FadeInCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing Note & CTA ── */}
      <section className="bg-dark-deeper px-6 py-24 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <GoldDivider className="mx-auto w-16" />

          <p className="mt-10 font-heading text-2xl font-light leading-relaxed text-cream/80 md:text-3xl">
            Every event is unique, and our pricing reflects the personalized
            attention we give to each celebration.
          </p>

          <p className="mt-6 text-sm leading-relaxed text-cream/50">
            Contact us for a customized quote tailored to your vision.
          </p>

          <div className="mt-10">
            <CTAButton href="/contact">Request a Quote</CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
