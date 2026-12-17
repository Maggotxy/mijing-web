import SiteFooter from '@/components/site-footer';
import type { Metadata } from 'next';
import GuideHeader from '@/components/guide-header';

const title = '价格与购买｜4,980 元/年 | 小觅法务';
const description =
  '小觅法务按年收费，人民币 4,980 元/年，含合同审查、用工预检与企业知识三项能力。了解包含内容、如何开始、开票与采购流程，或直接电话联系。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/pricing' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/pricing',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: '小觅法务 · 价格' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.png'] },
};

const faqs = [
  {
    q: '4,980 元包含什么？',
    a: '包含合同审查、用工预检、企业知识管理三项能力，以及修订结果导出与原件、处理记录留存。按年计费，不按次数另收。',
  },
  {
    q: '可以先试用吗？',
    a: '可以联系我们了解当前的试用方式。我们更希望你先拿一份真实的合同试一次，看审查意见对不对得上你关心的问题。',
  },
  {
    q: '能开发票吗？',
    a: '可以。对公付款与开票请通过电话 166 0005 8831 或 186 2213 4666 联系，说明公司名称、开票类型与接收信息。',
  },
  {
    q: '几个人可以用？',
    a: '面向团队使用。具体账号数量与使用方式以购买时确认的为准，有特殊安排可以单独沟通。',
  },
  {
    q: '到期不续费会怎样？',
    a: '服务到期后停止提供相应功能。你的数据按隐私政策处理，可以在此之前导出你需要的内容。',
  },
  {
    q: '和请律师比，划算吗？',
    a: '两者不是替代关系。小觅法务处理的是日常、高频、常规的合同与用工事务；律师处理重大交易与争议。用工具把日常事务的成本降下来，把律师的时间留给真正需要判断的事。',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      '@id': 'https://mjvia.com/pricing#offer',
      name: '小觅法务 · 年度订阅',
      description: '面向中小企业日常法务的企业法务 AI，含合同审查、用工预检与企业知识管理。',
      brand: { '@type': 'Brand', name: '小觅法务' },
      offers: {
        '@type': 'Offer',
        price: '4980',
        priceCurrency: 'CNY',
        availability: 'https://schema.org/InStock',
        url: 'https://mjvia.com/pricing',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: '4980',
          priceCurrency: 'CNY',
          unitText: '年',
        },
        seller: { '@id': 'https://mjvia.com/#organization' },
      },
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
        { '@type': 'ListItem', position: 2, name: '价格', item: 'https://mjvia.com/pricing' },
      ],
    },
  ],
};

export default function Pricing() {
  return (
    <>
      <article className="product" id="top">
      <GuideHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />

      <div className="product-hero">
        <p className="eyebrow">小觅法务 · 价格</p>
        <h1>一个价格，三项能力</h1>
        <p className="lede">
          按年收费，人民币 4,980 元/年。合同审查、用工预检、企业知识都在里面，不按次数另收，
          也没有“基础版只能审三份”这种限制。
        </p>
      </div>

      <section>
        <div className="price-card">
          <div className="price-left">
            <div className="price-amount">
              ¥4,980<span>/ 年</span>
            </div>
            <a className="pill" href="https://app.mjvia.com">进入工作台<span>→</span></a>
          </div>
          <ul className="price-list">
            <li>合同审查：按原文逐条看，审查与修改分开</li>
            <li>用工预检：入职核对、离职与解除风险预检</li>
            <li>企业知识：公司资料、企业规则、历史记录留存</li>
            <li>修订结果导出带修订标记的 Word</li>
            <li>原件与处理记录留存，可复核可追溯</li>
            <li>面向团队自助使用，不强制实施与定制交付</li>
          </ul>
        </div>
        <p className="price-demo-note">
          想先看一遍再决定？<a href="/booking">预约 15–20 分钟演示，用你自己的合同走一遍 →</a>
        </p>

      </section>

      <section>
        <div className="section-head">
          <h2>怎么开始</h2>
        </div>
        <div className="flow">
          <div className="flow-step">
            <span className="flow-num">STEP 01</span>
            <h3>进工作台</h3>
            <p>用手机号或邮箱登录 app.mjvia.com。</p>
          </div>
          <div className="flow-step">
            <span className="flow-num">STEP 02</span>
            <h3>拿一份真合同</h3>
            <p>上传你手上正在处理的合同，说明你代表哪一方。</p>
          </div>
          <div className="flow-step">
            <span className="flow-num">STEP 03</span>
            <h3>看意见对不对得上</h3>
            <p>重点看：它指出的问题，是不是你也担心的那些。</p>
          </div>
          <div className="flow-step">
            <span className="flow-num">STEP 04</span>
            <h3>决定是否采购</h3>
            <p>需要开票或对公付款，电话联系我们。</p>
          </div>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>不包含什么</h2>
          <p>把边界说清楚，比把话说满更有用。</p>
        </div>
        <ul>
          <li>不提供执业法律意见，不出具法律意见书。</li>
          <li>不代理诉讼、仲裁与其他法律程序。</li>
          <li>不替代律师处理重大交易、复杂争议、涉刑涉税事项。</li>
          <li>不承诺审查结果能保证交易无风险——风险判断最终由你决定。</li>
        </ul>
      </section>

      <section>
        <div className="section-head">
          <h2>开票与采购</h2>
        </div>
        <p>
          需要采购合同、对公付款或开具发票，请拨打 <a href="tel:+8616600058831">166 0005 8831</a> 或 <a href="tel:+8618622134666">186 2213 4666</a>（工作日 9:00–18:00），
          或发邮件至 <a href="mailto:support@mjvia.com">support@mjvia.com</a>，说明公司名称、使用人数与希望开始的时间。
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

      <nav className="guide-nav" aria-label="相关页面">
        <a href="/product">产品总览</a>
        <a href="/product/contract-review">合同审查</a>
        <a href="/product/hr-precheck">用工预检</a>
        <a href="/product/knowledge">企业知识</a>
        <a href="/contact">联系我们</a>
      </nav>
    </article>
      <SiteFooter />
    </>
  );
}
