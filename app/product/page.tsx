import SiteFooter from '@/components/site-footer';
import { signup, annualAmount, annualLabel, annualPrice, annualTerms } from '@/lib/trial';
import type { Metadata } from 'next';
import GuideHeader from '@/components/guide-header';

const title = '产品介绍｜合同审查、用工预检与企业知识 | 小觅法务';
const description =
  `小觅法务产品介绍：按合同原文与企业立场逐条审查，审查与修改分开，确认后再生成修订；入职材料核对与离职解除风险预检；公司资料、规则与历史记录留存。按年 ${annualAmount} 元。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/product' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/product',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: '小觅法务 · 企业法务 AI' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.png'] },
};

const faqs = [
  {
    q: '小觅法务能做什么？',
    a: '三件事：合同审查（按原文与企业立场逐条看，确认后再生成修订）、用工预检（入职材料核对、离职与解除风险预检）、企业知识管理（公司资料、确认过的规则与历史记录留存）。',
  },
  {
    q: '小觅法务会直接改我的合同吗？',
    a: '不会。审查和修改是分开的两步：先出审查意见，由你决定采纳哪些；确认之后，系统才按当前合同版本生成修订。原件与处理记录都保留。',
  },
  {
    q: '合同里缺的信息，系统会替我填吗？',
    a: '不会。缺少的附件、事实和商业条件会明确提出来请你确认，不替你填写默认金额或期限。审查意见对应到合同原文的具体条款。',
  },
  {
    q: '和直接用通用 AI 对话有什么区别？',
    a: '立场不同：通用 AI 给中立回答，小觅法务按你代表的这一方看。依据不同：意见要落到合同原文的具体条款。留存不同：原件、处理记录与企业规则留下来，下一次同类问题不用从零开始。',
  },
  {
    q: '小觅法务是律师事务所吗？',
    a: '不是。小觅法务是企业日常法务的辅助工具，不提供执业法律意见，也不代理诉讼与仲裁。重大交易、复杂争议请咨询执业律师。',
  },
  {
    q: '怎么收费？',
    a: annualTerms,
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://mjvia.com/product#webpage',
      url: 'https://mjvia.com/product',
      name: title,
      description,
      inLanguage: 'zh-CN',
      datePublished: '2026-10-28',
      dateModified: '2026-12-14',
      isPartOf: { '@id': 'https://mjvia.com/#website' },
      about: { '@id': 'https://mjvia.com/#software' },
      primaryImageOfPage: 'https://mjvia.com/images/og-image.png',
    },
    {
      '@type': 'Product',
      '@id': 'https://mjvia.com/product#product',
      name: '小觅法务',
      description:
        `面向中小企业日常法务的企业法务 AI：合同审查、用工预检与企业知识管理。按年收费，人民币 ${annualLabel}。`,
      brand: { '@type': 'Brand', name: '小觅法务' },
      url: 'https://mjvia.com/product',
      category: 'BusinessApplication',
      offers: {
        '@type': 'Offer',
        price: String(annualPrice),
        priceCurrency: 'CNY',
        availability: 'https://schema.org/InStock',
        url: 'https://mjvia.com/pricing',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: String(annualPrice),
          priceCurrency: 'CNY',
          unitText: '年',
        },
      },
      publisher: { '@id': 'https://mjvia.com/#organization' },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://mjvia.com/product#faq',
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
      ],
    },
  ],
};

export default function Product() {
  return (
    <>
      <article className="product" id="top">
      <GuideHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />

      <div className="product-hero">
        <p className="eyebrow">小觅法务 · 产品</p>
        <h1><span className="seg">把日常法务，</span><span className="seg">做成可执行的流程</span></h1>
        <p className="lede">
          小觅法务是面向中小企业的企业法务 AI。三件事：合同先审清再签，用工材料先核对再办，公司的规则和记录留下来。
          没有专职法务，也能把这几件事做得有依据、可复核。
        </p>
        <p className="guide-meta">天津觅径科技有限公司 · 按年收费 {annualLabel}</p>
      </div>

      <section>
        <div className="section-head">
          <h2>三个能力，覆盖日常法务的高频场景</h2>
          <p>不是通用问答，而是按企业真实工作拆开的三条流程。</p>
        </div>
        <div className="feature-grid">
          <a className="feature-card" href="/product/contract-review">
            <span className="card-num">01 / 合同</span>
            <h3>合同审查</h3>
            <p>按合同原文逐条看，意见对应到具体条款；审查与修改分开，你确认后才改，导出带修订标记的 Word。</p>
            <span className="card-link">了解合同审查 →</span>
          </a>
          <a className="feature-card" href="/product/hr-precheck">
            <span className="card-num">02 / 用工</span>
            <h3>用工预检</h3>
            <p>入职文件逐项核对，离职与解除先分清情形、再算补偿、再看程序，在动作之前把该想的想到。</p>
            <span className="card-link">了解用工预检 →</span>
          </a>
          <a className="feature-card" href="/product/knowledge">
            <span className="card-num">03 / 企业知识</span>
            <h3>企业知识</h3>
            <p>公司资料、你确认过的规则、历史处理记录留存下来，下一次遇到同类合同与同类问题不用从零开始。</p>
            <span className="card-link">了解企业知识 →</span>
          </a>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>一次合同审查，走四步</h2>
          <p>每一步你都能看见、能决定，不需要把判断权交出去。</p>
        </div>
        <div className="flow">
          <div className="flow-step">
            <span className="flow-num">STEP 01</span>
            <h3>上传并说明立场</h3>
            <p>上传合同，说明你代表哪一方、这次最关心什么。</p>
          </div>
          <div className="flow-step">
            <span className="flow-num">STEP 02</span>
            <h3>拿到审查意见</h3>
            <p>意见对应到原文条款；缺的附件与商业条件会被明确提出来问你。</p>
          </div>
          <div className="flow-step">
            <span className="flow-num">STEP 03</span>
            <h3>决定采纳哪些</h3>
            <p>逐条判断：哪些改、哪些不改、哪些先和对方谈。</p>
          </div>
          <div className="flow-step">
            <span className="flow-num">STEP 04</span>
            <h3>生成修订并导出</h3>
            <p>按当前版本生成修订，查看理由，导出带修订标记的 Word。</p>
          </div>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>和通用 AI 对话，差在哪</h2>
          <p>差别不在“会不会写”，而在立场、依据和留存。</p>
        </div>
        <div className="versus">
          <div className="versus-col">
            <h3>通用 AI 对话</h3>
            <ul>
              <li>给中立回答，不区分你代表哪一方</li>
              <li>建议偏笼统，难对应到具体条款</li>
              <li>常常直接改写，改了什么说不清</li>
              <li>缺信息时替你补一个看起来合理的默认值</li>
              <li>对话结束，记录就散了</li>
            </ul>
          </div>
          <div className="versus-col is-ours">
            <h3>小觅法务</h3>
            <ul>
              <li>按你代表的这一方看问题</li>
              <li>意见对应到合同原文的具体条款</li>
              <li>审查与修改分开，确认后才生成修订</li>
              <li>缺什么就明确问你，不替你填金额和期限</li>
              <li>原件、处理记录、企业规则留存可追溯</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>适合谁，不适合谁</h2>
        </div>
        <h3>适合</h3>
        <ul>
          <li>没有专职法务、但经常要签合同、办入职、跟进回款的中小企业。</li>
          <li>有法务或行政兼着做法务的团队，想把重复的审查、核对、留存工作先交给工具。</li>
          <li>希望每一次处理都有依据、能复核、能追溯的经营者。</li>
        </ul>
        <h3 style={{ marginTop: '26px' }}>不适合</h3>
        <ul>
          <li>需要执业律师出具法律意见、代理诉讼仲裁的场合。</li>
          <li>重大交易、复杂争议、涉刑涉税等需要专业判断的事务。</li>
          <li>把 AI 输出当作最终结论、不打算人工复核的用法。</li>
        </ul>
      </section>

      <section>
        <div className="section-head">
          <h2>价格</h2>
          <p>{annualTerms}</p>
        </div>
        <div className="price-card">
          <div className="price-left">
            <div className="price-amount">
              ¥{annualAmount}<span>/ 年</span>
            </div>
            <a className="pill" href="/pricing">查看价格与购买方式<span>→</span></a>
          </div>
          <ul className="price-list">
            <li>合同审查与起草、用工预检、公司规则与履约提醒</li>
            <li>对照客户回稿，按确认的内容修订并导出 Word</li>
            <li>原件与处理记录留存，支持复核与追溯</li>
            <li>企业内部共享年度服务额度，具体权益以订单为准</li>
          </ul>
        </div>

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
        <p>进入工作台，从一份合同开始，看看它能不能接住你手上的活。</p>
        <a className="pill light" href={signup}>
          免费试用<span>→</span>
        </a>
      </div>

      <nav className="guide-nav" aria-label="相关页面">
        <a href="/product/contract-review">合同审查</a>
        <a href="/product/hr-precheck">用工预检</a>
        <a href="/product/knowledge">企业知识</a>
        <a href="/pricing">价格</a>
        <a href="/guide">全部指南</a>
        <a href="/about">关于小觅法务</a>
      </nav>
    </article>
      <SiteFooter />
    </>
  );
}
