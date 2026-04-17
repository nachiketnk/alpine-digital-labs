/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://alpinedigitallabs.com',
  generateRobotsTxt: true,
  exclude: ['/products/*/privacy'],
  additionalPaths: async () => {
    // Keep in sync with src/data/products.ts slugs
    const slugs = ['lucid'];
    return slugs.flatMap((slug) => [
      { loc: `/products/${slug}`, priority: 0.9, changefreq: 'weekly' },
      { loc: `/products/${slug}/support`, priority: 0.6, changefreq: 'monthly' },
    ]);
  },
};
