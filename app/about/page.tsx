import SiteFooter from '@/components/site-footer';
import type { Metadata } from 'next';
import GuideHeader from '@/components/guide-header';

const title = '关于小觅法务｜是什么、怎么用、收费多少';
const description =
  '小觅法务是天津觅经科技有限公司自研的企业法务 AI，面向没有专职法务的中小企业，做合同审查、用工预检与企业知识管理。按年 4,980 元。不是律师事务所，与小米无关。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/about' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/about',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: '小觅法务 · 企业法务 AI' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.png'] },
};

const faqs = [
  {
    q: '小觅法务是什么？',
    a: '小觅法务是面向中小企业日常法务的 AI 工具，由天津觅经科技有限公司研发运营。它做三件事：审查和起草合同、核对用工文件与解除风险、留存企业自己的资料与规则。它不替代律师，也不出具执业法律意见。',
  },
  {
    q: '小觅法务和小米有关系吗？',
    a: '没有关系。小觅法务由天津觅经科技有限公司独立运营，「小觅」是该公司注册的商标，与小米集团、小米法务部及其任何产品均无关联。',
  },
  {
    q: '小觅法务怎么收费？',
    a: '按年收费，人民币 4,980 元/年。包含合同审查、合同起草、用工预检与企业知识管理的完整使用权，不限单份合同数量。开票与对公付款方式见价格页。',
  },
  {
    q: '小觅法务是律师事务所吗？',
    a: '不是。小觅法务是企业法务辅助工具，不提供执业法律意见，也不代理诉讼。重大交易、复杂争议、涉诉事项，仍应委托执业律师。',
  },
  {
    q: '小觅法务能代替法务或律师吗？',
    a: '不能完全代替。它承担的是日常重复工作的第一遍：把合同条款按原文摊开、标出与立场冲突的地方、起草常规文本、提醒时间节点。判断是否接受风险、是否签约，仍然由你决定；超出日常范围的事项需要专业律师。',
  },
  {
    q: '小觅法务怎么开始用？',
    a: '进入工作台注册后，上传合同并说明你代表哪一方、关注什么问题，即可得到对应原文的审查意见。确认要采纳的意见后，系统按当前版本生成带修订标记的 Word，原件与处理记录保留。',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': 'https://mjvia.com/about',
      name: '关于小觅法务',
      url: 'https://mjvia.com/about',
      description,
      inLanguage: 'zh-CN',
      isPartOf: { '@id': 'https://mjvia.com/#website' },
      about: { '@id': 'https://mjvia.com/#organization' },
      mainEntity: { '@id': 'https://mjvia.com/#organization' },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://mjvia.com/about#faq',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://mjvia.com/' },
        { '@type': 'ListItem', position: 2, name: '关于小觅法务', item: 'https://mjvia.com/about' },
      ],
    },
  ],
};

export default function About() {
  return (
    <>
      <article className="guide" id="top">
      <GuideHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <p className="eyebrow">小觅法务 · 关于</p>
      <h1>关于小觅法务</h1>
      <p className="lede">
        小觅法务是天津觅经科技有限公司自研的企业法务 AI，面向没有专职法务的中小企业。它把日常法务里最重复的那部分接过去：合同先审清、用工先核对、经验先留存，再由你做决定。
      </p>
      <p className="guide-meta">天津觅经科技有限公司 · 津ICP备2026009754号-2</p>

      <h2>小觅法务是什么</h2>
      <p>
        大多数中小企业没有专职法务。合同是老板、销售或行政顺手看的，用工文件是网上找模板改的，出了事才去找律师。问题不在于不重视，而在于日常量太大、单件价值又不足以每次都请人看。
      </p>
      <p>
        小觅法务针对的正是这一段。它不试图替你做商业判断，而是把「看清」这件事做扎实：条款原文摊开、与你的立场冲突的地方标出来、缺什么信息明确告诉你、需要改的地方按你的确认生成修订。每一步都能追溯到你上传的那一份原文。
      </p>
      <p>
        目前覆盖三个方向：<strong>合同</strong>（审查、起草、履约提醒、回款辅助）、<strong>用工</strong>（入职文件核对、解除与离职风险预检）、<strong>企业知识</strong>（公司资料、企业规则、历史处理记录）。
      </p>

      <h2>小觅法务怎么工作</h2>
      <p>以合同审查为例，一次完整处理走四步：</p>
      <ol>
        <li><strong>上传与说明</strong>：上传合同原件，说明你代表哪一方、这笔交易你最在意什么。</li>
        <li><strong>按原文审查</strong>：意见逐条对应合同条款，指出问题在哪、为什么是问题、按你的立场意味着什么。</li>
        <li><strong>确认后再改</strong>：审查保持只读。你勾选要采纳的意见，系统才按当前版本生成带修订标记的 Word。</li>
        <li><strong>留痕与导出</strong>：原件、处理记录、修订版本都保留，可随时回看当时为什么这么改。</li>
      </ol>
      <p>
        审查与修改分开，是这个产品最重要的一条设计。多数工具把「发现问题」和「动手改」混在一起，结果是你不知道改了什么、为什么改。小觅法务要求你先看清楚，再决定改不改。
      </p>

      <h2>小觅法务不是什么</h2>
      <ul>
        <li><strong>不是律师事务所</strong>：不提供执业法律意见，不代理诉讼与仲裁。</li>
        <li><strong>不是全自动签约工具</strong>：不会替你做商业判断，也不会在你未确认时改动正文。</li>
        <li><strong>不是法条检索器</strong>：法库用于追溯来源，不替代对具体案情的分析。</li>
        <li><strong>不承诺「任何合同都能审」</strong>：跨境、并购、知识产权许可等复杂交易，超出日常法务范围，应当交给专业律师。</li>
      </ul>

      <h2>关于「小觅」这个名字</h2>
      <p>
        「小觅」是天津觅经科技有限公司注册的商标，产品全称为「小觅法务」。它与小米集团、小米法务部及其任何产品均无关联，也不是任何其他品牌的简称或子品牌。
      </p>
      <p>
        之所以单独说明，是因为中文里「小觅」与一些读音相近的品牌容易混淆。如果你在搜索时看到读音接近的其他产品，那与本站无关。
      </p>

      <h2>价格</h2>
      <p>
        按年收费，人民币 <strong>4,980 元/年</strong>，不限单份合同数量。包含合同审查、合同起草、用工预检与企业知识管理的完整使用权。开票、对公付款与采购流程，见
        <a href="/pricing">价格与购买</a>。
      </p>

      <h2>适合谁，不适合谁</h2>
      <p><strong>适合</strong>：10–200 人、没有专职法务、每月有若干份合同要看的公司；有 HR 但没有法务支持的团队；需要把历史合同和公司规则沉淀下来的企业。</p>
      <p><strong>不适合</strong>：需要出具法律意见书的场景；涉诉、仲裁、行政处罚应对；跨境交易与投融资文件；希望完全由 AI 代替人做签约决定的团队。</p>

      <h2>常见问题</h2>
      {faqs.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>运营主体</h2>
      <p>
        小觅法务由天津觅经科技有限公司运营，办公地点在天津市。网站备案号：
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">津ICP备2026009754号-2</a>
        。
      </p>

      <h2>联系我们</h2>
      <p>
        电话 <a href="tel:+8616600058831">166 0005 8831</a> 或 <a href="tel:+8618622134666">186 2213 4666</a>（工作日 9:00–18:00），微信 <strong>xmfw0707</strong>，邮箱{' '}
        <a href="mailto:support@mjvia.com">support@mjvia.com</a>。企业采购、开票与隐私相关请求，见
        <a href="/contact">联系我们</a>。
      </p>

      <div className="guide-cta">
        <p>小觅法务提供日常法务辅助。重大、复杂法律事务，请咨询专业律师。</p>
        <a className="pill light" href="https://app.mjvia.com">进入工作台<span>→</span></a>
      </div>

      <nav className="guide-nav" aria-label="相关页面">
        <a href="/product">产品介绍</a>
        <a href="/pricing">价格</a>
        <a href="/guide">全部指南</a>
        <a href="/contact">联系我们</a>
        <a href="/privacy">隐私政策</a>
        <a href="/terms">服务条款</a>
        <a href="/">返回首页</a>
      </nav>
    </article>
      <SiteFooter />
    </>
  );
}
