import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CTABanner from "@/components/CTABanner";
import FadeIn from "@/components/FadeIn";
import { PAGE_META } from "@/lib/metadata";

export const metadata: Metadata = PAGE_META.philosophy;

export default function PhilosophyPage() {
  return (
    <>
      <PageHeader title="Investment Philosophy" />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="space-y-6 text-charcoal/80 leading-relaxed">
              <p>
                Your investment goals are important to us. We understand that risk
                tolerance and time frame vary from one person to the next. We learn
                about each client so that we may design customized portfolios. We
                educate our clients on the investment landscape and demonstrate how
                diversified holdings blend together to form a cohesive portfolio.
              </p>
              <p>
                Consistent with George&apos;s sustainable background, we incorporate
                triple bottom line investment principles during portfolio creation. We
                believe that the companies best able to compete in the 21st century
                will be conscious about how they impact society and the environment in
                addition to being profitable financially.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
