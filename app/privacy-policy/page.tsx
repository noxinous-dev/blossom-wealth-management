import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { FIRM, FOOTER_DISCLAIMER } from "@/lib/constants";
import { PAGE_META } from "@/lib/metadata";

export const metadata: Metadata = PAGE_META.privacyPolicy;

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 prose prose-sm text-charcoal/80">
          <p>
            {FIRM.legalName} (&quot;Blossom&quot;, &quot;we&quot;, &quot;us&quot;, or
            &quot;our&quot;) is committed to protecting your privacy. This Privacy
            Policy describes how we collect, use, and safeguard your personal
            information when you visit our website or use our services.
          </p>
          <h2 className="font-display text-xl text-charcoal mt-8 mb-4">
            Information We Collect
          </h2>
          <p>
            We may collect personal information that you voluntarily provide to us
            when you contact us, request information, or use our services, including
            your name, email address, phone number, and any other information you
            choose to provide.
          </p>
          <h2 className="font-display text-xl text-charcoal mt-8 mb-4">
            How We Use Your Information
          </h2>
          <p>
            We use the information we collect to respond to your inquiries, provide
            our investment advisory services, and communicate with you about our
            services.
          </p>
          <h2 className="font-display text-xl text-charcoal mt-8 mb-4">
            Contact Us
          </h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at{" "}
            <a href={`mailto:${FIRM.email.info}`} className="text-primary">
              {FIRM.email.info}
            </a>{" "}
            or {FIRM.address.full}.
          </p>
          <p className="mt-8 text-xs text-charcoal/60">{FOOTER_DISCLAIMER}</p>
        </div>
      </section>
    </>
  );
}
