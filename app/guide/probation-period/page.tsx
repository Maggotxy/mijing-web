import SiteFooter from '@/components/site-footer';
import type { Metadata } from 'next';
import GuideHeader from '@/components/guide-header';
import LegalSources from '@/components/legal-sources';

export const metadata: Metadata = {
  title: '试用期最长是多久？工资最低是多少？ | 小觅法务',
  description: '试用期长短看合同期限：三个月以上不满一年不超过一个月，一年以上不满三年不超过二个月，三年以上固定期限和无固定期限不超过六个月；试用期工资不低于相同岗位最低档工资或者约定工资的百分之八十，并不低于当地最低工资标准。《劳动合同法》第十九条、第二十条规定了这两条线。',
  alternates: { canonical: '/guide/probation-period' },
  openGraph: {
    title: '试用期最长是多久？工资最低是多少？ | 小觅法务',
    description: '试用期长短看合同期限：三个月以上不满一年不超过一个月，一年以上不满三年不超过二个月，三年以上固定期限和无固定期限不超过六个月；试用期工资不低于相同岗位最低档工资或者约定工资的百分之八十，并不低于当地最低工资标准。《劳动合同法》第十九条、第二十条规定了这两条线。',
    type: 'article',
    url: '/guide/probation-period',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: '小觅法务 · 企业法务 AI' }],
  },
  twitter: { card: 'summary_large_image', title: '试用期最长是多久？工资最低是多少？ | 小觅法务', description: '试用期长短看合同期限：三个月以上不满一年不超过一个月，一年以上不满三年不超过二个月，三年以上固定期限和无固定期限不超过六个月。', images: ['/images/og-image.png'] },
};

const faqs = [
  { q: '试用期最长是多久？', a: '看劳动合同期限：三个月以上不满一年不超过一个月，一年以上不满三年不超过二个月，三年以上固定期限和无固定期限不超过六个月（《劳动合同法》第十九条）。不满三个月或者以完成一定工作任务为期限的，不得约定试用期。' },
  { q: '试用期工资最低是多少？', a: '不低于本单位相同岗位最低档工资或者劳动合同约定工资的百分之八十，并不得低于用人单位所在地的最低工资标准（《劳动合同法》第二十条）。两条底线都要满足。' },
  { q: '同一家公司续签、调岗，还能再约定一次试用期吗？', a: '不能。同一用人单位与同一劳动者只能约定一次试用期（《劳动合同法》第十九条第二款），续签、调岗后再次约定的部分不成立。' },
  { q: '合同只写了三个月试用期，没写合同期限，算试用期吗？', a: '不算。劳动合同仅约定试用期的，试用期不成立，该期限为劳动合同期限（《劳动合同法》第十九条第四款），这三个月就是劳动合同期限。' },
  { q: '试用期被辞退，公司要给理由吗？', a: '要给。在试用期中，除劳动者有第三十九条和第四十条第一项、第二项规定的情形外，用人单位不得解除劳动合同；用人单位在试用期解除劳动合同的，应当向劳动者说明理由（《劳动合同法》第二十一条）。' },
  { q: '试用期想离职，要提前多久说？', a: '提前三天通知用人单位就可以（《劳动合同法》第三十七条），不用等满三十天；转正后离职才是提前三十日书面通知。' },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: '试用期最长是多久？工资最低是多少？',
      description: '试用期长短看合同期限：三个月以上不满一年不超过一个月，一年以上不满三年不超过二个月，三年以上固定期限和无固定期限不超过六个月；试用期工资不低于相同岗位最低档工资或者约定工资的百分之八十，并不低于当地最低工资标准。《劳动合同法》第十九条、第二十条规定了这两条线。',
      author: { '@type': 'Organization', name: '小觅法务', url: 'https://mjvia.com/' },
      publisher: { '@type': 'Organization', name: '小觅法务', url: 'https://mjvia.com/' },
      datePublished: '2026-11-24',
      dateModified: '2026-12-14',
      mainEntityOfPage: 'https://mjvia.com/guide/probation-period',
      image: 'https://mjvia.com/images/og-image.png',
    },
    {
      '@type': 'FAQPage',
      name: '试用期最长是多久？工资最低是多少？',
      about: { '@type': 'Organization', name: '小觅法务', url: 'https://mjvia.com/' },
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://mjvia.com/' },
        { '@type': 'ListItem', position: 2, name: '指南', item: 'https://mjvia.com/guide' },
        { '@type': 'ListItem', position: 3, name: '试用期最长是多久？工资最低是多少？', item: 'https://mjvia.com/guide/probation-period' },
      ],
    },
  ],
};

export default function GuideProbationPeriod() {
  return (
    <>
      <article className="guide" id="top">
      <GuideHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <p className="eyebrow">小觅法务 · 指南</p>
      <h1>试用期最长是多久？工资最低是多少？</h1>
      <p className="lede">试用期最长多久，只看劳动合同期限：《劳动合同法》第十九条规定，劳动合同期限三个月以上不满一年的，试用期不得超过一个月；一年以上不满三年的，不得超过二个月；三年以上固定期限和无固定期限的，不得超过六个月。试用期工资也不由公司单方定：《劳动合同法》第二十条规定，劳动者在试用期的工资不得低于本单位相同岗位最低档工资或者劳动合同约定工资的百分之八十，并不得低于用人单位所在地的最低工资标准。</p>
      <p className="guide-meta">发布于 2026-11-24 · 小觅法务</p>

      <h2>一、试用期上限对照表</h2>
      <table>
        <thead>
          <tr><th>劳动合同期限</th><th>试用期最长</th></tr>
        </thead>
        <tbody>
          <tr><td>不满三个月，或以完成一定工作任务为期限</td><td>不得约定试用期</td></tr>
          <tr><td>三个月以上不满一年</td><td>一个月</td></tr>
          <tr><td>一年以上不满三年</td><td>二个月</td></tr>
          <tr><td>三年以上固定期限，或无固定期限</td><td>六个月</td></tr>
        </tbody>
      </table>

      <h2>二、四个容易踩的坑，签之前先核对</h2>
      <p><strong>同一用人单位与同一劳动者只能约定一次试用期</strong>（第十九条第二款）。同一员工续签、调岗、换部门后再次约定试用期，超出一次的部分不成立。</p>
      <p><strong>劳动合同期限不满三个月，或者以完成一定工作任务为期限的，不得约定试用期</strong>（第十九条第三款）。短期用工、项目制用工写上试用期条款，条款本身不成立。</p>
      <p><strong>试用期包含在劳动合同期限内</strong>（第十九条第四款）。试用期不是合同期之外的附加期，合同期限要把试用期算在里面。</p>
      <p><strong>劳动合同仅约定试用期的，试用期不成立，该期限为劳动合同期限</strong>（第十九条第四款）。只签了三个月“试用期”、没写合同期限的，这三个月就是劳动合同期限，不是试用期。</p>

      <h2>三、试用期工资：两条底线都要满足</h2>
      <p>第二十条给了两条底线：第一，不低于本单位相同岗位最低档工资或者劳动合同约定工资的百分之八十；第二，并不得低于用人单位所在地的最低工资标准。两条都要满足，不是满足一条就行。</p>
      <p>举例（假设数，仅用于说明算法）：劳动合同约定工资 10,000 元，相同岗位最低档工资也是 10,000 元，试用期工资不低于 8,000 元；同时还要看当地最低工资标准，如果当地最低工资标准高于 8,000 元，按更高的那个数执行。约定工资与当地最低工资数请按实际情况代入，不要直接套用这个例子。</p>

      <h2>四、试用期被辞退：公司不是想辞就辞，还要说明理由</h2>
      <p>《劳动合同法》第二十一条规定，在试用期中，除劳动者有本法第三十九条和第四十条第一项、第二项规定的情形外，用人单位不得解除劳动合同。用人单位在试用期解除劳动合同的，应当向劳动者说明理由。实务中最常用的是第三十九条第一项“在试用期间被证明不符合录用条件”——“录用条件”要在入职前写清楚、入职时让员工确认，解除时拿得出不符合条件的依据，光说一句“不合适”是不够的。</p>

      <h2>五、试用期想走：提前三天通知就行</h2>
      <p>《劳动合同法》第三十七条规定，劳动者提前三十日以书面形式通知用人单位，可以解除劳动合同。劳动者在试用期内提前三日通知用人单位，可以解除劳动合同。试用期内离职不用等满三十天，提前三天通知即可，通知后到期就可以走。</p>

      <h2>六、试用期约定违法：超出的部分要赔</h2>
      <p>《劳动合同法》第八十三条规定，用人单位违反本法规定与劳动者约定试用期的，由劳动行政部门责令改正；违法约定的试用期已经履行的，由用人单位以劳动者试用期满月工资为标准，按已经履行的超过法定试用期的期间向劳动者支付赔偿金。</p>
      <p>举例（假设数，仅用于说明算法）：一年期劳动合同约定了三个月试用期，法定上限是二个月，超出的一个月已经履行完毕的，用人单位要按劳动者试用期满月工资的标准，支付一个月的赔偿金。是否超期、超了多久，按合同期限对照第一节的表先算。</p>

      <h2>试用期检查清单</h2>
      <ol>
        <li><strong>期限已核对</strong>：合同期限对照第一节的表，试用期没有超过上限（第十九条）。</li>
        <li><strong>只约定了一次</strong>：同一员工此前没有约定过试用期；不满三个月或任务期限合同没有写试用期（第十九条第二款、第三款）。</li>
        <li><strong>工资已算清</strong>：试用期工资不低于相同岗位最低档工资或约定工资的百分之八十，同时不低于当地最低工资标准（第二十条）。</li>
        <li><strong>录用条件已书面确认</strong>：录用条件入职前写清、入职时员工已确认，解除时有依据（第二十一条、第三十九条第一项）。</li>
        <li><strong>离职通知期已分清</strong>：试用期内离职提前三日通知，转正后提前三十日书面通知（第三十七条）。</li>
        <li><strong>超期已排查</strong>：约定试用期超过法定上限的，先改过来；已经履行完毕的超期部分按第八十三条算赔偿金（第八十三条）。</li>
      </ol>

      <h2>小觅法务能帮什么</h2>
      <p>小觅法务是面向企业日常法务的 AI 助手，覆盖合同审查、用工预检与企业知识管理：审合同、查入职文件、预检试用期的期限与工资底线、核对解除与离职的通知期、算清到期续订的补偿。把合同期限、约定工资和当地最低工资标准先理清楚，再按上面的步骤走。</p>

      <LegalSources laws={['《中华人民共和国劳动合同法》']} />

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
        <a href="/guide/onboarding-document-checklist">相关指南：入职文件检查清单</a>
        <a href="/guide/contract-expiry-renewal">相关指南：劳动合同到期不续签，补偿怎么算？</a>
        <a href="/product/hr-precheck">产品：用工预检</a>
        <a href="/guide">全部指南</a>
        <a href="/">返回首页</a>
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
