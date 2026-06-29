import Link from "next/link";
import { FIRM, FOOTER_DISCLAIMER, SOCIAL } from "@/lib/constants";

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="font-display text-lg mb-4 text-primary">Contact</h3>
            <address className="not-italic text-sm text-white/80 space-y-1">
              <p className="font-semibold text-white">{FIRM.shortName}</p>
              <p>{FIRM.address.street}</p>
              <p>
                {FIRM.address.city}, {FIRM.address.state} {FIRM.address.zip}
              </p>
              <p className="pt-2">
                James:{" "}
                <a href={`tel:${FIRM.phone.james.replace(/\./g, "")}`} className="hover:text-primary">
                  {FIRM.phone.james}
                </a>
              </p>
              <p>
                George:{" "}
                <a href={`tel:${FIRM.phone.george.replace(/\./g, "")}`} className="hover:text-primary">
                  {FIRM.phone.george}
                </a>
              </p>
              <p>
                Craig:{" "}
                <a href={`tel:${FIRM.phone.craig.replace(/\./g, "")}`} className="hover:text-primary">
                  {FIRM.phone.craig}
                </a>
              </p>
              <p>
                Fax:{" "}
                <a href={`tel:${FIRM.phone.fax.replace(/\./g, "")}`} className="hover:text-primary">
                  {FIRM.phone.fax}
                </a>
              </p>
              <p>
                <a href={`mailto:${FIRM.email.info}`} className="hover:text-primary">
                  {FIRM.email.info}
                </a>
              </p>
            </address>
          </div>

          <div>
            <h3 className="font-display text-lg mb-4 text-primary">
              Free Consultation
            </h3>
            <p className="text-sm text-white/80 mb-4">
              Blossom Wealth Management offers a free, no obligation, 30-minute
              financial consultation.
            </p>
            <Link
              href="/contact"
              className="inline-block text-sm uppercase tracking-wider text-primary hover:text-white transition-colors"
            >
              Schedule a Consultation →
            </Link>
            <p className="mt-6">
              <Link
                href="/referral-philosophy"
                className="text-sm text-white/80 hover:text-primary transition-colors"
              >
                Referral Philosophy →
              </Link>
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg mb-4 text-primary">
              New Business
            </h3>
            <p className="text-sm text-white/80 mb-2">
              <a href={`mailto:${FIRM.email.info}`} className="hover:text-primary">
                {FIRM.email.info}
              </a>
            </p>
            <p className="text-sm text-white/80 mb-6">
              <a href={`tel:${FIRM.phone.james.replace(/\./g, "")}`} className="hover:text-primary">
                {FIRM.phone.james}
              </a>
            </p>
            <Link
              href="/contact"
              className="inline-block bg-primary hover:bg-primary-dark text-white text-sm uppercase tracking-wider px-6 py-2.5 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-xs text-white/60 leading-relaxed mb-4">
            {FOOTER_DISCLAIMER}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-white/60">
              <Link href="/privacy-policy" className="hover:text-primary">
                Privacy Policy
              </Link>
              <Link href="/terms-of-use" className="hover:text-primary">
                Terms of Use
              </Link>
              <Link href="/disclosure" className="hover:text-primary">
                Disclosure
              </Link>
              <Link href="/sitemap.xml" className="hover:text-primary">
                Site Map
              </Link>
            </div>
            <p className="text-xs text-white/60">
              ©{year} Blossom Wealth Management LLC.
            </p>
          </div>
          <p className="text-xs text-white/60 mt-4">
            <a
              href={FIRM.finraBrokerCheck}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary underline"
            >
              Check the background of this financial professional on FINRA&apos;s
              BrokerCheck
            </a>
          </p>
          <div className="flex gap-4 mt-4">
            <a
              href={SOCIAL.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter/X"
              className="text-white/60 hover:text-primary transition-colors"
            >
              <TwitterIcon className="w-5 h-5" />
            </a>
            <a
              href={SOCIAL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-white/60 hover:text-primary transition-colors"
            >
              <FacebookIcon className="w-5 h-5" />
            </a>
            <a
              href={SOCIAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-white/60 hover:text-primary transition-colors"
            >
              <LinkedInIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
