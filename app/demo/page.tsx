import SiteFooter from '@/components/site-footer';
import GuideHeader from '@/components/guide-header';
import type { Metadata } from 'next';
import { Plus } from 'lucide-react';
import DemoForm from './demo-form';

const title = '预约演示｜小觅法务 · 15 分钟看完合同审查全流程';
const description =
  '预约小觅法务在线演示：用你手上的一份真实合同，15–20 分钟走一遍合同审查、修订、起草与履约提醒。不用注册、不用先付款，工作日提交一般当天回复。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/demo' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/demo',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: '小觅法务 · 企业法务 AI' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.png'] },
};

const faq = [
  {
    q: '演示收费吗？',
    a: '不收费，也不用先付款。演示就是让你在决定之前先看清楚能不能用、好不好用。',
  },
  {
    q: '一定要用我自己的合同吗？',
    a: '最好用。把公司名、金额、人名换掉就行，脱敏后的真实合同最能看出差别。不方便的话，我们也准备了几个常见场景的示例合同。',
  },
  {
    q: '多久能安排上？',
    a: '工作日提交，一般当天就会有人联系你，通常 1–2 个工作日内安排。时间紧张可以直接打电话 166 0005 8831。',
  },
  {
    q: '演示完必须购买吗？',
    a: '不需要。演示不附带任何购买义务，看完觉得不合适也没关系。',
  },
  {
    q: '留的手机号会被怎么用？',
    a: '只用于这一次预约的联系和确认时间，不会群发、不会给第三方。想删掉随时说，我们在 3 个工作日内删除。',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://mjvia.com/demo',
      url: 'https://mjvia.com/demo',
      name: '预约演示｜小觅法务',
      description,
      inLanguage: 'zh-CN',
      isPartOf: { '@id': 'https://mjvia.com/#website' },
      about: { '@id': 'https://mjvia.com/#organization' },
      datePublished: '2026-12-13',
      dateModified: '2026-12-13',
    },
    {
      '@type': 'FAQPage',
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://mjvia.com/' },
        { '@type': 'ListItem', position: 2, name: '预约演示', item: 'https://mjvia.com/demo' },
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
        <h1>预约演示</h1>
        <p className="lede">
          用你手上的一份真实合同，15–20 分钟看完合同审查、修订、起草和履约提醒的全过程。不用注册，也不用先付款。
        </p>
        <p className="guide-meta">工作日 9:00–18:00 · 一般当天回复 · 天津觅径科技有限公司</p>

        <h2>演示会做什么</h2>
        <p>不是放录屏，也不是念参数。演示按你手上的合同来，一次看完这几件事：</p>
        <ul>
          <li>
            <strong>审一份你的合同</strong>：风险条款逐条标出来，说清为什么要改、依据在哪，以及改成什么。
          </li>
          <li>
            <strong>落到 Word 里</strong>：看修订模式怎么生成，改完能不能直接发给对方。
          </li>
          <li>
            <strong>起草一份</strong>：从模板起，或者一句话说清需求让它起，看初稿离能用还差多少。
          </li>
          <li>
            <strong>跟住时间点</strong>：到期、付款、续约这些节点怎么提醒，漏了会怎样。
          </li>
          <li>
            <strong>你关心的部分</strong>：表单里勾了哪几项，就先看哪几项。
          </li>
        </ul>

        <h2>适合什么时候看</h2>
        <p>如果你符合下面任意一条，这场演示基本不会浪费时间：</p>
        <ul>
          <li>公司没有专职法务，合同由老板、行政或财务兼着审。</li>
          <li>每月新签或续签的合同在 5 份以上，靠 Excel 和微信文件夹在管。</li>
          <li>用通用大模型问过法律问题，但不敢直接拿它的答案去改合同。</li>
          <li>吃过条款不清的亏，想在下一次签之前先把关键点看清楚。</li>
        </ul>

        <h2>你需要准备什么</h2>
        <ul>
          <li>一份可以脱敏的合同。把公司名、金额、人名换掉就行，其余保持原样。</li>
          <li>15–20 分钟，最好能开麦，边看边问。</li>
          <li>什么都不用装，浏览器打开就能看。</li>
        </ul>

        <h2>预约表单</h2>
        <p>填完提交即可，我们按你留的方式联系你确认时间。带 <span className="demo-req">*</span> 的是必填。</p>

        <DemoForm />

        <h2>我们怎么处理你留的信息</h2>
        <p>
          表单只收姓名、公司名称、手机号，以及你自愿填的邮箱、规模、行业和需求描述。这些信息只用于安排这一次演示和后续必要的沟通，不会用于群发营销，不会提供给任何第三方，也不会用于训练模型。你随时可以要求删除，我们在 3 个工作日内处理。完整说明见
          <a href="/privacy">隐私政策</a>。
        </p>
        <p>
          演示中如果你展示了合同内容，我们不会留存。需要留存做后续跟进的，会先问过你。
        </p>

        <h2>常见问题</h2>
        <div className="faq-list">
          {faq.map((item) => (
            <details key={item.q}>
              <summary>
                {item.q}
                <Plus size={18} />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>

        <nav className="guide-nav" aria-label="相关链接">
          <a href="/product">产品介绍</a>
          <a href="/pricing">价格：4,980 元/年</a>
          <a href="/contact">其他联系方式</a>
          <a href="/">返回首页</a>
        </nav>
        <div className="guide-cta">
          <p>不想等，想自己先试？工作台可以直接进，从一份合同开始。</p>
          <a className="pill light" href="https://app.mjvia.com">
            进入工作台<span>→</span>
          </a>
        </div>
      </article>
      <SiteFooter />
    </>
  );
}
