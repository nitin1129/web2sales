/**
 * Single source of truth for SEO-relevant routes.
 *
 * Adding a new public page?
 *   1. Add the page component + Route in apps/web/src/App.jsx (as usual).
 *   2. Add an entry to PUBLIC_ROUTES below.
 *   3. Add a `<SEO ...>` block to the page (see apps/web/src/components/SEO.jsx).
 *
 * That's it — both the live sitemap (apps/api at /sitemap.xml) and the
 * build-time sitemap (apps/web/public/sitemap.xml on `npm run build`) will
 * automatically pick the new page up. robots.txt also reads DISALLOWED below.
 *
 * `changefreq` and `priority` are SEO hints only; pick what makes sense:
 *   - changefreq: always | hourly | daily | weekly | monthly | yearly | never
 *   - priority:   "0.0" (least) → "1.0" (homepage)
 */

export const PUBLIC_ROUTES = [
	{ path: '/', changefreq: 'weekly', priority: '1.0' },
	{ path: '/pricing', changefreq: 'weekly', priority: '0.9' },
	{ path: '/services', changefreq: 'weekly', priority: '0.9' },
	{ path: '/services/get-found', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/get-leads', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/convert-and-retain', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/brand-and-content', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/google-business-profile', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/seo-blog-writing', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/google-meta-ads', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/lead-generating-website', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/website-audit', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/conversion-optimisation', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/shopify-store', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/ai-chatbot', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/whatsapp-booking', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/review-management', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/email-newsletters', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/website-maintenance', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/social-media-reels', changefreq: 'monthly', priority: '0.8' },
	{ path: '/services/branding-graphics', changefreq: 'monthly', priority: '0.8' },
	{ path: '/industries', changefreq: 'monthly', priority: '0.8' },
	{ path: '/industries/healthcare', changefreq: 'weekly', priority: '0.8' },
	{ path: '/industries/healthcare/clinics', changefreq: 'monthly', priority: '0.9' },
	{ path: '/industries/local-businesses', changefreq: 'weekly', priority: '0.7' },
	{ path: '/industries/d2c', changefreq: 'weekly', priority: '0.7' },
	{ path: '/industries/real-estate', changefreq: 'weekly', priority: '0.7' },
	{ path: '/industries/education', changefreq: 'weekly', priority: '0.7' },
	{ path: '/industries/startups', changefreq: 'weekly', priority: '0.7' },
	{ path: '/industries/consultants', changefreq: 'weekly', priority: '0.7' },
	{ path: '/work', changefreq: 'monthly', priority: '0.8' },
	{ path: '/work/dr-vishnu-pratap', changefreq: 'monthly', priority: '0.7' },
	{ path: '/work/shri-jai-balaji', changefreq: 'monthly', priority: '0.7' },
	{ path: '/work/suppai', changefreq: 'monthly', priority: '0.6' },
	{ path: '/work/testimonials', changefreq: 'monthly', priority: '0.7' },
	{ path: '/process', changefreq: 'monthly', priority: '0.7' },
	{ path: '/resources', changefreq: 'weekly', priority: '0.7' },
	{ path: '/resources/guides', changefreq: 'weekly', priority: '0.7' },
	{ path: '/videos', changefreq: 'weekly', priority: '0.7' },
	{ path: '/about', changefreq: 'monthly', priority: '0.7' },
	{ path: '/contact', changefreq: 'monthly', priority: '0.7' },
	{ path: '/blogs', changefreq: 'daily', priority: '0.8' },
	{ path: '/referral-program', changefreq: 'monthly', priority: '0.8' },
	{ path: '/partner-agreement', changefreq: 'yearly', priority: '0.3' },
	{ path: '/privacy', changefreq: 'yearly', priority: '0.3' },
	{ path: '/terms', changefreq: 'yearly', priority: '0.3' },
	{ path: '/refund-policy', changefreq: 'yearly', priority: '0.3' },
	{ path: '/cookies', changefreq: 'yearly', priority: '0.3' },
];

/**
 * Paths that crawlers should never index (admin, transactional, etc.).
 * Used by both robots.txt and the static sitemap.
 */
export const DISALLOWED = ['/admin', '/admin/', '/checkout', '/checkout/'];
