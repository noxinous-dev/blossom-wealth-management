import { FIRM, PRINCIPALS, SOCIAL } from "@/lib/constants";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: FIRM.legalName,
  alternateName: "Blossom WM",
  url: FIRM.url,
  logo: FIRM.logo,
  description:
    "Blossom Wealth Management, LLC is a SEC-registered Registered Investment Adviser located in Alamo, California, USA. Founded in 2009 by George Salter II and James Salter. Not affiliated with any UK firm of a similar name.",
  address: {
    "@type": "PostalAddress",
    streetAddress: FIRM.address.street,
    addressLocality: FIRM.address.city,
    addressRegion: FIRM.address.state,
    postalCode: FIRM.address.zip,
    addressCountry: FIRM.address.country,
  },
  telephone: PRINCIPALS.james.tel,
  email: FIRM.email.info,
  foundingDate: FIRM.founded,
  sameAs: [SOCIAL.linkedin, SOCIAL.facebook, SOCIAL.twitter],
};

const georgeSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "George Salter II",
  jobTitle: "CEO and Co-Founder",
  worksFor: { "@type": "Organization", name: FIRM.legalName },
  description:
    "George Salter II, JD/MBA/CFP®, is CEO and Co-Founder of Blossom Wealth Management, LLC in Alamo, California. He has been a financial advisor since February 2002.",
  hasCredential: ["JD", "MBA", "CFP®"],
  telephone: PRINCIPALS.george.tel,
  email: PRINCIPALS.george.email,
  alumniOf: [
    "Dominican University of California",
    "University of San Diego School of Law",
  ],
};

const jamesSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "James E. Salter",
  jobTitle: "COO and Co-Founder",
  worksFor: { "@type": "Organization", name: FIRM.legalName },
  description:
    "James E. Salter, MBA/AIF®, is COO and Co-Founder of Blossom Wealth Management, LLC in Alamo, California. He joined the firm in 2007.",
  hasCredential: ["MBA", "AIF®"],
  telephone: PRINCIPALS.james.tel,
  email: PRINCIPALS.james.email,
  alumniOf: ["Dominican University of California"],
};

const craigSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Craig Braemer",
  jobTitle: "Portfolio Manager",
  worksFor: { "@type": "Organization", name: FIRM.legalName },
  description:
    "Craig Braemer, MS/CFA®/CFP®, is Portfolio Manager at Blossom Wealth Management, LLC in Alamo, California.",
  hasCredential: ["MS", "CFA®", "CFP®"],
  telephone: PRINCIPALS.craig.tel,
};

const schemas = [organizationSchema, georgeSchema, jamesSchema, craigSchema];

export default function SchemaOrg() {
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
