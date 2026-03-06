import Link from "next/link";
import { BUSINESS_INFO, NAV_LINKS } from "@/lib/constants";
import GoldDivider from "./GoldDivider";

export default function Footer() {
  const { address } = BUSINESS_INFO;

  return (
    <footer className="bg-dark">
      <GoldDivider className="mx-auto w-full max-w-7xl" />

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">
        {/* Brand */}
        <div>
          <p className="mb-4 font-heading text-xl font-light tracking-[0.2em] text-gold">
            {BUSINESS_INFO.name.toUpperCase()}
          </p>
          <p className="text-sm leading-relaxed text-cream/50">
            {BUSINESS_INFO.tagline}
          </p>
        </div>

        {/* Quick links */}
        <div>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-gold/70">
            Quick Links
          </p>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-cream/50 transition-colors duration-300 hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-gold/70">
            Contact
          </p>
          <ul className="space-y-2 text-sm text-cream/50">
            <li>
              <a
                href={`tel:${BUSINESS_INFO.phone.replace(/[^\d+]/g, "")}`}
                className="transition-colors duration-300 hover:text-gold"
              >
                {BUSINESS_INFO.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="transition-colors duration-300 hover:text-gold"
              >
                {BUSINESS_INFO.email}
              </a>
            </li>
            <li>
              {address.street}, {address.suite}
              <br />
              {address.city}, {address.state} {address.zip}
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gold/10 px-6 py-6 text-center">
        <p className="mb-2 text-xs text-cream/30">
          Serving {BUSINESS_INFO.serviceAreas.join(" | ")}
        </p>
        <p className="text-xs text-cream/30">
          &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
