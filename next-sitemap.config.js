// next-sitemap.config.js
module.exports = {
  siteUrl: "https://acmpny.in",
  generateRobotsTxt: true, // optional: generates robots.txt
  sitemapSize: 5000,
  changefreq: "daily",
  priority: 0.7,
  exclude: ["/404"], // exclude error pages
};
