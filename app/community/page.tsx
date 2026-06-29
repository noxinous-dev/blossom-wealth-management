import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CTABanner from "@/components/CTABanner";
import FadeIn from "@/components/FadeIn";
import { PAGE_META } from "@/lib/metadata";

export const metadata: Metadata = PAGE_META.community;

export default function CommunityPage() {
  return (
    <>
      <PageHeader title="Community" />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="space-y-6 text-charcoal/80 leading-relaxed">
              <p>
                George and James went back to their roots and found their calling.
                They returned to their alma mater – which had grown into Dominican
                University of California – to volunteer in the GreenMBA program. The
                brothers supported the group initiative of creating a private equity
                fund focused on green companies.
              </p>
              <p>
                Outside the office, George is active with several non-profits and
                community organizations. George is an adjunct faculty member at
                Dominican, teaching a personal finance course. James serves on the
                Alumni Board, where he focuses on career development by arranging
                internships.
              </p>
              <p>
                We facilitate introductions to thought leaders and successful peers in
                our community. We provide your team with additional resources to
                efficiently realize your legacy.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
