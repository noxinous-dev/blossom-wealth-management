export const FIRM = {
  legalName: "Blossom Wealth Management, LLC",
  shortName: "Blossom Wealth Management",
  location: "Alamo, California",
  address: {
    street: "P.O. Box 125",
    city: "Alamo",
    state: "CA",
    zip: "94507",
    country: "US",
    full: "P.O. Box 125, Alamo, CA 94507",
  },
  phone: {
    james: "925.833.9999",
    george: "925.946.9999",
    craig: "925.899.1093",
    fax: "877.665.8765",
    main: "925.833.9999",
  },
  email: {
    info: "info@blossomwm.com",
    george: "george@blossomwm.com",
    james: "james@blossomwm.com",
  },
  founded: "2009",
  clients: "160+ patron families",
  secStatus:
    "Registered Investment Adviser with the U.S. Securities and Exchange Commission",
  custodian: "Charles Schwab (Institutional Intelligent Portfolios®)",
  formCrs:
    "https://www.blossomwm.com/files/108085/Blossom_Form%20CRS_2026-03-26_Final.pdf",
  logo: "https://www.blossomwm.com/files/108085/BWM-logo.jpg",
  url: "https://www.blossomwm.com",
  finraBrokerCheck: "https://brokercheck.finra.org/",
} as const;

export const SOCIAL = {
  linkedin: "https://www.linkedin.com/company/blossom-wealth-management/",
  facebook: "https://www.facebook.com/BlossomWealthManagementLlc",
  twitter: "https://www.twitter.com/blossomwm",
} as const;

export const PRINCIPALS = {
  george: {
    name: "George Salter II",
    credentials: "JD, MBA, CFP®",
    title: "CEO & Co-Founder",
    phone: FIRM.phone.george,
    email: FIRM.email.george,
    tel: "+19259469999",
  },
  james: {
    name: "James E. Salter",
    credentials: "MBA, AIF®",
    title: "COO & Co-Founder",
    phone: FIRM.phone.james,
    email: FIRM.email.james,
    tel: "+19258339999",
  },
  craig: {
    name: "Craig Braemer",
    credentials: "MS, CFA®, CFP®",
    title: "Portfolio Manager",
    phone: FIRM.phone.craig,
    tel: "+19258991093",
  },
} as const;

export const HERO_SLIDES = [
  {
    tagline: "GET ADVICE BASED ON WHAT'S BEST FOR YOU",
    cta: "Discover the Difference",
    href: "/difference/planning",
    image: "/images/hero/bay-area-day.png",
    imageAlt: "San Francisco Bay Area skyline",
  },
  {
    tagline: "KNOWING WHAT YOU'RE PAYING FOR",
    cta: "What Is Financial Fitness",
    href: "/difference/investment",
    image: "/images/hero/bay-area-night.png",
    imageAlt: "San Francisco and Bay Bridge at night",
  },
  {
    tagline: "INVESTING IN YOUR GOALS",
    cta: "Discover Blossom Advantage",
    href: "/approach/philosophy",
    image: "/images/hero/tahoe-twilight.png",
    imageAlt: "Lake Tahoe at twilight",
  },
  {
    tagline: "RETIRING FORWARD INTO A NEW LIFE",
    cta: "Explore Family Office Services",
    href: "/approach/family-office",
    image: "/images/hero/tahoe-emerald-bay.png",
    imageAlt: "Emerald Bay, Lake Tahoe",
  },
] as const;

export const NEWSLETTERS = [
  {
    title: "Blossom Monthly - March 2025",
    summary:
      "Funding the Federal Government — insights on fiscal policy and what it means for investors.",
    href: "https://www.blossomwm.com/files/108085/Blossom%20Monthly%20-%20March%202025.pdf",
  },
  {
    title: "Blossom Monthly - February 2025",
    summary:
      "Market perspectives and financial planning guidance from the Blossom team.",
    href: "https://www.blossomwm.com/files/108085/Blossom%20Monthly%20-%20February%202025.pdf",
  },
  {
    title: "Blossom Monthly - January 2025",
    summary:
      "A new year outlook on investment strategy and wealth management.",
    href: "https://www.blossomwm.com/files/108085/Blossom%20Monthly%20-%20January%202025.pdf",
  },
  {
    title: "Blossom Monthly - December 2024",
    summary:
      "Year-end review and planning considerations for patron families.",
    href: "https://www.blossomwm.com/files/108085/Blossom%20Monthly%20-%20December%202024.pdf",
  },
] as const;

export const SCHWAB_URL =
  "https://www.schwab.com/public/schwab/investment_advisers/landing";

export const SCHWAB_MODAL_TEXT = `IMPORTANT NOTICE:
You are now leaving the website of Blossom Wealth Management, LLC ("Firm") and will be entering the website for Institutional Intelligent Portfolios®, an automated investment management service made available to you exclusively through Firm. Firm is independent of and not owned by, affiliated with, or sponsored or supervised by Schwab. Schwab has no responsibility for the content of Firm's website. This link to the Institutional Intelligent Portfolios website should not be considered to be either a recommendation by SPT, Schwab, or any of their affiliates, or a solicitation of any offer to purchase or sell any security.`;

export const FOOTER_DISCLAIMER = `Blossom Wealth Management ("Blossom") is a registered investment adviser with the U.S. Securities and Exchange Commission. Registration as an Investment Adviser does not imply a certain level of skill or training.`;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Approach",
    href: "/approach/philosophy",
    children: [
      { label: "Philosophy", href: "/approach/philosophy" },
      { label: "Who We Work With", href: "/approach/who-we-work-with" },
      { label: "Family Office", href: "/approach/family-office" },
    ],
  },
  {
    label: "Difference",
    href: "/difference/planning",
    children: [
      { label: "Planning", href: "/difference/planning" },
      { label: "Investment", href: "/difference/investment" },
      { label: "Discovery", href: "/difference/discovery" },
    ],
  },
  { label: "Community", href: "/community" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
] as const;
