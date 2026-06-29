import Link from "next/link";

type CTABannerProps = {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
};

export default function CTABanner({
  title = "Free Consultation",
  description = "Blossom Wealth Management offers a free, no obligation, 30-minute financial consultation.",
  buttonText = "Contact Us",
  buttonHref = "/contact",
}: CTABannerProps) {
  return (
    <section className="bg-primary-dark text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16 text-center">
        <h2 className="font-display text-2xl md:text-3xl mb-4">{title}</h2>
        <p className="text-white/90 max-w-2xl mx-auto mb-8">{description}</p>
        <Link
          href={buttonHref}
          className="inline-block bg-gold hover:bg-gold/90 text-charcoal font-sans text-sm uppercase tracking-wider px-8 py-3 transition-colors"
        >
          {buttonText}
        </Link>
      </div>
    </section>
  );
}
