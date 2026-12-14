import SiteFooter from '@/components/site-footer';
import type { Metadata } from 'next';
import GuideHeader from '@/components/guide-header';

const title = '合同审查｜按原文逐条看，确认后再改 | 小觅法务';
const description =
  '小觅法务的合同审查：按合同原文与企业立场逐条看，意见对应到具体条款；审查与修改分开，你确认后才生成修订，导出带修订标记的 Word。缺的附件与商业条件会明确问你。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/product/contract-review' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/product/contract-review',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: '小觅法务 · 合同审查' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.png'] },
};

const faqs = [
  {
    q: '审查意见会对应到合同原文吗？',
    a: '会。意见指向具体的条款与表述，而不是泛泛地说“建议完善违约责任”。你能看到问题出在哪一句、为什么是问题。',
  },
  {
    q: '会直接修改合同吗？',
    a: '不会。第一步只出审查意见；你逐条决定采纳哪些，确认之后才按当前合同版本生成修订，原件与处理记录保留。',
  },
  {
    q: '合同里没有的信息怎么办？',
    a: '会明确提出来请你确认，例如缺少附件、付款条件没写清、标的数量与单价对不上。系统不替你填写默认金额或期限。',
  },
  {
    q: '修订结果怎么用？',
    a: '在工作台查看修订内容和修改理由，导出带修订标记的 Word，按需要接受或拒绝每一处修改。',
  },
  {
    q: '审查能替代律师吗？',
    a: '不能。合同审查面向日常、常规的交易合同，帮你把明显的问题和待确认的条件看清楚。重大交易、复杂结构、涉外或涉刑涉税事项，请交给执业律师。',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://mjvia.com/product/contract-review',
      url: 'https://mjvia.com/product/contract-review',
      name: title,
      description,
      inLanguage: 'zh-CN',
      datePublished: '2026-10-28',
      dateModified: '2026-12-14',
      isPartOf: { '@id': 'https://mjvia.com/#website' },
      about: { '@id': 'https://mjvia.com/product#product' },
      mainEntityOfPage: 'https://mjvia.com/product/contract-review',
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
        { '@type': 'ListItem', position: 3, name: '合同审查', item: 'https://mjvia.com/product/contract-review' },
      ],
    },
  ],
};

export default function ContractReview() {
  return (
    <>
      <article className="product" id="top">
      <GuideHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />

      <div className="product-hero">
        <p className="eyebrow">产品 · 01 合同</p>
        <h1>合同审查：先看清，再落笔</h1>
        <p className="lede">
          把一份合同交给小觅法务，它会按原文逐条看，把问题对应到具体条款；你决定采纳哪些，确认之后才生成修订。
          审查在前、修改在后，判断权始终在你手上。
        </p>
        <p className="guide-meta">属于「小觅法务」三项能力之一</p>
      </div>

      <section>
        <div className="section-head">
          <h2>按什么顺序看一份合同</h2>
          <p>先看骨架，再看细节。骨架不对，细节再漂亮也没用。</p>
        </div>
        <ol>
          <li>
            <strong>主体与签署权限</strong>：对方公司全称、统一社会信用代码、签约代表有没有授权，是否和谈判对象一致。
          </li>
          <li>
            <strong>标的与交付</strong>：做什么、做到什么程度、什么时候交、在哪里交、验收标准写没写清。
          </li>
          <li>
            <strong>金额与付款</strong>：总价、单价、含不含税、开票类型与时间、付款节点与前提条件。
          </li>
          <li>
            <strong>期限与解约</strong>：合同期限、续约方式、提前解除的条件与通知期、解除后的结算。
          </li>
          <li>
            <strong>责任与争议</strong>：违约责任怎么算、有没有上限、定金与违约金是否同时约定、争议去哪里解决。
          </li>
        </ol>
        <p>
          这五类之外，再按合同类型看专项条款：买卖看质量与验收，服务看交付标准与知识产权，劳动看试用期与竞业限制。
        </p>
      </section>

      <section>
        <div className="section-head">
          <h2>你会拿到什么</h2>
        </div>
        <div className="flow">
          <div className="flow-step">
            <span className="flow-num">输出 01</span>
            <h3>审查意见</h3>
            <p>逐条列出问题、风险与待确认项，每条对应合同原文的位置。</p>
          </div>
          <div className="flow-step">
            <span className="flow-num">输出 02</span>
            <h3>待确认清单</h3>
            <p>缺的附件、没写清的条件、前后矛盾的金额，集中列出来问你。</p>
          </div>
          <div className="flow-step">
            <span className="flow-num">输出 03</span>
            <h3>修订稿</h3>
            <p>你确认采纳后，按当前版本生成修订，附修改理由。</p>
          </div>
          <div className="flow-step">
            <span className="flow-num">输出 04</span>
            <h3>可导出文件</h3>
            <p>带修订标记的 Word，可逐处接受或拒绝，直接发给对方。</p>
          </div>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>为什么审查和修改要分开</h2>
        </div>
        <p>
          直接改合同看起来省事，实际上把两个判断混在了一起：哪些是真问题、哪些只是风格差异、哪些需要先和对方谈。
          一旦文档被整体改写，你很难再分清“这是我的意思”还是“工具的意思”。
        </p>
        <p>
          分开之后，第一步只回答“哪里有风险、为什么”，第二步才回答“怎么改”。你可以只采纳其中三条，
          也可以把某条留到谈判桌上解决。原件和每一版修订都保留，出了问题能回溯到当时依据的是哪一版。
        </p>
      </section>

      <section>
        <div className="section-head">
          <h2>缺信息时，它不会替你编</h2>
        </div>
        <p>
          合同审查里最危险的不是“没看出来”，而是“看起来填好了”。付款比例、违约金上限、交付日期这类内容，
          如果原文没写，系统会明确标为待确认，而不是按行业惯例补一个数字进去。
        </p>
        <p>
          需要新增或调整的商业条件，会作为建议单独提出，由你和对方谈定后再落笔。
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
          <h2>按业务场景选择审查清单</h2>
          <p>不同合同的风险点不一样，先选你正在处理的场景。</p>
        </div>
        <ul>
          <li><a href="/use-cases/procurement-contract-review">采购合同：付款、验收、交付与违约</a></li>
          <li><a href="/use-cases/sales-contract-review">销售合同：回款、交付验收与责任限制</a></li>
          <li><a href="/use-cases/service-contract-review">服务合同：范围、验收、变更与知识产权</a></li>
          <li><a href="/use-cases/lease-contract-review">租赁合同：租期、维修、续租与退租成本</a></li>
        </ul>
      </section>

      <section>
        <div className="section-head">
          <h2>相关的实操指南</h2>
        </div>
        <ul>
          <li><a href="/guide/sme-contract-review">中小企业没有法务，怎么审合同</a></li>
          <li><a href="/guide/contract-key-clauses">合同审查重点看哪些条款</a></li>
          <li><a href="/guide/liquidated-damages">合同里的违约金怎么写才有效</a></li>
          <li><a href="/guide/deposit-max-amount">合同里的定金最多是多少</a></li>
        </ul>
      </section>

      <div className="product-cta">
        <p>拿一份你手上正在处理的合同，看看审查意见能不能对上你关心的问题。</p>
        <a className="pill light" href="https://app.mjvia.com">
          进入工作台<span>→</span>
        </a>
      </div>

      <nav className="guide-nav" aria-label="相关页面">
        <a href="/product">产品总览</a>
        <a href="/product/hr-precheck">用工预检</a>
        <a href="/product/knowledge">企业知识</a>
        <a href="/pricing">价格</a>
        <a href="/guide/contract-key-clauses">指南：重点看哪些条款</a>
        <a href="/guide/liquidated-damages">指南：违约金怎么约定</a>
        <a href="/guide/deposit-max-amount">指南：定金上限</a>
      </nav>
    </article>
      <SiteFooter />
    </>
  );
}
