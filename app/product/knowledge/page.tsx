import SiteFooter from '@/components/site-footer';
import type { Metadata } from 'next';
import GuideHeader from '@/components/guide-header';

const title = '企业知识｜让下一次不用从零开始 | 小觅法务';
const description =
  '小觅法务的企业知识：留存公司资料、经你确认的企业规则与历史处理记录，让审过的合同、确认过的口径、遇到的问题都能复用，下一次同类工作不用从零开始。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/product/knowledge' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/product/knowledge',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: '小觅法务 · 企业知识' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.png'] },
};

const faqs = [
  {
    q: '企业知识里存的是什么？',
    a: '三类：公司资料（主体信息、资质、常用模板）、企业规则（你确认过的付款条件、验收标准、常用条款口径）、历史记录（审过哪些合同、改了什么、为什么改）。',
  },
  {
    q: '规则是谁定的？',
    a: '你定的。系统只负责留存和调用，不会自己总结出一套规则再套到下一份合同上。每一条规则都需要你确认。',
  },
  {
    q: '会拿我的合同去训练模型吗？',
    a: '不会。你上传的合同与资料只用于完成你发起的处理，不用于与你的使用无关的用途。详见隐私政策。',
  },
  {
    q: '人员变动怎么办？',
    a: '这正是留存的意义。经确认的规则和历史记录留在企业侧，人走了口径还在，新人接手时不用重新问一遍“我们以前是怎么处理的”。',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://mjvia.com/product/knowledge',
      url: 'https://mjvia.com/product/knowledge',
      name: title,
      description,
      inLanguage: 'zh-CN',
      datePublished: '2026-10-28',
      dateModified: '2026-12-14',
      isPartOf: { '@id': 'https://mjvia.com/#website' },
      about: { '@id': 'https://mjvia.com/product#product' },
      mainEntityOfPage: 'https://mjvia.com/product/knowledge',
      primaryImageOfPage: 'https://mjvia.com/images/og-image.png',
    },
    {
      '@type': 'FAQPage',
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
        { '@type': 'ListItem', position: 2, name: '产品', item: 'https://mjvia.com/product' },
        { '@type': 'ListItem', position: 3, name: '企业知识', item: 'https://mjvia.com/product/knowledge' },
      ],
    },
  ],
};

export default function Knowledge() {
  return (
    <>
      <article className="product" id="top">
      <GuideHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />

      <div className="product-hero">
        <p className="eyebrow">产品 · 03 企业知识</p>
        <h1><span className="seg">企业知识：</span><span className="seg">让下一次不用从零开始</span></h1>
        <p className="lede">
          中小企业做合同，最常见的浪费不是审得慢，而是同一件事反复从头想：
          上次这个客户是怎么付的、我们的验收标准写在哪、这条条款以前吃过亏没有。
          企业知识做的就是把这些留下来。
        </p>
        <p className="guide-meta">属于「小觅法务」三项能力之一</p>
      </div>

      <section>
        <div className="section-head">
          <h2>留下三类东西</h2>
        </div>
        <div className="feature-grid">
          <div className="feature-card">
            <span className="card-num">01 / 资料</span>
            <h3>公司资料</h3>
            <p>主体信息、资质证照、常用合同模板与附件。每次处理都建立在企业真实信息上，而不是通用假设。</p>
          </div>
          <div className="feature-card">
            <span className="card-num">02 / 规则</span>
            <h3>企业规则</h3>
            <p>你确认过的付款条件底线、验收标准、常用条款口径。下一次遇到同类条款，按你的口径来。</p>
          </div>
          <div className="feature-card">
            <span className="card-num">03 / 记录</span>
            <h3>历史记录</h3>
            <p>审过哪些合同、改了哪些地方、当时为什么改。出问题时能回溯到依据的是哪一版。</p>
          </div>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>为什么中小企业尤其需要</h2>
        </div>
        <p>
          大公司有法务部，规则写在制度里、经验留在人身上。中小企业没有这个载体：
          合同模板在某个人的电脑里，付款底线在老板脑子里，上次踩过的坑只有当事人记得。
        </p>
        <p>
          一旦这个人休假、离职或者只是忙不过来，同样的坑就会再踩一次。企业知识的作用，
          是把这些从“人的记忆”变成“企业的东西”。
        </p>
      </section>

      <section>
        <div className="section-head">
          <h2>规则由你确认，不由系统替你定</h2>
        </div>
        <p>
          工具很容易走偏的一点，是自作主张地总结出一套“最佳实践”再套到你的合同上。
          但每家企业的底线不一样：有的客户必须预付三成，有的行业账期就是六十天。
        </p>
        <p>
          小觅法务的做法是：规则来自你的确认，系统负责留存与调用。你没有确认过的，不会被当成既定口径。
        </p>
      </section>

      <section>
        <div className="section-head">
          <h2>常见问题</h2>
        </div>
        <div className="faq-list">
          {faqs.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="product-cta">
        <p>先从一份合同开始，把这一次的判断留下来，下一次就省一次。</p>
        <a className="pill light" href="https://app.mjvia.com">
          进入工作台<span>→</span>
        </a>
      </div>

      <nav className="guide-nav" aria-label="相关页面">
        <a href="/product">产品总览</a>
        <a href="/product/contract-review">合同审查</a>
        <a href="/product/hr-precheck">用工预检</a>
        <a href="/pricing">价格</a>
        <a href="/privacy">隐私政策</a>
        <a href="/guide/contract-expiry-renewal">指南：合同到期续签</a>
        <a href="/guide/sme-contract-review">指南：中小企业合同审查</a>
      </nav>
    </article>
      <SiteFooter />
    </>
  );
}
