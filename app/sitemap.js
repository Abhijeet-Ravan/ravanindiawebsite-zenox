import { BLOGS } from './blog/data';

const BASE = 'https://ravan.ai';

const CASE_STUDY_SLUGS = [
  'nbfc-emi-collections',
  'edtech-telesales',
  'telecom-customer-support',
  'insurance-renewal-outbound',
  'realestate-site-visits',
  'logistics-delivery-support',
  'pharma-prescription-followup',
  'fintech-kyc-verification',
];

const STATIC_PAGES = [
  { url: '/',            priority: '1.0', changefreq: 'weekly' },
  { url: '/pricing',     priority: '0.9', changefreq: 'weekly' },
  { url: '/faq',         priority: '0.8', changefreq: 'monthly' },
  { url: '/integrations',priority: '0.8', changefreq: 'monthly' },
  { url: '/case-studies',priority: '0.8', changefreq: 'weekly' },
  { url: '/blog',        priority: '0.8', changefreq: 'weekly' },
  { url: '/press',       priority: '0.6', changefreq: 'monthly' },
  { url: '/roi-calculator', priority: '0.7', changefreq: 'monthly' },
  { url: '/terms',       priority: '0.4', changefreq: 'monthly' },
  { url: '/privacy',     priority: '0.4', changefreq: 'monthly' },
  { url: '/refund',      priority: '0.4', changefreq: 'monthly' },
];

export default function sitemap() {
  const now = new Date().toISOString().split('T')[0];

  const staticEntries = STATIC_PAGES.map(({ url, priority, changefreq }) => ({
    url: `${BASE}${url}`,
    lastModified: now,
    changeFrequency: changefreq,
    priority: parseFloat(priority),
  }));

  const blogEntries = BLOGS.map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    lastModified: post.date || now,
    changeFrequency: 'monthly',
    priority: post.featured ? 0.8 : 0.7,
  }));

  const caseStudyEntries = CASE_STUDY_SLUGS.map((slug) => ({
    url: `${BASE}/case-studies/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries, ...caseStudyEntries];
}
