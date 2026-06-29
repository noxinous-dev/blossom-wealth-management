import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CTABanner from "@/components/CTABanner";
import FadeIn from "@/components/FadeIn";
import { PAGE_META } from "@/lib/metadata";

export const metadata: Metadata = PAGE_META.planning;

const PHASES = [
  {
    number: 1,
    title: "Personal Interview",
    description: "We learn about you",
  },
  {
    number: 2,
    title: "Comprehensive Financial Analysis",
    description: "We construct a comprehensive financial plan as a roadmap",
  },
  {
    number: 3,
    title: "Create Strategic Vision",
    description:
      "We educate you on the investment landscape and create your investment policy statement",
  },
  {
    number: 4,
    title: "Implement Strategic Plan",
    description:
      "May involve: demonstrating how you can efficiently grow assets, utilizing accumulated resources to fund specific needs, creating diversification strategies, working with outside professionals to sell your business, coordinating efficient transfer of assets",
  },
  {
    number: 5,
    title: "Ongoing Monitoring and Education",
    description:
      "We carefully monitor your strategic plan to ensure continuous alignment with your goals. We provide consolidated performance reporting on a periodic basis. We encourage you to communicate any significant change in your situation so that we may make appropriate adjustments.",
  },
];

export default function PlanningPage() {
  return (
    <>
      <PageHeader title="Our Planning Process" />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-charcoal/80 leading-relaxed mb-12">
              Our investment process begins with a personal interview. We learn about
              you – your present financial situation, goals, timeframes and risk
              tolerance. We look beyond your net worth to explore what matters most in
              your life – family, business, hobbies, travel and philanthropy.
            </p>
          </FadeIn>
          <div className="space-y-6">
            {PHASES.map((phase) => (
              <FadeIn key={phase.number}>
                <div className="flex gap-6 border-l-4 border-primary pl-6 py-2">
                  <span className="font-display text-2xl text-gold shrink-0">
                    {phase.number}
                  </span>
                  <div>
                    <h3 className="font-display text-lg text-charcoal mb-1">
                      {phase.title}
                    </h3>
                    <p className="text-charcoal/70 text-sm leading-relaxed">
                      {phase.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
