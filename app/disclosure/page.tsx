import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { FIRM, FOOTER_DISCLAIMER } from "@/lib/constants";
import { PAGE_META } from "@/lib/metadata";

export const metadata: Metadata = PAGE_META.disclosure;

export default function DisclosurePage() {
  return (
    <>
      <PageHeader title="Disclosure" />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 prose prose-sm text-charcoal/80">
          <p>{FOOTER_DISCLAIMER}</p>
          <p className="mt-6">
            Blossom Wealth Management (&quot;Blossom&quot;) is registered as an
            investment adviser with the United States Securities and Exchange
            Commission. The information provided by Blossom (or any portion thereof)
            may not be copied or distributed without Blossom&apos;s prior written
            approval.
          </p>
          <p className="mt-6">
            All statements are current as of the date written and do not constitute
            an offer or solicitation to any person in any jurisdiction in which such
            offer or solicitation is not authorized or to any person to whom it would
            be unlawful to make such offer or solicitation.
          </p>
          <p className="mt-6">
            For our Form CRS, please visit:{" "}
            <a href={FIRM.formCrs} className="text-primary" target="_blank" rel="noopener noreferrer">
              Blossom Wealth Management Form CRS
            </a>
          </p>
          <p className="mt-6">
            Custodian: {FIRM.custodian}
          </p>
          <p className="mt-8 text-xs text-charcoal/60">{FOOTER_DISCLAIMER}</p>
        </div>
      </section>
    </>
  );
}
