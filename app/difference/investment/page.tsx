import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CTABanner from "@/components/CTABanner";
import FadeIn from "@/components/FadeIn";
import SchwabLink from "@/components/SchwabModal";
import { SCHWAB_URL } from "@/lib/constants";
import { PAGE_META } from "@/lib/metadata";

export const metadata: Metadata = PAGE_META.investment;

export default function InvestmentPage() {
  return (
    <>
      <PageHeader
        title="Investment Management"
        subtitle="Knowing What You're Paying For"
      />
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
                Blossom Wealth Management utilizes Charles Schwab as custodian, offering
                Institutional Intelligent Portfolios® to our clients.
              </p>
              <SchwabLink
                href={SCHWAB_URL}
                className="inline-block text-primary uppercase tracking-wider text-sm hover:text-primary-dark underline"
              >
                Learn about Institutional Intelligent Portfolios®
              </SchwabLink>
            </div>
          </FadeIn>
        </div>
      </section>
      <CTABanner
        title="What Is Financial Fitness"
        description="Blossom Wealth Management offers a free, no obligation, 30-minute financial consultation."
      />
    </>
  );
}
