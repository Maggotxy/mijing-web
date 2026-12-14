import SiteFooter from '@/components/site-footer';
import type { Metadata } from 'next';
import GuideHeader from '@/components/guide-header';

const title = '用工预检｜入职先核对，解除先算清 | 小觅法务';
const description =
  '小觅法务的用工预检：入职文件逐项核对（劳动合同、社保登记、证件、试用期），离职与解除先分清情形、再算经济补偿、再看程序，在动作之前把该想的想到。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/product/hr-precheck' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/product/hr-precheck',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: '小觅法务 · 用工预检' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.png'] },
};

const faqs = [
  {
    q: '入职要核对哪几件事？',
    a: '四件：书面劳动合同是否在用工之日起一个月内订立；社保登记是否在三十日内办理；身份与学历证件是否齐备有效；试用期期限与工资是否符合法定上限与下限。',
  },
  {
    q: '试用期最长可以多久？',
    a: '看合同期限：三个月以上不满一年，不超过一个月；一年以上不满三年，不超过二个月；三年以上固定期限和无固定期限，不超过六个月。同一用人单位与同一劳动者只能约定一次试用期。',
  },
  {
    q: '解除劳动合同，补偿怎么算？',
    a: '经济补偿按在本单位工作年限，每满一年支付一个月工资；六个月以上不满一年按一年算；不满六个月支付半个月工资。违法解除的，按经济补偿标准的二倍支付赔偿金。',
  },
  {
    q: '预检会替我做决定吗？',
    a: '不会。预检给出的是情形判断、金额测算和程序清单，用不用、怎么用由你决定。涉及争议处理的，建议咨询执业律师。',
  },
  {
    q: '用工预检能处理劳动仲裁吗？',
    a: '不能。小觅法务不代理仲裁与诉讼。预检的作用是在动作之前把事实、金额和程序理清楚，减少后面走到争议的概率。',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://mjvia.com/product/hr-precheck',
      url: 'https://mjvia.com/product/hr-precheck',
      name: title,
      description,
      inLanguage: 'zh-CN',
      datePublished: '2026-10-28',
      dateModified: '2026-12-14',
      isPartOf: { '@id': 'https://mjvia.com/#website' },
      about: { '@id': 'https://mjvia.com/product#product' },
      mainEntityOfPage: 'https://mjvia.com/product/hr-precheck',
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
        { '@type': 'ListItem', position: 3, name: '用工预检', item: 'https://mjvia.com/product/hr-precheck' },
      ],
    },
  ],
};

export default function HrPrecheck() {
  return (
    <>
      <article className="product" id="top">
      <GuideHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />

      <div className="product-hero">
        <p className="eyebrow">产品 · 02 用工</p>
        <h1><span className="seg">用工预检：</span><span className="seg">入职先核对，解除先算清</span></h1>
        <p className="lede">
          用工的问题，多半不是出在条文上，而是出在顺序上：该签的没签、该登记的没登记、该算的没算就先把人辞了。
          预检做的就是在动作之前，把该想的想到。
        </p>
        <p className="guide-meta">属于「小觅法务」三项能力之一</p>
      </div>

      <section>
        <div className="section-head">
          <h2>入职之前，核对四件事</h2>
        </div>
        <ol>
          <li>
            <strong>书面劳动合同</strong>：应当自用工之日起一个月内订立。超过一个月不满一年未订立的，用人单位要向劳动者每月支付二倍工资。
          </li>
          <li>
            <strong>社保登记</strong>：应当自用工之日起三十日内为职工办理社会保险登记。这一步常被“试用期满了再办”拖掉。
          </li>
          <li>
            <strong>证件与背景</strong>：身份信息、学历与资格证明、离职证明是否齐备；岗位有特殊资质要求的，证件是否在有效期内。
          </li>
          <li>
            <strong>试用期</strong>：期限不能超过法定上限；工资不得低于本单位相同岗位最低档工资或者劳动合同约定工资的百分之八十，并不得低于当地最低工资标准。
          </li>
        </ol>
      </section>

      <section>
        <div className="section-head">
          <h2>解除之前，先分清是哪一种</h2>
          <p>情形不同，能不能解除、要不要补偿、走什么程序，全都不一样。</p>
        </div>
        <div className="flow">
          <div className="flow-step">
            <span className="flow-num">情形 01</span>
            <h3>协商一致</h3>
            <p>由用人单位提出的，通常需要支付经济补偿；劳动者提出的，一般不需要。</p>
          </div>
          <div className="flow-step">
            <span className="flow-num">情形 02</span>
            <h3>单位单方解除</h3>
            <p>过失性解除、无过失性解除、经济性裁员，条件与程序各不相同。</p>
          </div>
          <div className="flow-step">
            <span className="flow-num">情形 03</span>
            <h3>劳动者解除</h3>
            <p>提前三十日书面通知；用人单位有法定情形的，可以随时通知解除。</p>
          </div>
          <div className="flow-step">
            <span className="flow-num">情形 04</span>
            <h3>合同终止</h3>
            <p>到期不续签也分是谁不续、条件有没有降低，直接影响要不要补偿。</p>
          </div>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>补偿与赔偿，先把数算对</h2>
        </div>
        <ul>
          <li><strong>经济补偿</strong>：按在本单位工作年限，每满一年支付一个月工资；六个月以上不满一年按一年算；不满六个月支付半个月工资。</li>
          <li><strong>月工资口径</strong>：指劳动合同解除或终止前十二个月的平均工资；高于当地上年度职工月平均工资三倍的，按三倍封顶，年限最高不超过十二年。</li>
          <li><strong>违法解除赔偿金</strong>：按经济补偿标准的二倍支付。</li>
          <li><strong>代通知金</strong>：无过失性解除未提前三十日书面通知的，需额外支付一个月工资。</li>
        </ul>
        <p>
          这些数字自己也能算，但算错的地方往往不在公式，而在“工作年限怎么起算”“平均工资含不含奖金”“试用期算不算工龄”这些口径上。
          预检会把这些前提逐项列出来让你确认。
        </p>
      </section>

      <section>
        <div className="section-head">
          <h2>程序也不能省</h2>
        </div>
        <p>
          很多争议不是输在实体上，而是输在程序上：该通知工会的没通知、该书面送达的只发了微信、
          该留的证据没留。预检会给出这一情形下要走的步骤和要留的凭证清单。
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

      <section>
        <div className="section-head">
          <h2>相关的实操指南</h2>
        </div>
        <ul>
          <li><a href="/guide/onboarding-document-checklist">入职文件检查清单</a></li>
          <li><a href="/guide/termination-risk-check">解除劳动合同前先做风险检查</a></li>
          <li><a href="/guide/severance-pay-calculation">解除劳动合同，经济补偿怎么算</a></li>
          <li><a href="/guide/probation-period">试用期最长是多久？工资最低是多少</a></li>
          <li><a href="/guide/labor-arbitration">劳动争议怎么申请仲裁</a></li>
        </ul>
      </section>

      <div className="product-cta">
        <p>入职或解除之前，先花十分钟把清单过一遍，比事后补救便宜得多。</p>
        <a className="pill light" href="https://app.mjvia.com">
          进入工作台<span>→</span>
        </a>
      </div>

      <nav className="guide-nav" aria-label="相关页面">
        <a href="/product">产品总览</a>
        <a href="/product/contract-review">合同审查</a>
        <a href="/product/knowledge">企业知识</a>
        <a href="/pricing">价格</a>
        <a href="/guide/probation-period">指南：试用期规定</a>
        <a href="/guide/onboarding-document-checklist">指南：入职材料清单</a>
        <a href="/guide/severance-pay-calculation">指南：经济补偿怎么算</a>
      </nav>
    </article>
      <SiteFooter />
    </>
  );
}
