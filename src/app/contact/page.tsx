import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import GoldDivider from "@/components/GoldDivider";
import { BUSINESS_INFO } from "@/lib/constants";

export const metadata = {
  title: "Contact Us | Monrose Catering Too",
  description:
    "Ready to plan your next event? Contact Monrose Catering Too for a personalized catering consultation. Serving Los Angeles, Malibu, Westlake Village, and Orange County.",
};

const SERVICE_AREAS = [
  "Los Angeles",
  "Malibu",
  "Westlake Village",
  "Orange County",
  "Thousand Oaks",
  "Calabasas",
  "Beverly Hills",
  "Santa Monica",
];

const HOURS = [
  { day: "Monday - Friday", time: "9:00 AM - 6:00 PM" },
  { day: "Saturday", time: "10:00 AM - 4:00 PM" },
  { day: "Sunday", time: "By Appointment" },
];

const fullAddress = `${BUSINESS_INFO.address.street}, ${BUSINESS_INFO.address.suite}, ${BUSINESS_INFO.address.city}, ${BUSINESS_INFO.address.state} ${BUSINESS_INFO.address.zip}`;

const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(fullAddress)}`;

export default function ContactPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="px-6 py-20 pt-32">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading subtitle="Get in Touch" title="Let's Plan Your Event" as="h1" />
          <p className="mt-6 font-body text-base leading-relaxed text-cream/60">
            Whether you&apos;re planning an intimate dinner or a grand celebration, we&apos;d love
            to hear about your vision. Reach out today for a personalized consultation.
          </p>
        </div>
      </section>

      {/* Main Content: Form + Info */}
      <section className="px-6 pb-20">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[3fr_2fr]">
          {/* Left Column - Contact Form */}
          <div>
            <h3 className="mb-6 font-heading text-2xl font-light text-cream">
              Send Us a Message
            </h3>
            <ContactForm />
          </div>

          {/* Right Column - Contact Info */}
          <div className="space-y-8">
            {/* Contact Information Card */}
            <div className="border-t-2 border-gold bg-dark p-8">
              <h3 className="mb-6 font-heading text-xl font-light text-cream">
                Contact Information
              </h3>
              <ul className="space-y-5">
                {/* Phone */}
                <li className="flex items-start gap-4">
                  <svg
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                  <div>
                    <a
                      href={`tel:${BUSINESS_INFO.phone.replace(/[^\d+]/g, "")}`}
                      className="text-sm text-cream/80 transition-colors hover:text-gold"
                    >
                      {BUSINESS_INFO.phone}
                    </a>
                  </div>
                </li>

                {/* Alt Phone */}
                <li className="flex items-start gap-4">
                  <svg
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                  <div>
                    <a
                      href={`tel:${BUSINESS_INFO.altPhone.replace(/[^\d+]/g, "")}`}
                      className="text-sm text-cream/80 transition-colors hover:text-gold"
                    >
                      {BUSINESS_INFO.altPhone}
                    </a>
                  </div>
                </li>

                {/* Email */}
                <li className="flex items-start gap-4">
                  <svg
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                  <div>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="text-sm text-cream/80 transition-colors hover:text-gold"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </li>

                {/* Address */}
                <li className="flex items-start gap-4">
                  <svg
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                  <div className="text-sm leading-relaxed text-cream/80">
                    <p>{BUSINESS_INFO.address.street}</p>
                    <p>{BUSINESS_INFO.address.suite}</p>
                    <p>
                      {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state}{" "}
                      {BUSINESS_INFO.address.zip}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Service Areas */}
            <div className="border-t border-gold/20 pt-8">
              <h3 className="mb-4 font-heading text-xl font-light text-cream">Areas We Serve</h3>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
                {SERVICE_AREAS.map((area) => (
                  <li key={area} className="flex items-center gap-2 text-sm text-cream/60">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            {/* Hours */}
            <div className="border-t border-gold/20 pt-8">
              <h3 className="mb-4 font-heading text-xl font-light text-cream">
                Consultation Hours
              </h3>
              <ul className="space-y-2">
                {HOURS.map((item) => (
                  <li key={item.day} className="flex justify-between text-sm">
                    <span className="text-cream/60">{item.day}</span>
                    <span className="text-cream/80">{item.time}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs italic text-gold/60">
                Event services available 7 days a week
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-6xl">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block border border-gold/30 bg-dark p-10 text-center transition-colors duration-300 hover:border-gold/60"
          >
            <svg
              className="mx-auto mb-4 h-8 w-8 text-gold/40 transition-colors group-hover:text-gold"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
              />
            </svg>
            <p className="text-sm text-cream/40">{fullAddress}</p>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-gold transition-opacity group-hover:opacity-80">
              View on Google Maps
            </p>
          </a>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-4xl text-center">
          <GoldDivider className="mx-auto mb-8 w-16" />
          <p className="mb-6 font-body text-base text-cream/50">
            Prefer to call? We&apos;re always happy to chat.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-10">
            <a
              href={`tel:${BUSINESS_INFO.phone.replace(/[^\d+]/g, "")}`}
              className="font-heading text-2xl font-light text-gold transition-opacity hover:opacity-80"
            >
              {BUSINESS_INFO.phone}
            </a>
            <span className="hidden h-6 w-px bg-gold/30 sm:block" />
            <a
              href={`tel:${BUSINESS_INFO.altPhone.replace(/[^\d+]/g, "")}`}
              className="font-heading text-2xl font-light text-gold transition-opacity hover:opacity-80"
            >
              {BUSINESS_INFO.altPhone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
