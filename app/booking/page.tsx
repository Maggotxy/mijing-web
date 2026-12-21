import SiteFooter from '@/components/site-footer';
import { signup } from '@/lib/trial';
import GuideHeader from '@/components/guide-header';
import type { Metadata } from 'next';
import DemoForm from './demo-form';

const title = '预约演示｜用真实合同体验审查、修订与履约提醒 | 小觅法务';
const description =
  '预约小觅法务在线演示：用你手上的一份真实合同，15–20 分钟看完合同审查、Word 修订、起草、用工预检与履约提醒。不用注册、不用先付款，工作日提交一般当天回复。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/booking' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/booking',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: '小觅法务 · 企业法务 AI' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.png'] },
};

const faqs = [
  { q: '演示需要提前准备什么？', a: '准备一份你正在处理、可以脱敏的合同，以及你最关心的两个问题即可。没有合适合同时，我们也可以用样例合同走一遍。' },
  { q: '演示会修改我的正式合同吗？', a: '不会。演示只展示审查、确认和修订流程，不连接你的正式业务数据，也不会改动你上传的原件。' },
  { q: '演示后必须购买吗？', a: '不需要。演示用于确认产品是否适合你的业务，是否购买、何时开始都由你决定。' },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://mjvia.com/booking',
      url: 'https://mjvia.com/booking',
      name: title,
      description,
      inLanguage: 'zh-CN',
      isPartOf: { '@id': 'https://mjvia.com/#website' },
      about: { '@id': 'https://mjvia.com/#organization' },
      datePublished: '2026-12-13',
      dateModified: '2026-12-17',
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://mjvia.com/booking#faq',
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://mjvia.com/' },
        { '@type': 'ListItem', position: 2, name: '预约演示', item: 'https://mjvia.com/booking' },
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
        <h1>预约产品演示</h1>
        <p>想先自己看看？<a href="/#cases">打开公开案例</a>，或<a href={signup}>免费试用</a>，都不用预约。</p>
        <DemoForm />

        <h2>演示会覆盖什么</h2>
        <div className="flow">
          <div className="flow-step">
            <span className="flow-num">01</span>
            <h3>合同审查</h3>
            <p>用一份合同看审查意见怎样对应原文，哪些信息会被标为待确认。</p>
          </div>
          <div className="flow-step">
            <span className="flow-num">02</span>
            <h3>确认与修订</h3>
            <p>演示审查与修改如何分开，确认后怎样生成带修订标记的 Word。</p>
          </div>
          <div className="flow-step">
            <span className="flow-num">03</span>
            <h3>用工与履约</h3>
            <p>按你的业务选择入职文件、解除风险、付款节点或续约提醒进行演示。</p>
          </div>
        </div>

        <h2>怎样准备演示</h2>
        <ol>
          <li>准备一份可以脱敏的合同，或说明你主要处理采购、销售、服务还是租赁合同。</li>
          <li>列出你最关心的两个问题，例如付款节点、验收标准、违约责任或退租成本。</li>
          <li>演示结束后，我们会说明哪些能力适合你的业务，哪些事项仍需要执业律师判断。</li>
        </ol>

        <h2>常见问题</h2>
        <div className="faq-list">
          {faqs.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>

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
