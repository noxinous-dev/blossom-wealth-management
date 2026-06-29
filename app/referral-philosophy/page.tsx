import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CTABanner from "@/components/CTABanner";
import FadeIn from "@/components/FadeIn";
import { PAGE_META } from "@/lib/metadata";

export const metadata: Metadata = PAGE_META.referralPhilosophy;

export default function ReferralPhilosophyPage() {
  return (
    <>
      <PageHeader title="Referral Philosophy" />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="space-y-6 text-charcoal/80 leading-relaxed">
              <p>
                We truly enjoy working with our clients. We are most appreciative of
                referrals to like minded family members, friends, co-workers or for
                neighbors, or other connections. We promise to give the same level of
                attention and personal service to every referral.
              </p>
              <p>
                At Blossom, we are particularly adept at guiding people through the
                following life-changing events:
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
      <CTABanner
        buttonText="Refer a Friend"
        description="We promise to give the same level of attention and personal service to every referral."
      />
    </>
  );
}
