import type { Metadata } from "next";
import { FIRM } from "./constants";

const BASE_URL = FIRM.url;

type PageMeta = {
  title: string;
  description: string;
  path: string;
};

export function createMetadata({ title, description, path }: PageMeta): Metadata {
  const url = `${BASE_URL}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: FIRM.legalName,
      locale: "en_US",
      type: "website",
      images: [{ url: FIRM.logo, alt: FIRM.legalName }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export const PAGE_META = {
  home: createMetadata({
    title: "Blossom Wealth Management | SEC-Registered RIA | Alamo, California",
    description:
      "Blossom Wealth Management, LLC is a SEC-registered investment adviser in Alamo, CA. Founded 2009 by George Salter II (CFP®) and James Salter (AIF®). Not affiliated with any UK firm.",
    path: "/",
  }),
  about: createMetadata({
    title: "About Us | Financial Planning Alamo CA | Blossom Wealth Management",
    description:
      "Meet George Salter II (CFP®), James Salter (AIF®), and Craig Braemer (CFA®) — SEC-registered investment advisers serving 160+ patron families in Alamo, California since 2009.",
    path: "/about",
  }),
  philosophy: createMetadata({
    title: "Investment Philosophy | Blossom Wealth Management | Alamo, CA",
    description:
      "Customized portfolios and triple bottom line investment principles from Blossom Wealth Management, LLC — a SEC-registered RIA in Alamo, California.",
    path: "/approach/philosophy",
  }),
  whoWeWorkWith: createMetadata({
    title: "Who We Work With | Entrepreneurs & Business Owners | Alamo, CA",
    description:
      "Blossom Wealth Management specializes in wealth management for entrepreneurs and business owners in Alamo, California and the San Francisco Bay Area.",
    path: "/approach/who-we-work-with",
  }),
  familyOffice: createMetadata({
    title: "Family Office Services | Blossom Wealth Management | Alamo, CA",
    description:
      "Comprehensive family office services from Blossom Wealth Management, LLC — SEC-registered investment advisers in Alamo, California.",
    path: "/approach/family-office",
  }),
  planning: createMetadata({
    title: "Financial Planning Process | Blossom Wealth Management | Alamo, CA",
    description:
      "Our five-phase planning process begins with a personal interview. SEC-registered investment advisers in Alamo, California.",
    path: "/difference/planning",
  }),
  investment: createMetadata({
    title: "Investment Management | Blossom Wealth Management | Alamo, CA",
    description:
      "Customized investment management and financial fitness guidance from Blossom Wealth Management, LLC in Alamo, California.",
    path: "/difference/investment",
  }),
  discovery: createMetadata({
    title: "Discovery & Community | Blossom Wealth Management | Alamo, CA",
    description:
      "Facilitating introductions to thought leaders and successful peers. Blossom Wealth Management, LLC — Alamo, California.",
    path: "/difference/discovery",
  }),
  community: createMetadata({
    title: "Community | Blossom Wealth Management | Alamo, CA",
    description:
      "Community involvement and sustainable investing from Blossom Wealth Management, LLC in Alamo, California.",
    path: "/community",
  }),
  resources: createMetadata({
    title: "Resources | Videos, Calculators & Flipbooks | Alamo, CA",
    description:
      "Financial resources including videos, calculators, and flipbooks from Blossom Wealth Management, LLC in Alamo, California.",
    path: "/resources",
  }),
  contact: createMetadata({
    title: "Contact Us | Blossom Wealth Management | Alamo, CA",
    description:
      "Contact Blossom Wealth Management, LLC in Alamo, CA. Free 30-minute financial consultation. Phone: 925.833.9999.",
    path: "/contact",
  }),
  referralPhilosophy: createMetadata({
    title: "Referral Philosophy | Blossom Wealth Management | Alamo, CA",
    description:
      "Our referral philosophy — personal service for like-minded family members, friends, and neighbors. Alamo, California.",
    path: "/referral-philosophy",
  }),
  privacyPolicy: createMetadata({
    title: "Privacy Policy | Blossom Wealth Management | Alamo, CA",
    description:
      "Privacy policy for Blossom Wealth Management, LLC — SEC-registered investment adviser in Alamo, California.",
    path: "/privacy-policy",
  }),
  termsOfUse: createMetadata({
    title: "Terms of Use | Blossom Wealth Management | Alamo, CA",
    description:
      "Terms of use for the Blossom Wealth Management, LLC website. SEC-registered investment adviser in Alamo, California.",
    path: "/terms-of-use",
  }),
  disclosure: createMetadata({
    title: "Disclosure | Blossom Wealth Management | Alamo, CA",
    description:
      "Important disclosures for Blossom Wealth Management, LLC — SEC-registered investment adviser in Alamo, California.",
    path: "/disclosure",
  }),
} as const;
