import Link from 'next/link';
import SiteFooter from '@/components/site-footer';
import GuideHeader from '@/components/guide-header';
import type { UseCase } from '@/lib/use-cases';

export default function UseCasePage({ item }: { item: UseCase }) {
  const url = `https://mjvia.com/use-cases/${item.slug}`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: item.metaTitle,
        description: item.description,
        inLanguage: 'zh-CN',
        datePublished: '2026-12-14',
        dateModified: item.updated ?? '2026-12-14',
        isPartOf: { '@id': 'https://mjvia.com/#website' },
        about: { '@id': 'https://mjvia.com/#software' },
        mainEntityOfPage: url,
        primaryImageOfPage: 'https://mjvia.com/images/og-image.png',
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: item.title,
        description: item.description,
        url,
        serviceType: item.eyebrow.replace('适用场景 · ', ''),
        provider: { '@id': 'https://mjvia.com/#organization' },
        areaServed: 'CN',
        audience: {
          '@type': 'BusinessAudience',
          audienceType: '中小企业经营者、采购、销售、HR 与行政负责人',
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: item.faqs.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: '首页',
            item: 'https://mjvia.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: '适用场景',
            item: 'https://mjvia.com/use-cases',
          },
          { '@type': 'ListItem', position: 3, name: item.title, item: url },
        ],
      },
    ],
  };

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
        <p className="eyebrow">小觅法务 · {item.eyebrow}</p>
        <h1>{item.title}</h1>
        <p className="lede">{item.lede}</p>
        <p className="guide-meta">更新于 {item.updated ?? '2026-12-14'} · 小觅法务</p>

        <h2>这类合同最容易卡在哪</h2>
        <div className="flow">
          {item.pains.map((pain, index) => (
            <div className="flow-step" key={pain.title}>
              <span className="flow-num">0{index + 1}</span>
              <h3>{pain.title}</h3>
              <p>{pain.text}</p>
            </div>
          ))}
        </div>

        <h2>签约前按这份清单逐项核对</h2>
        <ol>
          {item.checklist.map((check) => (
            <li key={check.title}>
              <strong>{check.title}</strong>：{check.text}
            </li>
          ))}
        </ol>

        <h2>小觅法务怎样处理</h2>
        <ol>
          {item.workflow.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>

        <h2>常见问题</h2>
        <div className="faq-list">
          {item.faqs.map((faq) => (
            <details key={faq.q}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>

        <h2>相关指南</h2>
        <ul>
          {item.guides.map((guide) => (
            <li key={guide.href}>
              <Link href={guide.href}>{guide.label}</Link>
            </li>
          ))}
        </ul>

        <nav className="guide-nav" aria-label="相关页面">
          <Link href="/use-cases">全部适用场景</Link>
          <Link href="/product/contract-review">合同审查产品</Link>
          <Link href="/pricing">价格</Link>
          <Link href="/">返回首页</Link>
        </nav>

        <div className="guide-cta">
          <p>用一份你正在处理的合同，看看审查意见能不能对上实际风险。</p>
          <Link className="pill light" href="/booking">
            预约 15–20 分钟演示<span>→</span>
          </Link>
        </div>
      </article>
      <SiteFooter />
    </>
  );
}
