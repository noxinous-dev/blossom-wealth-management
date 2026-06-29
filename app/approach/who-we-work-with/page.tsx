import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CTABanner from "@/components/CTABanner";
import FadeIn from "@/components/FadeIn";
import { PAGE_META } from "@/lib/metadata";

export const metadata: Metadata = PAGE_META.whoWeWorkWith;

export default function WhoWeWorkWithPage() {
  return (
    <>
      <PageHeader title="Who We Work With" />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="space-y-6 text-charcoal/80 leading-relaxed">
              <p>
                Blossom Wealth Management specializes in the wealth management needs
                of entrepreneurs and business owners. Whatever stage of business
                you&apos;re in—from launching a new startup to planning your exit—we
                can help you develop a strategy in an effort to maximize your assets.
              </p>
              <p>
                Blossom Wealth Management provides comprehensive financial advice to
                entrepreneurs. As a business owner ourselves, our founders George &
                James Salter, are able to offer informed guidance on your complicated
                financial needs. We provide assistance with essential financial planning
                and general business concerns, as well as guidance on more complex,
                entrepreneur-specific issues, such as raising capital, cash flow
                modeling, acquisitions and divestitures, and restructuring.
              </p>
              <p>
                Building a successful business is hard. So is leveraging that success
                in the investment world and securing your financial future. It is our
                view that the right partner can make it easier.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
