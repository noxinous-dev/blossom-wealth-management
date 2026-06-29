import Link from "next/link";
import { BookOpen, Calculator, Video, ArrowRight } from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import CTABanner from "@/components/CTABanner";
import FadeIn from "@/components/FadeIn";
import { NEWSLETTERS } from "@/lib/constants";

const FEATURES = [
  {
    title: "Investment Philosophy",
    text: "Your investment goals are important to us. We understand that risk tolerance and time frame vary from one person to the next. We learn about each client so that we may design customized portfolios. We educate our clients on the investment landscape and demonstrate how diversified holdings blend together to form a cohesive portfolio.",
    href: "/approach/philosophy",
  },
  {
    title: "Our Amazing Journey",
    text: "George and James went back to their roots and found their calling. They returned to their alma mater – which had grown into Dominican University of California – to volunteer in the GreenMBA program.",
    href: "/about",
  },
  {
    title: "Our Planning Process",
    text: "Our investment process begins with a personal interview. We learn about you - your present financial situation, goals, timeframes and risk tolerance. We look beyond your net worth to explore what matters most in your life - family, business, hobbies, travel and philanthropy.",
    href: "/difference/planning",
  },
];

const RESOURCES = [
  {
    title: "Flipbooks",
    description: "Browse our firm brochures and educational flipbooks.",
    href: "/resources#flipbooks",
    icon: BookOpen,
  },
  {
    title: "Videos",
    description: "We have interesting videos for you to watch on our site.",
    href: "/resources#videos",
    icon: Video,
  },
  {
    title: "Calculators",
    description: "You can review interesting calculators on our site.",
    href: "/resources#calculators",
    icon: Calculator,
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSlider />

      <section className="py-16 md:py-24 bg-light-gray">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-3xl md:text-4xl text-charcoal mb-2">
                Welcome to Blossom Wealth Management
              </h2>
              <p className="text-primary text-sm uppercase tracking-[0.15em] mb-8">
                Enabling Clients To Make Enlightened Investment Decisions
              </p>
              <p className="text-charcoal/80 leading-relaxed">
                At Blossom Wealth Management, LLC, our clients come to us for a
                variety of reasons. We believe that most want the expertise of our
                investment management. Many want us to integrate their tax,
                philanthropic and estate plans. Some want us to bring simplicity to
                complexities. All of them want to sleep well at night.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((feature, i) => (
              <FadeIn key={feature.title} className={`delay-[${i * 100}ms]`}>
                <article className="h-full border border-gray-100 p-8 hover:shadow-md transition-shadow">
                  <div className="w-12 h-1 bg-gold mb-6" />
                  <h3 className="font-display text-xl text-charcoal mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-charcoal/70 text-sm leading-relaxed mb-6">
                    {feature.text}
                  </p>
                  <Link
                    href={feature.href}
                    className="text-primary text-sm uppercase tracking-wider hover:text-primary-dark inline-flex items-center gap-1"
                  >
                    Read More <ArrowRight className="w-4 h-4" />
                  </Link>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-charcoal text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl md:text-3xl text-center mb-12">
            Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {RESOURCES.map((resource) => (
              <FadeIn key={resource.title}>
                <Link
                  href={resource.href}
                  className="block border border-white/10 p-8 hover:border-primary transition-colors group"
                >
                  <resource.icon className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-display text-xl mb-2 group-hover:text-primary transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-white/70 text-sm">{resource.description}</p>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-light-gray">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl md:text-3xl text-charcoal text-center mb-12">
            Newsletter
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {NEWSLETTERS.map((newsletter) => (
              <FadeIn key={newsletter.title}>
                <a
                  href={newsletter.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white border border-gray-100 p-6 hover:shadow-md transition-shadow"
                >
                  <h3 className="font-display text-lg text-charcoal mb-2">
                    {newsletter.title}
                  </h3>
                  <p className="text-charcoal/70 text-sm">{newsletter.summary}</p>
                </a>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
