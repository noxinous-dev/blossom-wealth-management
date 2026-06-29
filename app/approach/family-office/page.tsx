import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CTABanner from "@/components/CTABanner";
import FadeIn from "@/components/FadeIn";
import { PAGE_META } from "@/lib/metadata";

export const metadata: Metadata = PAGE_META.familyOffice;

export default function FamilyOfficePage() {
  return (
    <>
      <PageHeader
        title="Family Office Services"
        subtitle="Retiring Forward Into a New Life"
      />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="space-y-6 text-charcoal/80 leading-relaxed">
              <p>
                At Blossom Wealth Management, many of our clients want us to integrate
                their tax, philanthropic and estate plans. We bring simplicity to
                complexities so that you can sleep well at night.
              </p>
              <p>
                Our family office services include comprehensive financial planning,
                investment management, estate and business succession planning, and
                coordination with your team of outside professionals.
              </p>
              <Link
                href="/contact"
                className="inline-block text-primary uppercase tracking-wider text-sm hover:text-primary-dark"
              >
                Schedule a Consultation →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
      <CTABanner
        title="Explore Family Office Services"
        description="Blossom Wealth Management offers a free, no obligation, 30-minute financial consultation."
      />
    </>
  );
}
