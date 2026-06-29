import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import CTABanner from "@/components/CTABanner";
import FadeIn from "@/components/FadeIn";
import { FIRM } from "@/lib/constants";
import { PAGE_META } from "@/lib/metadata";

export const metadata: Metadata = PAGE_META.contact;

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact Us" />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <FadeIn>
              <div>
                <h2 className="font-display text-2xl text-charcoal mb-6">
                  {FIRM.shortName}
                </h2>
                <address className="not-italic text-charcoal/80 space-y-2 mb-8">
                  <p>{FIRM.address.street}</p>
                  <p>
                    {FIRM.address.city}, {FIRM.address.state} {FIRM.address.zip}
                  </p>
                </address>
                <div className="space-y-2 text-charcoal/80">
                  <p>
                    James:{" "}
                    <a
                      href={`tel:${FIRM.phone.james.replace(/\./g, "")}`}
                      className="text-primary hover:underline"
                    >
                      {FIRM.phone.james}
                    </a>
                  </p>
                  <p>
                    George:{" "}
                    <a
                      href={`tel:${FIRM.phone.george.replace(/\./g, "")}`}
                      className="text-primary hover:underline"
                    >
                      {FIRM.phone.george}
                    </a>
                  </p>
                  <p>
                    Craig:{" "}
                    <a
                      href={`tel:${FIRM.phone.craig.replace(/\./g, "")}`}
                      className="text-primary hover:underline"
                    >
                      {FIRM.phone.craig}
                    </a>
                  </p>
                  <p>
                    Fax:{" "}
                    <a
                      href={`tel:${FIRM.phone.fax.replace(/\./g, "")}`}
                      className="text-primary hover:underline"
                    >
                      {FIRM.phone.fax}
                    </a>
                  </p>
                  <p>
                    Email:{" "}
                    <a
                      href={`mailto:${FIRM.email.info}`}
                      className="text-primary hover:underline"
                    >
                      {FIRM.email.info}
                    </a>
                  </p>
                </div>
                <p className="mt-8 text-charcoal/70 text-sm leading-relaxed">
                  Blossom Wealth Management offers a free, no obligation, 30-minute
                  financial consultation. Sign-up now and we will contact you to
                  schedule a session at your convenience.
                </p>
              </div>
            </FadeIn>
            <FadeIn>
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
