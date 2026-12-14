import SiteFooter from '@/components/site-footer';
import type { Metadata } from 'next';
import GuideHeader from '@/components/guide-header';

export const metadata: Metadata = {
  title: '企业法务指南｜合同审查、用工与回款 | 小觅法务',
  description: '中小企业日常法务指南 11 篇：合同审查重点条款、入职与解除风险预检、拖欠货款催收、定金与违约金上限、试用期与补偿计算。答案前置、引用法条原文，给可验证的做法。',
  alternates: { canonical: '/guide' },
  openGraph: {
    title: '企业法务指南｜合同审查、用工与回款 | 小觅法务',
    description: '中小企业日常法务指南 11 篇：合同审查重点条款、入职与解除风险预检、拖欠货款催收、定金与违约金上限、试用期与补偿计算。答案前置、引用法条原文，给可验证的做法。',
    type: 'website',
    url: '/guide',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: '小觅法务 · 企业法务 AI' }],
  },
  twitter: { card: 'summary_large_image', title: '企业法务指南｜合同审查、用工与回款 | 小觅法务', description: '中小企业日常法务指南：没有法务怎么审合同、合同审查重点看哪些条款。', images: ['/images/og-image.png'] },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      name: '指南',
      description: '中小企业日常法务指南：没有法务怎么审合同、合同审查重点看哪些条款、入职文件检查清单、解除与离职风险预检、对方拖欠货款怎么办、合同里的定金最多是多少、解除劳动合同经济补偿怎么算、劳动争议怎么申请仲裁、劳动合同到期不续签补偿怎么算、试用期最长多久工资最低多少、合同里的违约金怎么写才有效。',
      url: 'https://mjvia.com/guide',
      inLanguage: 'zh-CN',
      datePublished: '2026-10-31',
      dateModified: '2026-12-14',
      isPartOf: { '@id': 'https://mjvia.com/#website' },
      about: { '@id': 'https://mjvia.com/#software' },
      mainEntityOfPage: 'https://mjvia.com/guide',
      primaryImageOfPage: 'https://mjvia.com/images/og-image.png',
      hasPart: [
        { '@type': 'Article', headline: '中小企业没有法务，怎么审合同', url: 'https://mjvia.com/guide/sme-contract-review' },
        { '@type': 'Article', headline: '合同审查重点看哪些条款', url: 'https://mjvia.com/guide/contract-key-clauses' },
        { '@type': 'Article', headline: '入职文件检查清单', url: 'https://mjvia.com/guide/onboarding-document-checklist' },
        { '@type': 'Article', headline: '解除与离职风险预检', url: 'https://mjvia.com/guide/termination-risk-check' },
        { '@type': 'Article', headline: '对方拖欠货款怎么办', url: 'https://mjvia.com/guide/overdue-payment-recovery' },
        { '@type': 'Article', headline: '合同里的定金最多是多少？', url: 'https://mjvia.com/guide/deposit-max-amount' },
        { '@type': 'Article', headline: '解除劳动合同，经济补偿怎么算？', url: 'https://mjvia.com/guide/severance-pay-calculation' },
        { '@type': 'Article', headline: '劳动争议怎么申请仲裁？', url: 'https://mjvia.com/guide/labor-arbitration' },
        { '@type': 'Article', headline: '劳动合同到期不续签，补偿怎么算？', url: 'https://mjvia.com/guide/contract-expiry-renewal' },
        { '@type': 'Article', headline: '试用期最长是多久？工资最低是多少？', url: 'https://mjvia.com/guide/probation-period' },
        { '@type': 'Article', headline: '合同里的违约金怎么写才有效？', url: 'https://mjvia.com/guide/liquidated-damages' },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://mjvia.com/' },
        { '@type': 'ListItem', position: 2, name: '指南', item: 'https://mjvia.com/guide' },
      ],
    },
  ],
};

export default function GuideIndex() {
  return (
    <>
      <article className="guide" id="top">
      <GuideHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\u003c') }} />
      <p className="eyebrow">小觅法务 · 指南</p>
      <h1>指南</h1>
      <p className="lede">中小企业日常法务的实操指南：答案前置、引用法条原文，给可验证的做法。涉及重大交易、复杂争议或事实不清的问题，请咨询专业律师。</p>
      <ul className="guide-list">
        <li>
          <a href="/guide/sme-contract-review">
            <h2>中小企业没有法务，怎么审合同</h2>
            <p>没有专职法务的中小企业，审合同先看什么、哪些条款不能漏、怎么留痕。小觅法务把合同审查变成可执行的日常流程。</p>
          </a>
        </li>
        <li>
          <a href="/guide/contract-key-clauses">
            <h2>合同审查重点看哪些条款</h2>
            <p>审合同先看哪几条、哪几类条款最容易埋雷、违约金和定金怎么写才有效。按《民法典》合同编逐条对照，附可直接用的检查清单。</p>
          </a>
        </li>
        <li>
          <a href="/guide/onboarding-document-checklist">
            <h2>入职文件检查清单</h2>
            <p>新员工入职，先查合同、社保、证件与试用期四件事。书面合同一个月内订立、社保三十天内登记，照着清单走一遍，入职风险当天看清。</p>
          </a>
        </li>
        <li>
          <a href="/guide/termination-risk-check">
            <h2>解除与离职风险预检</h2>
            <p>解除劳动合同先分清是哪一种，再算补偿、走程序。经济补偿按工作年限每满一年一个月工资，违法解除赔偿金是补偿标准的二倍。</p>
          </a>
        </li>
        <li>
          <a href="/guide/overdue-payment-recovery">
            <h2>对方拖欠货款怎么办</h2>
            <p>对方拖欠货款，先固定证据、书面催告，再选支付令或诉讼。诉讼时效一般三年，拖得越久越要先留痕。</p>
          </a>
        </li>
        <li>
          <a href="/guide/deposit-max-amount">
            <h2>合同里的定金最多是多少？</h2>
            <p>定金最多是主合同标的额的百分之二十，超过部分不产生定金的效力。100 万元的合同，定金最多 20 万元。</p>
          </a>
        </li>
        <li>
          <a href="/guide/severance-pay-calculation">
            <h2>解除劳动合同，经济补偿怎么算？</h2>
            <p>每满一年一个月工资，六个月以上不满一年按一年，不满六个月半个月。3 年 8 个月、月薪 1 万，补偿 4 万元。</p>
          </a>
        </li>
        <li>
          <a href="/guide/labor-arbitration">
            <h2>劳动争议怎么申请仲裁？</h2>
            <p>劳动争议先协商、调解，调解不成再申请仲裁。申请仲裁的时效期间为一年，仲裁庭应当自受理之日起四十五日内结束裁决。</p>
          </a>
        </li>
        <li>
          <a href="/guide/contract-expiry-renewal">
            <h2>劳动合同到期不续签，补偿怎么算？</h2>
            <p>劳动合同到期不续签，补偿要看是谁不续、条件变没变：用人单位不续订要给经济补偿；维持或提高条件续订、劳动者不同意续订的，不用给。</p>
          </a>
        </li>
        <li>
          <a href="/guide/probation-period">
            <h2>试用期最长是多久？工资最低是多少？</h2>
            <p>试用期长短看合同期限，工资有两条底线：不低于相同岗位最低档工资或约定工资的百分之八十，并不低于当地最低工资标准。</p>
          </a>
        </li>
        <li>
          <a href="/guide/liquidated-damages">
            <h2>合同里的违约金怎么写才有效？</h2>
            <p>违约金要写清触发情形、责任形式和计算方法：可以约定固定数额，也可以约定损失赔偿额的计算方法。数额没有固定法定上限，以实际损失为参照。</p>
          </a>
        </li>
      </ul>
      <nav className="guide-nav" aria-label="相关链接">
        <a href="/product">产品介绍</a>
        <a href="/pricing">价格</a>
        <a href="/">返回首页</a>
        <a href="/about">关于小觅法务</a>
      </nav>
      <div className="guide-cta">
        <p>进入工作台，从一份合同开始，了解与你业务相关的使用方式。</p>
        <a className="pill light" href="https://app.mjvia.com">进入工作台<span>→</span></a>
      </div>
    </article>
      <SiteFooter />
    </>
  );
}
