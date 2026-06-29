import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { FIRM, FOOTER_DISCLAIMER } from "@/lib/constants";
import { PAGE_META } from "@/lib/metadata";

export const metadata: Metadata = PAGE_META.termsOfUse;

export default function TermsOfUsePage() {
  return (
    <>
      <PageHeader title="Terms of Use" />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 prose prose-sm text-charcoal/80">
          <p>
            By accessing and using the website of {FIRM.legalName}, you agree to
            these Terms of Use. If you do not agree, please do not use this website.
          </p>
          <h2 className="font-display text-xl text-charcoal mt-8 mb-4">
            No Offer or Solicitation
          </h2>
          <p>
            The information on this website is for general informational purposes
            only and does not constitute an offer to sell or a solicitation of an
            offer to buy any security or investment product.
          </p>
          <h2 className="font-display text-xl text-charcoal mt-8 mb-4">
            External Links
          </h2>
          <p>
            This website may contain links to third-party websites. We are not
            responsible for the content or privacy practices of those sites.
          </p>
          <h2 className="font-display text-xl text-charcoal mt-8 mb-4">
            Contact
          </h2>
          <p>
            Questions about these Terms of Use may be directed to{" "}
            <a href={`mailto:${FIRM.email.info}`} className="text-primary">
              {FIRM.email.info}
            </a>
            .
          </p>
          <p className="mt-8 text-xs text-charcoal/60">{FOOTER_DISCLAIMER}</p>
        </div>
      </section>
    </>
  );
}
