module.exports = {
  siteUrl: "https://acmpny.in",
  generateRobotsTxt: true,
  sitemapSize: 5000,
  changefreq: "daily",
  priority: 0.7,
  exclude: ["/404"],

  robotsTxtOptions: {
    policies: [
      { userAgent: "*", allow: "/" },
    ],
    host: "acmpny.in", // ✅ no protocol
    additionalSitemaps: [
      "https://acmpny.in/sitemap-v2.xml", // only your active sitemap
    ],
  },
};
