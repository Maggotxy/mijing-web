import SiteFooter from '@/components/site-footer';
import GuideHeader from '@/components/guide-header';
import type { Metadata } from 'next';
import DemoForm from './demo-form';

const title = '预约演示｜小觅法务';
const description =
  '预约小觅法务在线演示：用你手上的一份真实合同，15–20 分钟看完合同审查、修订、起草与履约提醒。不用注册、不用先付款，工作日提交一般当天回复。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/demo' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/demo',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: '小觅法务 · 企业法务 AI' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.png'] },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://mjvia.com/demo',
      url: 'https://mjvia.com/demo',
      name: title,
      description,
      inLanguage: 'zh-CN',
      isPartOf: { '@id': 'https://mjvia.com/#website' },
      about: { '@id': 'https://mjvia.com/#organization' },
      datePublished: '2026-12-13',
      dateModified: '2026-12-13',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://mjvia.com/' },
        { '@type': 'ListItem', position: 2, name: '预约演示', item: 'https://mjvia.com/demo' },
      ],
    },
  ],
};

export default function Demo() {
  return (
    <>
      <article className="guide" id="top">
        <GuideHeader />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\u003c') }}
        />
        <p className="eyebrow">小觅法务 · 预约演示</p>
        <h1>预约演示</h1>
        <p className="lede">
          用你手上的一份真实合同，15–20 分钟看完合同审查、修订、起草和履约提醒的全过程。不用注册，也不用先付款。
        </p>

        <DemoForm />

        <nav className="guide-nav" aria-label="相关链接">
          <a href="/product">产品介绍</a>
          <a href="/pricing">价格</a>
          <a href="/contact">联系我们</a>
          <a href="/">返回首页</a>
        </nav>
      </article>
      <SiteFooter />
    </>
  );
}
