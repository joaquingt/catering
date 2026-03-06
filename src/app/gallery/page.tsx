import SectionHeading from "@/components/SectionHeading";
import GalleryGrid from "@/components/GalleryGrid";
import CTAButton from "@/components/CTAButton";
import { GALLERY_IMAGES } from "@/lib/constants";

export const metadata = {
  title: "Gallery | Monrose Catering Too",
  description:
    "Browse our portfolio of stunning catering presentations, elegant table settings, and exquisite dishes from weddings, corporate events, and private celebrations.",
};

export default function GalleryPage() {
  return (
    <div className="bg-dark">
      {/* Page Header */}
      <section className="px-6 py-20 pt-32">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading
            subtitle="Our Portfolio"
            title="A Feast for the Eyes"
            as="h1"
          />
          <p className="mt-8 font-body text-base leading-relaxed text-cream/70">
            Every event tells a story through its presentation. Browse our
            collection of culinary artistry and elegant event designs.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-6xl">
          <GalleryGrid images={GALLERY_IMAGES} />
        </div>
      </section>

      {/* Note Section */}
      <section className="px-6 pb-12">
        <p className="mx-auto max-w-xl text-center font-body text-sm italic text-cream/50">
          Images shown are representative of our work. We&apos;d love to share
          our full portfolio with you during a consultation.
        </p>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 pt-8">
        <div className="text-center">
          <p className="mb-8 font-body text-lg text-cream/70">
            Ready to see what we can create for you?
          </p>
          <CTAButton href="/contact">Get in Touch</CTAButton>
        </div>
      </section>
    </div>
  );
}
