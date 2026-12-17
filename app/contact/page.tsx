import SiteFooter from '@/components/site-footer';
import type { Metadata } from 'next';
import GuideHeader from '@/components/guide-header';

const title = '联系我们｜小觅法务 · 天津觅径科技有限公司';
const description =
  '小觅法务联系方式：电话 166 0005 8831 / 186 2213 4666，微信 xmfw0707（工作日 9:00–18:00）。产品咨询、企业采购与开票、隐私与数据请求，可直接联系天津觅径科技有限公司。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/contact' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/contact',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: '小觅法务 · 企业法务 AI' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.png'] },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': 'https://mjvia.com/contact',
      url: 'https://mjvia.com/contact',
      name: title,
      description,
      inLanguage: 'zh-CN',
      isPartOf: { '@id': 'https://mjvia.com/#website' },
      about: { '@id': 'https://mjvia.com/#organization' },
      mainEntity: {
        '@type': 'Organization',
        '@id': 'https://mjvia.com/#organization',
        name: '小觅法务',
        legalName: '天津觅径科技有限公司',
        url: 'https://mjvia.com/',
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: ['+86-166-0005-8831', '+86-186-2213-4666'],
          email: 'support@mjvia.com',
          contactType: 'customer service',
          areaServed: 'CN',
          availableLanguage: ['zh-CN'],
        },
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://mjvia.com/' },
        { '@type': 'ListItem', position: 2, name: '联系我们', item: 'https://mjvia.com/contact' },
      ],
    },
  ],
};

export default function Contact() {
  return (
    <>
      <article className="guide" id="top">
      <GuideHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <p className="eyebrow">小觅法务 · 联系</p>
      <h1>联系我们</h1>
      <p className="lede">
        产品咨询、合同审查使用中的问题、企业采购与开票、隐私与数据相关请求，都可以直接联系小觅法务团队。我们由天津觅径科技有限公司运营。
      </p>
      <p className="guide-meta">更新于 2026-12-06 · 天津觅径科技有限公司</p>

      <div className="contact-demo">
        <p>想先看一遍再决定？用你手上的一份合同，我们 15–20 分钟走一遍审查、修订、起草和提醒。</p>
        <a className="pill" href="/booking">预约演示<span>→</span></a>
      </div>

      <h2>电话</h2>
      <p className="contact-phones">
        <a href="tel:+8616600058831">166 0005 8831</a>
        <a href="tel:+8618622134666">186 2213 4666</a>
      </p>
      <p>接听时间：工作日 9:00–18:00（法定节假日除外）。</p>

      <h2>微信</h2>
      <p className="contact-wechat">xmfw0707</p>
      <p>
        微信搜索 <strong>xmfw0707</strong> 添加，备注「公司名称 + 来意」会更快通过。需要发合同模板、发票信息或截图的，微信比邮件更方便。
      </p>

      <h2>邮箱</h2>
      <p className="contact-mail">
        <a href="mailto:support@mjvia.com">support@mjvia.com</a>
      </p>
      <p>适合发送合同模板、发票信息，或需要附上背景说明的问题。工作日会有人查看并回复。</p>

      <h2>产品与账号问题</h2>
      <p>
        合同审查、修订、账号与登录相关的问题，登录 <a href="https://app.mjvia.com">app.mjvia.com</a> 后可在工作台内提交，也可以直接拨打上面的电话。
      </p>

      <h2>企业采购、开票与合作</h2>
      <p>
        需要采购合同、对公付款、开具发票，或希望了解面向团队的使用方式，请通过电话联系我们，说明公司名称、使用人数与希望开始的时间，我们会给出具体方案。
      </p>

      <h2>运营主体与备案</h2>
      <p>
        小觅法务由天津觅径科技有限公司运营，办公地点在天津市。网站备案号：
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">
          津ICP备2026009754号-2
        </a>
        。
      </p>

      <h2>我们做什么，不做什么</h2>
      <p>
        小觅法务是面向中小企业日常法务的 AI 工具，帮企业把合同审查、用工预检和企业知识管理做成可执行、可复核的流程。小觅法务不是律师事务所，不提供执业法律意见，也不代理诉讼与仲裁；重大交易、复杂争议等事务，请咨询执业律师。
      </p>

      <h2>相关页面</h2>
      <nav className="guide-nav" aria-label="相关页面">
        <a href="/about">关于小觅法务</a>
        <a href="/privacy">隐私政策</a>
        <a href="/terms">服务条款</a>
        <a href="/guide">全部指南</a>
        <a href="/">返回首页</a>
      </nav>
      <div className="guide-cta">
        <p>进入工作台，从一份合同开始，了解与你业务相关的使用方式。</p>
        <a className="pill light" href="https://app.mjvia.com">
          进入工作台<span>→</span>
        </a>
      </div>
    </article>
      <SiteFooter />
    </>
  );
}
