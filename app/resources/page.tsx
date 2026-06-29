import type { Metadata } from "next";
import { BookOpen, Calculator, Video, ExternalLink } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CTABanner from "@/components/CTABanner";
import FadeIn from "@/components/FadeIn";
import { NEWSLETTERS } from "@/lib/constants";
import { PAGE_META } from "@/lib/metadata";

export const metadata: Metadata = PAGE_META.resources;

const SECTIONS = [
  {
    id: "flipbooks",
    title: "Flipbooks",
    icon: BookOpen,
    description: "Browse our firm brochures and educational materials.",
    items: [
      {
        label: "View Our Firm Brochure",
        href: "https://www.blossomwm.com/files/108085/Blossom_Wealth_Management_Brochure.pdf",
      },
    ],
  },
  {
    id: "videos",
    title: "Videos",
    icon: Video,
    description: "We have interesting videos for you to watch on our site.",
    items: [
      {
        label: "5 Points to Consider When Starting a Business",
        href: "https://www.blossomwm.com/resources",
      },
    ],
  },
  {
    id: "calculators",
    title: "Calculators",
    icon: Calculator,
    description: "You can review interesting calculators on our site.",
    items: [
      {
        label: "View Calculators",
        href: "https://www.blossomwm.com/resources",
      },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHeader title="Resources" />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {SECTIONS.map((section) => (
            <FadeIn key={section.id}>
              <div id={section.id} className="scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <section.icon className="w-6 h-6 text-primary" />
                  <h2 className="font-display text-2xl text-charcoal">
                    {section.title}
                  </h2>
                </div>
                <p className="text-charcoal/70 mb-6">{section.description}</p>
                <ul className="space-y-3">
                  {section.items.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary hover:text-primary-dark text-sm"
                      >
                        {item.label}
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}

          <FadeIn>
            <div>
              <h2 className="font-display text-2xl text-charcoal mb-6">
                Blossom Monthly Newsletter
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {NEWSLETTERS.map((newsletter) => (
                  <a
                    key={newsletter.title}
                    href={newsletter.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block border border-gray-100 p-5 hover:shadow-md transition-shadow"
                  >
                    <h3 className="font-display text-lg text-charcoal mb-1">
                      {newsletter.title}
                    </h3>
                    <p className="text-charcoal/70 text-sm">{newsletter.summary}</p>
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
