import type { MetadataRoute } from 'next';

const published = new Date('2026-10-31T00:00:00+08:00');
const publishedDec6 = new Date('2026-12-06T00:00:00+08:00');
const publishedDec10 = new Date('2026-12-10T00:00:00+08:00');
const publishedDec13 = new Date('2026-12-13T00:00:00+08:00');
const publishedDec14 = new Date('2026-12-14T00:00:00+08:00');
const publishedDec16 = new Date('2026-12-16T00:00:00+08:00');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://mjvia.com',
      lastModified: publishedDec14,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://mjvia.com/about',
      lastModified: publishedDec10,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://mjvia.com/product',
      lastModified: publishedDec14,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://mjvia.com/pricing',
      lastModified: publishedDec6,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://mjvia.com/product/contract-review',
      lastModified: publishedDec14,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/product/hr-precheck',
      lastModified: publishedDec14,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/product/knowledge',
      lastModified: publishedDec14,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/use-cases',
      lastModified: publishedDec16,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/use-cases/procurement-contract-review',
      lastModified: publishedDec14,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/use-cases/sales-contract-review',
      lastModified: publishedDec14,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/use-cases/service-contract-review',
      lastModified: publishedDec14,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/use-cases/lease-contract-review',
      lastModified: publishedDec16,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/guide',
      lastModified: publishedDec14,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/guide/sme-contract-review',
      lastModified: publishedDec16,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/guide/contract-key-clauses',
      lastModified: publishedDec16,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/guide/onboarding-document-checklist',
      lastModified: publishedDec16,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/guide/termination-risk-check',
      lastModified: publishedDec16,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/guide/overdue-payment-recovery',
      lastModified: publishedDec16,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/guide/deposit-max-amount',
      lastModified: publishedDec14,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/guide/severance-pay-calculation',
      lastModified: publishedDec14,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/guide/labor-arbitration',
      lastModified: publishedDec14,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/guide/contract-expiry-renewal',
      lastModified: publishedDec14,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/guide/probation-period',
      lastModified: publishedDec14,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/guide/liquidated-damages',
      lastModified: publishedDec14,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/enterprise-legal-agent',
      lastModified: publishedDec6,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/demo',
      lastModified: publishedDec16,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://mjvia.com/contact',
      lastModified: publishedDec6,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: 'https://mjvia.com/privacy',
      lastModified: publishedDec16,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: 'https://mjvia.com/terms',
      lastModified: publishedDec10,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: 'https://mjvia.com/legal-ai',
      lastModified: publishedDec6,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://mjvia.com/survey/contract-management-2026',
      lastModified: published,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://mjvia.com/monthly/2026-10',
      lastModified: published,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://mjvia.com/monthly/2026-11',
      lastModified: new Date('2026-11-01T00:00:00+08:00'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://mjvia.com/monthly/2026-12',
      lastModified: publishedDec6,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];
}
