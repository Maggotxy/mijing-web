import type { Metadata } from 'next';
import Link from 'next/link';
import SiteFooter from '@/components/site-footer';
import GuideHeader from '@/components/guide-header';
import { contractUseCases } from '@/lib/use-cases';

export const metadata: Metadata = {
  title: '合同审查适用场景｜采购、销售、服务与租赁 | 小觅法务',
  description:
    '按采购、销售、服务和租赁四类高频合同场景，查看审查重点、待确认条件与 Word 修订流程。小觅法务先给意见，确认后再修改。',
  alternates: { canonical: '/use-cases' },
  openGraph: {
    title: '合同审查适用场景｜采购、销售、服务与租赁 | 小觅法务',
    description: '按业务场景查看合同审查重点、检查清单与修订流程。',
    type: 'website',
    url: '/use-cases',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: '小觅法务 · 合同审查适用场景',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '合同审查适用场景 | 小觅法务',
    description: '采购、销售、服务与租赁合同审查清单。',
    images: ['/images/og-image.png'],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: '合同审查适用场景',
  description:
    '采购、销售、服务与租赁四类中小企业高频合同场景的审查重点与检查清单。',
  url: 'https://mjvia.com/use-cases',
  inLanguage: 'zh-CN',
  datePublished: '2026-12-14',
  dateModified: '2026-12-14',
  isPartOf: { '@id': 'https://mjvia.com/#website' },
  about: { '@id': 'https://mjvia.com/#software' },
  hasPart: contractUseCases.map((item) => ({
    '@type': 'WebPage',
    name: item.title,
    url: `https://mjvia.com/use-cases/${item.slug}`,
    description: item.description,
  })),
};

export default function UseCasesIndex() {
  return (
    <>
      <article className="guide" id="top">
        <GuideHeader />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\u003c'),
          }}
        />
        <p className="eyebrow">小觅法务 · 适用场景</p>
        <h1>按业务场景审查合同</h1>
        <p className="lede">
          不同合同的风险点不一样。先选你正在处理的场景，再看审查重点、待确认条件和修订流程。
        </p>
        <p className="guide-meta">更新于 2026-12-14 · 小觅法务</p>
        <ul className="guide-list">
          {contractUseCases.map((item) => (
            <li key={item.slug}>
              <Link href={`/use-cases/${item.slug}`}>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </Link>
            </li>
          ))}
        </ul>
        <nav className="guide-nav" aria-label="相关页面">
          <Link href="/product/contract-review">合同审查产品</Link>
          <Link href="/guide">全部指南</Link>
          <Link href="/pricing">价格</Link>
          <Link href="/">返回首页</Link>
        </nav>
        <div className="guide-cta">
          <p>
            不确定属于哪一类？直接用一份真实合同预约演示，我们会按你的业务场景走一遍。
          </p>
          <Link className="pill light" href="/demo">
            预约演示<span>→</span>
          </Link>
        </div>
      </article>
      <SiteFooter />
    </>
  );
}
