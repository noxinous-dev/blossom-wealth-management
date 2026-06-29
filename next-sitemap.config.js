/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://www.blossomwm.com",
  generateRobotsTxt: false,
  changefreq: "monthly",
  priority: 0.7,
  exclude: ["/api/*"],
};
