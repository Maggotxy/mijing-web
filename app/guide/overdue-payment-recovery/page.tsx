import SiteFooter from '@/components/site-footer';
import type { Metadata } from 'next';
import GuideHeader from '@/components/guide-header';
import LegalSources from '@/components/legal-sources';

export const metadata: Metadata = {
  title: '对方拖欠货款怎么办 | 小觅法务',
  description: '对方拖欠货款，先按三步走：固定证据、书面催告、再选支付令或诉讼。《民法典》第五百七十九条规定，一方未支付价款的，对方可以请求其支付；诉讼时效一般是三年（第一百八十八条）。',
  alternates: { canonical: '/guide/overdue-payment-recovery' },
  openGraph: {
    title: '对方拖欠货款怎么办 | 小觅法务',
    description: '对方拖欠货款，先按三步走：固定证据、书面催告、再选支付令或诉讼。《民法典》第五百七十九条规定，一方未支付价款的，对方可以请求其支付；诉讼时效一般是三年（第一百八十八条）。',
    type: 'article',
    url: '/guide/overdue-payment-recovery',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: '小觅法务 · 企业法务 AI' }],
  },
  twitter: { card: 'summary_large_image', title: '对方拖欠货款怎么办 | 小觅法务', description: '对方拖欠货款，先固定证据、书面催告，再选支付令或诉讼。按《民法典》《民事诉讼法》逐项对照，附可直接用的检查清单。', images: ['/images/og-image.png'] },
};

const faqs = [
  { q: '对方一直拖着不付，第一步做什么？', a: '先固定证据，再书面催告。把合同、送货或者验收凭证、对账单、发票、催款记录收齐，然后发书面催告，写清欠款金额、依据与要求付款的期限，留存发送记录。' },
  { q: '没有书面合同，只有聊天记录和送货单，能要回货款吗？', a: '有可能。《民法典》第四百六十九条规定，当事人订立合同，可以采用书面形式、口头形式或者其他形式；以电子数据交换、电子邮件等方式能够有形地表现所载内容并可以随时调取查用的数据电文，视为书面形式。聊天记录、送货单、对账单、发票可以作为证明合同关系与履行事实的证据，具体能否认定由法院结合证据判断。' },
  { q: '支付令和起诉哪个更快？', a: '符合条件的支付令更快。人民法院受理申请后，经审查债权债务关系明确、合法的，应当在受理之日起十五日内向债务人发出支付令；债务人应当自收到支付令之日起十五日内清偿债务或者提出书面异议（《民事诉讼法》第二百二十七条，2023年修正）。债务人提出书面异议且异议成立的，支付令失效，转入诉讼程序（第二百二十八条）。' },
  { q: '拖了两年多了，还能起诉吗？', a: '先算诉讼时效。《民法典》第一百八十八条规定，向人民法院请求保护民事权利的诉讼时效期间为三年，自权利人知道或者应当知道权利受到损害以及义务人之日起计算；自权利受到损害之日起超过二十年的，人民法院不予保护。向对方主张权利、提起诉讼、申请支付令等行为，一般具有诉讼时效中断的效力，具体起算点要结合个案判断。' },
  { q: '违约金合同里没写，还能主张吗？', a: '违约金需要有约定，但损失可以主张。《民法典》第五百八十五条规定，当事人可以约定一方违约时应当根据违约情况向对方支付一定数额的违约金。没有约定违约金的，可以依第五百七十七条要求对方承担继续履行、采取补救措施或者赔偿损失等违约责任；第五百八十四条规定，损失赔偿额应当相当于因违约所造成的损失，包括合同履行后可以获得的利益。' },
  { q: '对方说没钱，能查他的财产吗？', a: '起诉后可以依法申请财产保全，防止对方转移财产；拿到生效判决对方仍不履行的，可以向人民法院申请强制执行。具体程序与成本因个案而异，金额较大或者事实复杂的，建议咨询专业律师。' },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: '对方拖欠货款怎么办',
      description: '对方拖欠货款，先按三步走：固定证据、书面催告、再选支付令或诉讼。《民法典》第五百七十九条规定，一方未支付价款的，对方可以请求其支付；诉讼时效一般是三年（第一百八十八条）。',
      author: { '@type': 'Organization', name: '小觅法务', url: 'https://mjvia.com/' },
      publisher: { '@type': 'Organization', name: '小觅法务', url: 'https://mjvia.com/' },
      datePublished: '2026-10-31',
      dateModified: '2026-12-14',
      mainEntityOfPage: 'https://mjvia.com/guide/overdue-payment-recovery',
      image: 'https://mjvia.com/images/og-image.png',
    },
    {
      '@type': 'FAQPage',
      name: '对方拖欠货款怎么办',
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
        { '@type': 'ListItem', position: 3, name: '对方拖欠货款怎么办', item: 'https://mjvia.com/guide/overdue-payment-recovery' },
      ],
    },
  ],
};

export default function GuideOverduePaymentRecovery() {
  return (
    <>
      <article className="guide" id="top">
      <GuideHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <p className="eyebrow">小觅法务 · 指南</p>
      <h1>对方拖欠货款怎么办</h1>
      <p className="lede">对方拖欠货款，先按三步走：固定证据、书面催告、再选支付令或诉讼。《民法典》第五百七十九条规定，当事人一方未支付价款、报酬、租金、利息，或者不履行其他金钱债务的，对方可以请求其支付；第五百七十七条规定，不履行合同义务应当承担继续履行、采取补救措施或者赔偿损失等违约责任。诉讼时效一般是三年（第一百八十八条），从知道或者应当知道权利受到损害之日起算。拖得越久，越要先把证据留下来。</p>
      <p className="guide-meta">发布于 2026-10-31 · 小觅法务</p>

      <h2>先看合同怎么约定</h2>
      <p>《民法典》第五百零九条规定，当事人应当按照约定全面履行自己的义务。买卖合同里，买受人应当按照约定的数额和支付方式支付价款（第六百二十六条）。合同里重点看三处：付款金额与节点、逾期付款的违约金，以及争议解决方式。第五百八十五条规定，当事人可以约定一方违约时应当根据违约情况向对方支付一定数额的违约金，也可以约定因违约产生的损失赔偿额的计算方法。没有约定违约金的，还可以主张损失赔偿：第五百八十四条规定，损失赔偿额应当相当于因违约所造成的损失，包括合同履行后可以获得的利益，但是不得超过违约一方订立合同时预见到或者应当预见到的因违约可能造成的损失。</p>

      <h2>证据清单：先固定，再催告</h2>
      <p>催款之前先把证据收齐：合同文本、送货单或者验收单、对账单、发票、付款凭证，以及微信、邮件里的催款记录。合同不一定非得是纸面文本：《民法典》第四百六十九条规定，当事人订立合同，可以采用书面形式、口头形式或者其他形式；以电子数据交换、电子邮件等方式能够有形地表现所载内容并可以随时调取查用的数据电文，视为书面形式。证据齐了再发书面催告：写清欠款金额、依据、要求付款的期限，留存发送记录。书面催告既是给对方最后的履行机会，也是主张权利的记录。</p>

      <h2>支付令：快，但有条件</h2>
      <p>债权人请求债务人给付金钱，符合条件的，可以向有管辖权的基层人民法院申请支付令：债权人与债务人没有其他债务纠纷，并且支付令能够送达债务人（《民事诉讼法》第二百二十五条，2023年修正）。债权人提出申请后，人民法院应当在五日内通知债权人是否受理（第二百二十六条）；受理后经审查债权人提供的事实、证据，对债权债务关系明确、合法的，应当在受理之日起十五日内向债务人发出支付令，债务人应当自收到支付令之日起十五日内清偿债务或者向人民法院提出书面异议；债务人在前款规定的期间不提出异议又不履行支付令的，债权人可以向人民法院申请执行（第二百二十七条）。人民法院收到债务人提出的书面异议后，经审查异议成立的，应当裁定终结督促程序，支付令自行失效，失效的转入诉讼程序（第二百二十八条）。支付令适合债权债务明确、对方能找到且能送达的情形；一旦对方提异议，就要转入诉讼。</p>

      <h2>诉讼：争议大、送达难时走这条</h2>
      <p>对方对欠款事实有争议、下落不明无法送达，或者双方还有其他债务纠纷的，支付令走不通，就走诉讼。向人民法院请求保护民事权利的诉讼时效期间为三年，自权利人知道或者应当知道权利受到损害以及义务人之日起计算；自权利受到损害之日起超过二十年的，人民法院不予保护（《民法典》第一百八十八条）。起诉时可以依法申请财产保全，防止对方转移财产；拿到生效判决对方仍不履行的，可以向人民法院申请强制执行。诉讼的具体程序与成本因个案而异，金额较大或者事实复杂的，建议咨询专业律师。</p>

      <h2>催款检查清单</h2>
      <ol>
        <li><strong>合同约定的付款金额、节点与违约金已确认</strong>。</li>
        <li><strong>证据已收齐</strong>：合同、送货或者验收凭证、对账单、发票、催款记录。</li>
        <li><strong>已发书面催告</strong>：写清金额、依据与付款期限，留存发送记录。</li>
        <li><strong>判断支付令是否适用</strong>：无其他债务纠纷、能够送达。</li>
        <li><strong>诉讼时效已核对</strong>：一般三年，自知道权利受损之日起算。</li>
        <li><strong>对方有转移财产迹象的</strong>：考虑依法申请财产保全。</li>
      </ol>

      <h2>小觅法务能帮什么，不能帮什么</h2>
      <p>小觅法务是面向企业日常法务的 AI 助手，覆盖合同审查、用工预检与企业知识管理：合同审查与回款辅助、入职文件检查、离职与解除风险预检。小觅法务提供日常法务辅助，不是律师事务所，不提供执业法律意见；重大、复杂法律事务，请咨询专业律师。</p>

      <LegalSources laws={['《中华人民共和国民法典》', '《中华人民共和国民事诉讼法》']} />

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
        <a href="/product/contract-review">产品：合同审查</a>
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
