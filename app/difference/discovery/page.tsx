import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CTABanner from "@/components/CTABanner";
import FadeIn from "@/components/FadeIn";
import { PAGE_META } from "@/lib/metadata";

export const metadata: Metadata = PAGE_META.discovery;

export default function DiscoveryPage() {
  return (
    <>
      <PageHeader title="Discovery" />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-charcoal/80 leading-relaxed text-lg">
              We facilitate introductions to thought leaders and successful peers in
              our community. We provide your team with additional resources to
              efficiently realize your legacy.
            </p>
          </FadeIn>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
