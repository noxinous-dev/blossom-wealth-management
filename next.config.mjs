/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/about.htm", destination: "/about", permanent: true },
      { source: "/contact.htm", destination: "/contact", permanent: true },
      { source: "/index.htm", destination: "/", permanent: true },
      { source: "/privacy-policy.htm", destination: "/privacy-policy", permanent: true },
      { source: "/terms-of-use.htm", destination: "/terms-of-use", permanent: true },
      { source: "/disclosure.htm", destination: "/disclosure", permanent: true },
      { source: "/referral-philosophy.htm", destination: "/referral-philosophy", permanent: true },
    ];
  },
};

export default nextConfig;
